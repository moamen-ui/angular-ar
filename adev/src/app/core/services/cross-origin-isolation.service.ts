/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {DOCUMENT, Service, inject} from '@angular/core';
import {isIos, WINDOW} from '@angular/docs';

const SERVICE_WORKER_FILE = 'coi-serviceworker.js';
const RELOADED_KEY = 'cross-origin-isolation-reloaded';
const ACTIVATION_TIMEOUT = 10_000;

/** Paths of the pages which run code. Keep in sync with `src/coi-serviceworker.js`. */
const LIVE_CODE_PATH = /\/(tutorials|playground)(\/|$)/;

export function isLiveCodePage(url: string): boolean {
  return LIVE_CODE_PATH.test(url.split(/[?#]/)[0]);
}

/**
 * Makes the current page cross-origin isolated, which WebContainers need to run code.
 *
 * angular.dev sends the needed headers from its server. GitHub Pages can't, so a service worker
 * (`src/coi-serviceworker.js`) adds them, and the page is reloaded once to receive them.
 */
@Service()
export class CrossOriginIsolation {
  private readonly window = inject(WINDOW);
  private readonly document = inject(DOCUMENT);

  /** The page which the browser loaded, the router may have moved on since then. */
  private readonly loadedPath = this.window.location?.pathname ?? '';

  private result: Promise<boolean> | undefined;

  /**
   * Resolves to whether the page is isolated.
   * Never resolves when the page is about to be reloaded.
   */
  enable(): Promise<boolean> {
    return (this.result ??= this.isolate().catch(() => false));
  }

  private async isolate(): Promise<boolean> {
    if (this.window.crossOriginIsolated) {
      try {
        this.window.sessionStorage.removeItem(RELOADED_KEY);
      } catch {}
      return true;
    }

    // Throws when the storage is blocked. Without it we can't tell whether the page was
    // already reloaded, so we don't reload at all.
    const storage = this.window.sessionStorage;
    // The mark can be left over from another page, when the browser copies the storage for a page
    // with other isolation headers. After our reload, the loaded page always is a live code page.
    const wasReloaded = !!storage.getItem(RELOADED_KEY) && isLiveCodePage(this.loadedPath);
    const serviceWorker = this.window.navigator.serviceWorker;
    if (isIos || !serviceWorker || wasReloaded) {
      return false;
    }

    // Chromium only. The other browsers need `require-corp` for the WebContainers.
    const policy =
      'credentialless' in HTMLIFrameElement.prototype ? 'credentialless' : 'require-corp';
    const url = new URL(`${SERVICE_WORKER_FILE}?coep=${policy}`, this.document.baseURI);
    await Promise.race([
      serviceWorker.register(url).then(() => serviceWorker.ready),
      new Promise((_, reject) => setTimeout(reject, ACTIVATION_TIMEOUT)),
    ]);

    storage.setItem(RELOADED_KEY, 'true');
    this.window.location.reload();
    return new Promise(() => {});
  }
}
