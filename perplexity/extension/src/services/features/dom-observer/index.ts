import type {
  SubscriptionOptions,
  Subscription,
  ProcessingType,
} from "@/services/features/dom-observer/types";

export class DomObserver {
  private static readonly MAX_PROCESSING_TIME_MS = 4;

  private observer: MutationObserver;
  private elementData = new WeakMap<
    Element,
    { subs: (string | number)[]; [key: string]: unknown }
  >();

  /** selector -> subscriptions using it. Avoids re-scanning every subscription per match. */
  private selectorSubscriptions = new Map<string, Set<string | number>>();

  /**
   * Every registered selector joined with commas. One native `querySelectorAll`
   * beats walking each added subtree once per selector in JS: the engine can
   * reject whole branches, and matching happens in C++ instead of a TreeWalker
   * loop. Rebuilt only on subscribe/unsubscribe, not per mutation.
   */
  private combinedSelector = "";

  private subscriptions = new Map<string | number, Subscription>();

  private pendingAddedNodes: Element[] = [];

  private pendingRemovedNodes: Element[] = [];

  private isProcessing = false;

  constructor() {
    this.observer = new MutationObserver(this.queueMutations.bind(this));
    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  private scheduleProcessing(): void {
    if (document.visibilityState === "visible") {
      requestAnimationFrame(this.processNodes.bind(this));
    } else {
      setTimeout(this.processNodes.bind(this), 0);
    }
  }

  /**
   * One invalid selector must not take the rest down with it, so each is
   * validated once here rather than inside a per-mutation try/catch.
   */
  private rebuildCombinedSelector(): void {
    const valid: string[] = [];

    for (const selector of this.selectorSubscriptions.keys()) {
      try {
        document.createDocumentFragment().querySelector(selector);
        valid.push(selector);
      } catch (e) {
        console.error(`Invalid selector, ignoring: "${selector}"`, e);
      }
    }

    this.combinedSelector = valid.join(",");
  }

  /**
   * Subscribes to DOM mutations for a given CSS selector or array of selectors.
   *
   * @param options - Subscription options including id, selector(s), and callbacks
   * @returns A function to call to unsubscribe.
   */
  subscribe({
    id,
    selector,
    onAdd,
    onRemove,
    existingCheck = false,
    once = false,
  }: SubscriptionOptions): () => void {
    if (this.subscriptions.has(id)) {
      throw new Error(`Subscription with id "${id}" already exists`);
    }

    const subscriptionDetails: Subscription = {
      id,
      selector,
      onAdd,
      onRemove,
      once,
      triggeredCallbacks: once ? new Set() : undefined,
    };
    this.subscriptions.set(id, subscriptionDetails);

    const selectors = Array.isArray(selector) ? selector : [selector];

    for (const singleSelector of selectors) {
      if (!singleSelector) continue;

      let subscribers = this.selectorSubscriptions.get(singleSelector);

      if (subscribers == null) {
        subscribers = new Set();
        this.selectorSubscriptions.set(singleSelector, subscribers);
      }

      subscribers.add(id);
    }

    this.rebuildCombinedSelector();

    // Check existing elements for each selector
    for (const singleSelector of selectors) {
      if (!singleSelector) continue;

      try {
        const existingElements = document.querySelectorAll(singleSelector);
        for (const element of existingElements) {
          this.processExistingElement(
            element,
            id,
            subscriptionDetails,
            existingCheck,
          );
        }
      } catch (e) {
        console.error(
          `Error with selector during initial check: "${singleSelector}"`,
          e,
        );
      }
    }

    return () => this.unsubscribe(id);
  }

  /**
   * Checks if a "once" subscription should be auto-unsubscribed.
   * @param subscription - The subscription to check.
   * @returns True if the subscription should be unsubscribed.
   */
  private shouldAutoUnsubscribe(subscription: Subscription): boolean {
    if (!subscription.once || !subscription.triggeredCallbacks) {
      return false;
    }

    const hasOnAdd = typeof subscription.onAdd === "function";
    const hasOnRemove = typeof subscription.onRemove === "function";

    if (hasOnAdd && hasOnRemove) {
      return (
        subscription.triggeredCallbacks.has("onAdd") &&
        subscription.triggeredCallbacks.has("onRemove")
      );
    }

    if (hasOnAdd) {
      return subscription.triggeredCallbacks.has("onAdd");
    }

    if (hasOnRemove) {
      return subscription.triggeredCallbacks.has("onRemove");
    }

    return false;
  }

  /**
   * Unsubscribes from DOM mutations for a given subscription ID.
   *
   * @param id - The ID of the subscription to remove.
   */
  unsubscribe(id: string | number): void {
    const subscription = this.subscriptions.get(id);

    if (subscription == null) {
      return;
    }

    this.subscriptions.delete(id);

    const selectors = Array.isArray(subscription.selector)
      ? subscription.selector
      : [subscription.selector];

    for (const singleSelector of selectors) {
      const subscribers = this.selectorSubscriptions.get(singleSelector);

      if (subscribers == null) continue;

      subscribers.delete(id);

      if (subscribers.size === 0) {
        this.selectorSubscriptions.delete(singleSelector);
      }
    }

    this.rebuildCombinedSelector();
  }

  private queueMutations(mutationsList: MutationRecord[]): void {
    // Nothing is subscribed: skip the bookkeeping entirely. Perplexity churns
    // thousands of nodes while an answer streams in.
    if (this.combinedSelector === "") return;

    for (let i = 0; i < mutationsList.length; i++) {
      const mutation = mutationsList[i];
      if (!mutation) continue;

      const addedNodes = mutation.addedNodes;
      for (let j = 0; j < addedNodes.length; j++) {
        const node = addedNodes[j];
        if (node && node.nodeType === Node.ELEMENT_NODE) {
          this.pendingAddedNodes.push(node as Element);
        }
      }

      const removedNodes = mutation.removedNodes;
      for (let j = 0; j < removedNodes.length; j++) {
        const node = removedNodes[j];

        if (node && node.nodeType === Node.ELEMENT_NODE) {
          this.pendingRemovedNodes.push(node as Element);
        }
      }
    }

    if (!this.isProcessing) {
      this.isProcessing = true;
      this.scheduleProcessing();
    }
  }

  private processNodes(): void {
    if (
      this.pendingAddedNodes.length === 0 &&
      this.pendingRemovedNodes.length === 0
    ) {
      this.isProcessing = false;
      return;
    }

    const startTime = performance.now();

    // Process removals FIRST to maintain logical order (removals happen before additions)
    while (
      this.pendingRemovedNodes.length > 0 &&
      performance.now() - startTime < DomObserver.MAX_PROCESSING_TIME_MS
    ) {
      const node = this.pendingRemovedNodes.pop();
      if (node == null) continue;
      this.processRemovedNodeAndDescendants(node);
    }

    // Then process additions if time allows in this time frame
    while (
      this.pendingAddedNodes.length > 0 &&
      performance.now() - startTime < DomObserver.MAX_PROCESSING_TIME_MS
    ) {
      const node = this.pendingAddedNodes.pop();
      if (node == null) continue;
      this.processAddedNodeAndDescendants(node);
    }

    // Continue if more work remains
    if (
      this.pendingAddedNodes.length > 0 ||
      this.pendingRemovedNodes.length > 0
    ) {
      this.scheduleProcessing();
    } else {
      this.isProcessing = false;
    }
  }

  /**
   * Finds every element in `node`'s subtree that matches any registered
   * selector, then dispatches only those to the subscriptions that asked for
   * them. The subtree is scanned once, natively, rather than once per selector.
   */
  private processAddedNodeAndDescendants(node: Element): void {
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const combined = this.combinedSelector;

    if (combined === "") return;

    let matches: Element[];

    try {
      matches = node.matches(combined)
        ? [node, ...node.querySelectorAll(combined)]
        : [...node.querySelectorAll(combined)];
    } catch (e) {
      console.error(`Error matching selector "${combined}":`, e);
      return;
    }

    if (matches.length === 0) return;

    for (const element of matches) {
      this.dispatchAdd(element);
    }
  }

  /** Resolves which subscriptions a matched element belongs to, then fires them. */
  private dispatchAdd(element: Element): void {
    for (const [selector, subscriberIds] of this.selectorSubscriptions) {
      let selectorMatches: boolean;

      try {
        selectorMatches = element.matches(selector);
      } catch (e) {
        console.error(`Error matching selector "${selector}":`, e);
        continue;
      }

      if (!selectorMatches) continue;

      for (const subscriptionId of subscriberIds) {
        const subscription = this.subscriptions.get(subscriptionId);

        if (subscription == null) continue;

        this.processElementForSubscription(
          element,
          subscriptionId,
          subscription,
          "add",
        );
      }
    }
  }

  /**
   * Processes a single element that already exists at the time of subscription.
   * This ensures onRemove works and optionally triggers onAdd.
   * @param element - The element to process.
   * @param subscriptionId - The unique subscription ID.
   * @param subscription - The subscription object with callbacks.
   * @param existingCheck - If true, fire onAdd callback.
   */
  private processExistingElement(
    element: Element,
    subscriptionId: string | number,
    subscription: Subscription,
    existingCheck: boolean,
  ): void {
    let data = this.elementData.get(element);
    if (!data) {
      data = { subs: [] };
      this.elementData.set(element, data);
    }

    const trackingKey = `onAdd.${subscriptionId}`;

    if (data[trackingKey] === true) {
      return;
    }

    data[trackingKey] = true;

    data.subs.push(subscriptionId);

    if (existingCheck && typeof subscription.onAdd === "function") {
      subscription.onAdd(element);

      if (subscription.once && subscription.triggeredCallbacks) {
        subscription.triggeredCallbacks.add("onAdd");

        if (this.shouldAutoUnsubscribe(subscription)) {
          // Schedule unsubscribe after current processing to avoid iterator issues
          setTimeout(() => this.unsubscribe(subscriptionId), 0);
        }
      }
    }
  }

  /**
   * Processes removed nodes based on tracking data.
   * @param node - The removed node to process.
   */
  private processRemovedNodeAndDescendants(node: Element): void {
    const data = this.elementData.get(node);
    if (data?.subs) {
      for (const subscriptionId of data.subs) {
        const subscription = this.subscriptions.get(subscriptionId);
        if (subscription) {
          this.processElementForSubscription(
            node,
            subscriptionId,
            subscription,
            "remove",
          );
        }
      }
    }

    if (node.children.length) {
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child) {
          this.processRemovedNodeAndDescendants(child);
        }
      }
    }
  }

  /**
   * Processes a single element for a specific subscription, checking if it's already been processed.
   * @param element - The element to process.
   * @param subscriptionId - The unique subscription ID.
   * @param subscription - The subscription object with callbacks.
   * @param type - The type of processing (add or remove).
   */
  private processElementForSubscription(
    element: Element,
    subscriptionId: string | number,
    subscription: Subscription,
    type: ProcessingType,
  ): void {
    if (type === "add") {
      let data = this.elementData.get(element);
      if (!data) {
        data = { subs: [] };
        this.elementData.set(element, data);
      }

      const trackingKey = `onAdd.${subscriptionId}`;

      if (data[trackingKey] === true) {
        return;
      }

      data[trackingKey] = true;

      data.subs.push(subscriptionId);

      if (typeof subscription.onAdd === "function") {
        subscription.onAdd(element);

        if (subscription.once && subscription.triggeredCallbacks) {
          subscription.triggeredCallbacks.add("onAdd");
        }
      }
    } else {
      const data = this.elementData.get(element);
      const wasTracked = Boolean(data?.subs.includes(subscriptionId));

      if (wasTracked && typeof subscription.onRemove === "function") {
        subscription.onRemove(element);

        if (subscription.once && subscription.triggeredCallbacks) {
          subscription.triggeredCallbacks.add("onRemove");
        }
      }
    }

    if (this.shouldAutoUnsubscribe(subscription)) {
      setTimeout(() => this.unsubscribe(subscriptionId), 0);
    }
  }

  destroy(): void {
    this.observer.disconnect();
    this.selectorSubscriptions.clear();
    this.combinedSelector = "";
    this.subscriptions.clear();
    this.pendingAddedNodes = [];
    this.pendingRemovedNodes = [];
    this.isProcessing = false;
  }
}

export const domObserverService = new DomObserver();
