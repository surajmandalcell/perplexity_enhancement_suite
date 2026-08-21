/**
 * @vitest-environment happy-dom
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

import { DomObserver } from "@/services/features/dom-observer";

/** MutationObserver batches; flush a frame so processNodes runs. */
function flush() {
  return new Promise((resolve) => setTimeout(resolve, 20));
}

describe("DomObserver", () => {
  let observer: DomObserver;

  beforeEach(() => {
    document.body.innerHTML = "";
    observer = new DomObserver();
    return () => observer.destroy();
  });

  it("fires onAdd for a matching node added later", async () => {
    const onAdd = vi.fn();
    observer.subscribe({ id: "a", selector: ".target", onAdd });

    const el = document.createElement("div");
    el.className = "target";
    document.body.appendChild(el);

    await flush();

    expect(onAdd).toHaveBeenCalledOnce();
    expect(onAdd).toHaveBeenCalledWith(el);
  });

  it("fires onAdd for matching descendants of an added subtree", async () => {
    const onAdd = vi.fn();
    observer.subscribe({ id: "a", selector: ".target", onAdd });

    const wrapper = document.createElement("section");
    wrapper.innerHTML = `<div class="target"></div><p><span class="target"></span></p>`;
    document.body.appendChild(wrapper);

    await flush();

    expect(onAdd).toHaveBeenCalledTimes(2);
  });

  it("dispatches one element to every subscription that matches it", async () => {
    const first = vi.fn();
    const second = vi.fn();
    observer.subscribe({ id: "first", selector: ".target", onAdd: first });
    observer.subscribe({ id: "second", selector: "div", onAdd: second });

    const el = document.createElement("div");
    el.className = "target";
    document.body.appendChild(el);

    await flush();

    expect(first).toHaveBeenCalledOnce();
    expect(second).toHaveBeenCalledOnce();
  });

  it("does not fire for non-matching nodes", async () => {
    const onAdd = vi.fn();
    observer.subscribe({ id: "a", selector: ".target", onAdd });

    document.body.appendChild(document.createElement("div"));

    await flush();

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("fires onRemove when a tracked node leaves the document", async () => {
    const onRemove = vi.fn();
    observer.subscribe({ id: "a", selector: ".target", onRemove });

    const el = document.createElement("div");
    el.className = "target";
    document.body.appendChild(el);
    await flush();

    el.remove();
    await flush();

    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("stops firing after unsubscribe", async () => {
    const onAdd = vi.fn();
    const unsubscribe = observer.subscribe({
      id: "a",
      selector: ".target",
      onAdd,
    });
    unsubscribe();

    const el = document.createElement("div");
    el.className = "target";
    document.body.appendChild(el);

    await flush();

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("keeps working when another subscription uses an invalid selector", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    const good = vi.fn();
    observer.subscribe({ id: "bad", selector: "div:::broken", onAdd: vi.fn() });
    observer.subscribe({ id: "good", selector: ".target", onAdd: good });

    const el = document.createElement("div");
    el.className = "target";
    document.body.appendChild(el);

    await flush();

    expect(good).toHaveBeenCalledOnce();
  });

  it("fires onAdd for already-present elements when existingCheck is set", () => {
    const el = document.createElement("div");
    el.className = "target";
    document.body.appendChild(el);

    const onAdd = vi.fn();
    observer.subscribe({
      id: "a",
      selector: ".target",
      onAdd,
      existingCheck: true,
    });

    expect(onAdd).toHaveBeenCalledOnce();
  });
});
