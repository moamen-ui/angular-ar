/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {TestBed} from '@angular/core/testing';
import {WINDOW} from '@angular/docs';

import {CrossOriginIsolation, isLiveCodePage} from './cross-origin-isolation.service';

describe('CrossOriginIsolation', () => {
  let storage: Map<string, string>;
  let reload: jasmine.Spy;
  let register: jasmine.Spy;

  function create(overrides: {crossOriginIsolated?: boolean; pathname?: string} = {}) {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: WINDOW,
          useValue: {
            crossOriginIsolated: overrides.crossOriginIsolated ?? false,
            location: {pathname: overrides.pathname ?? '/angular-ar/tutorials/signals', reload},
            navigator: {serviceWorker: {register, ready: Promise.resolve()}},
            sessionStorage: {
              getItem: (key: string) => storage.get(key) ?? null,
              setItem: (key: string, value: string) => storage.set(key, value),
              removeItem: (key: string) => storage.delete(key),
            },
          },
        },
      ],
    });
    return TestBed.inject(CrossOriginIsolation);
  }

  beforeEach(() => {
    storage = new Map();
    register = jasmine.createSpy('register').and.resolveTo();
    reload = jasmine.createSpy('reload');
  });

  it('should do nothing on an isolated page', async () => {
    expect(await create({crossOriginIsolated: true}).enable()).toBeTrue();
    expect(register).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });

  it('should register the service worker and reload the page once', async () => {
    await new Promise<void>((resolve) => {
      reload.and.callFake(resolve);
      create().enable();
    });
    expect(register).toHaveBeenCalledTimes(1);

    // The page after the reload, still not isolated.
    TestBed.resetTestingModule();
    expect(await create().enable()).toBeFalse();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('should ignore an old reload when the router came from another page', async () => {
    storage.set('cross-origin-isolation-reloaded', 'true');

    await new Promise<void>((resolve) => {
      reload.and.callFake(resolve);
      create({pathname: '/angular-ar/overview'}).enable();
    });
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('should not reload when the service worker can not be registered', async () => {
    register.and.rejectWith(new Error('blocked'));

    expect(await create().enable()).toBeFalse();
    expect(reload).not.toHaveBeenCalled();
  });

  it('should recognize the pages which run code', () => {
    expect(isLiveCodePage('/tutorials')).toBeTrue();
    expect(isLiveCodePage('/playground?templateId=1')).toBeTrue();
    expect(isLiveCodePage('/tutorials/signals#a')).toBeTrue();
    expect(isLiveCodePage('/guide/signals')).toBeFalse();
    expect(isLiveCodePage('/guide?from=/tutorials')).toBeFalse();
  });
});
