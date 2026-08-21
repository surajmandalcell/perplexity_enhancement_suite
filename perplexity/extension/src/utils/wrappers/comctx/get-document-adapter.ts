import { ChromiumDocumentAdapter } from "@comctx-adapters/core";

export function getDocumentAdapter(namespace?: string) {
  return new ChromiumDocumentAdapter(namespace);
}
