/** Sent with every request so a site admin can see who is calling and how to reach you. Never fake a browser here. */
export const USER_AGENT =
  "job-saver/0.1 (personal project; github.com/KondyKox/job-saver)";
/** Give up on a request after this many ms, so a hanging server can't hang the app. */
export const REQUEST_TIMEOUT_MS = 10_000;
/** Pause between two requests to the same site. Not used by single imports, the crawler will need it. */
export const DELAY_BETWEEN_REQUESTS_MS = 2_000;
/** The only hosts we may fetch. Matching is exact: "www.justjoin.it" would be rejected. */
export const ALLOWED_HOSTS = ["justjoin.it", "www.pracuj.pl"];
