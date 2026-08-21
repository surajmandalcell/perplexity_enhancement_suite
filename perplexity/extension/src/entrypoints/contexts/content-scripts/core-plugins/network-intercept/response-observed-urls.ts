/**
 * Response bodies are expensive: forwarding one to the isolated world means a
 * structured clone of the whole payload across `postMessage`, and during a
 * streaming answer that happens once per SSE event.
 *
 * Only URLs listed here get forwarded. Every other response is left alone.
 * A middleware that reads `event: "response"` MUST add its URL fragment here,
 * or it will never be called.
 */
export const RESPONSE_OBSERVED_URLS = ["/rest/sse/perplexity_ask"] as const;

export function isObservedResponseUrl(url: string): boolean {
  for (const observed of RESPONSE_OBSERVED_URLS) {
    if (url.includes(observed)) return true;
  }

  return false;
}
