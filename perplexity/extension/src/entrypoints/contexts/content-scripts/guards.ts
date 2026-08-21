import { invariant } from "@/utils/misc/utils";

export function contentScriptGuards() {
  ignoreInvalidPages();
  preventDuplication();
}

function ignoreInvalidPages() {
  const isCloudflareVerificationPage = $(document.body).hasClass("no-js");

  invariant(
    !isCloudflareVerificationPage,
    "[ContentScriptGuards] Invalid context",
  );
}

function preventDuplication() {
  if ($(document.body).attr("data-cplx-injected")) {
    throw new Error("Existing extension instance");
  }

  $(document.body).attr("data-cplx-injected", "true");
}
