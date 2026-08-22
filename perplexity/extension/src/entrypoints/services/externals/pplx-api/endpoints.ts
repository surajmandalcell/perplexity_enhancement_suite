/**
 * The API version Perplexity's own calls carry.
 *
 * One constant, because it used to be three literals and they drifted: the
 * voice-over payload sat on 2.18's predecessor for long enough that nobody
 * noticed. Re-derive it by loading a page and reading `version=` off
 * `performance.getEntriesByType("resource")`.
 *
 * Last checked against the live site: 2026-08-22.
 */
export const PPLX_API_VERSION = "2.18";

import type { Space } from "@/entrypoints/services/externals/pplx-api/pplx-api.types";

export const ENDPOINTS = {
  HOME: "https://www.perplexity.ai/",
  MAINTENANCE_STATUS:
    `https://www.perplexity.ai/rest/maintenance?version=${PPLX_API_VERSION}&source=default`,
  RAW_LIBRARY: "https://www.perplexity.ai/library",
  AUTH_SESSION: "https://www.perplexity.ai/api/auth/session",

  USER_SETTINGS: {
    INDEX:
      `https://www.perplexity.ai/rest/user/settings?version=${PPLX_API_VERSION}&source=default`,
    INDEX_FALLBACK: "https://www.perplexity.ai/rest/user/settings",
    UPDATE:
      `https://www.perplexity.ai/rest/user/save-settings?version=${PPLX_API_VERSION}&source=default`,
    ORG_SETTINGS:
      `https://www.perplexity.ai/rest/enterprise/user/organization?version=${PPLX_API_VERSION}&source=default`,
  },

  RATE_LIMITS: {
    INDEX: "https://www.perplexity.ai/rest/rate-limit/all",
  },

  AI_PROFILE: {
    INDEX:
      `https://www.perplexity.ai/rest/user/get_user_ai_profile?version=${PPLX_API_VERSION}&source=default`,
    UPDATE:
      `https://www.perplexity.ai/rest/user/save_user_ai_profile?version=${PPLX_API_VERSION}&source=default`,
  },

  /**
   * The model roster Perplexity will actually accept, straight from the app's
   * own config call. Shipping a hardcoded list meant it went stale silently:
   * every one of the 28 codes this extension carried had been replaced by the
   * time anyone checked.
   */
  MODELS: {
    CONFIG:
      `https://www.perplexity.ai/rest/models/config/v2?version=${PPLX_API_VERSION}&source=default`,
  },

  RESOURCES: {
    THREADS: {
      GET_ONE: ({ slug, cursor }: { slug: string; cursor?: string }) => {
        const url = new URL(`https://www.perplexity.ai/rest/thread/${slug}`);
        url.searchParams.set("version", PPLX_API_VERSION);
        url.searchParams.set("source", "default");
        url.searchParams.set("from_first", "true");
        url.searchParams.set("limit", "100");
        if (cursor != null) {
          url.searchParams.set("cursor", cursor);
        }
        return url.toString();
      },
      GET_ALL:
        `https://www.perplexity.ai/rest/thread/list_ask_threads?version=${PPLX_API_VERSION}&source=default`,
    },
    SPACES: {
      GET_ONE: (spaceUuid: Space["uuid"]) =>
        `https://www.perplexity.ai/rest/collections/get_collection?collection_slug=${spaceUuid}&version=${PPLX_API_VERSION}&source=default`,
      GET_ALL:
        `https://www.perplexity.ai/rest/collections/list_user_collections?limit=100&offset=0&version=${PPLX_API_VERSION}&source=default`,
      // This api doesnt support search term
      // TODO: add access state filter
      GET_THREADS: ({
        spaceSlug,
        limit,
        offset,
      }: {
        spaceSlug: Space["slug"];
        limit: number;
        offset: number;
      }) =>
        `https://www.perplexity.ai/rest/collections/list_collection_threads?collection_slug=${spaceSlug}&limit=${limit}&offset=${offset}&filter_by_user=false&filter_by_shared_threads=false&version=${PPLX_API_VERSION}&source=default`,
      CREATE_ONE:
        `https://www.perplexity.ai/rest/collections/create_collection?version=${PPLX_API_VERSION}&source=default`,
    },
  },
} as const;
