// Shared by server (layout) and client (i18n provider) code — must not be a client module.
export type Lang = "hi" | "en";

/** Hindi is the default language of the site. */
export const DEFAULT_LANG: Lang = "hi";
export const LANG_COOKIE = "lang";
