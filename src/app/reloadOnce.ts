/**
 * When the site is redeployed, a tab opened before the deploy still asks for the old code files, which no
 * longer exist, so anything loaded on demand (the 3D community, a page) fails. Reloading picks up the new
 * version. This reloads at most once a minute per tab, so a real outage can never cause a reload loop.
 * Returns true when it reloaded (the caller should wait), false when it already tried recently.
 */
const KEY = 'pp-reloaded-for-update';

export function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last < 60_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return false; // storage blocked: never risk a loop
  }
  location.reload();
  return true;
}

/** Import a code chunk; if it fails, reload once onto the current deploy. (Retrying in place does not help:
 *  browsers remember a failed module download for the life of the page.) */
export function importWithRecovery<T>(load: () => Promise<T>): Promise<T> {
  return load()
    .catch((err) => (reloadOnce() ? new Promise<T>(() => { /* the page is reloading */ }) : Promise.reject(err)));
}
