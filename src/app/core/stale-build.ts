import { DOCUMENT, inject } from '@angular/core';
import { NavigationError } from '@angular/router';

const KEY = 'ai901.reloaded';
const CHUNK_ERROR = /dynamically imported module|importing a module script failed|loading chunk/i;

/**
 * A new deploy renames the page files, so a tab opened before it gets a 404 when it follows a link and nothing
 * would happen. Load the target page in full instead, which also brings in the new version.
 */
export function reloadOnStaleBuild(e: NavigationError): void {
  if (!CHUNK_ERROR.test(String(e.error?.message ?? e.error))) return;
  const doc = inject(DOCUMENT);
  const url = new URL(e.url.replace(/^\//, ''), doc.baseURI).href;
  // Once per address within ten seconds: if the file is really missing, do not reload forever.
  const [last, at] = (sessionStorage.getItem(KEY) ?? '').split(' ');
  if (last === url && Date.now() - Number(at) < 10_000) return;
  sessionStorage.setItem(KEY, `${url} ${Date.now()}`);
  doc.defaultView?.location.assign(url);
}
