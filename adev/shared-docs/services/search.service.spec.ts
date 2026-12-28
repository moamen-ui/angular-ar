/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {TestBed} from '@angular/core/testing';
import {PagefindPage} from '../interfaces';
import {PAGEFIND_LOADER, Search} from './search.service';

describe('Search', () => {
  let service: Search;
  let pages: PagefindPage[];

  beforeEach(() => {
    pages = [];

    TestBed.configureTestingModule({
      providers: [
        {
          provide: PAGEFIND_LOADER,
          useValue: async () => ({
            search: async () => ({results: pages.map((page) => ({data: async () => page}))}),
          }),
        },
      ],
    });

    service = TestBed.inject(Search);
  });

  it('should keep the sections of a page together', async () => {
    pages = [
      page('/guide/signals/', 'الإشارات', ['', '#computed']),
      page('/tutorials/signals/', 'درس الإشارات', ['']),
    ];

    const results = await service.searchWithQuery('الإشارات');

    expect(results.map((r) => [new URL(r.url).pathname + new URL(r.url).hash, r.category])).toEqual(
      [
        ['/guide/signals/', 'الوثائق'],
        ['/guide/signals/#computed', 'الوثائق'],
        ['/tutorials/signals/', 'الدروس التعليمية'],
      ],
    );
    expect(results.map((r) => r.subLabelHtml)).toEqual([null, 'title #computed', null]);
    expect(results.map((r) => r.type)).toEqual(['doc', 'doc', 'code']);
  });

  it('should start with the page whose title is the query', async () => {
    pages = [
      page('/api/core/InjectOptions/', 'InjectOptions', ['']),
      page('/api/core/inject/', 'inject', ['']),
    ];

    const results = await service.searchWithQuery('inject');

    expect(results.map((r) => r.labelHtml)).toEqual(['inject', 'InjectOptions']);
  });

  it('should limit the number of sections of a page', async () => {
    pages = [page('/guide/signals/', 'الإشارات', ['', '#a', '#b', '#c', '#d', '#e'])];

    expect((await service.searchWithQuery('a')).length).toBe(4);
  });

  it('should show the package of an API page', async () => {
    pages = [page('/api/common/http/HttpClient/', 'HttpClient', [''])];

    const [result] = await service.searchWithQuery('HttpClient');

    expect(result.package).toBe('<code>@angular/common/http</code>');
    expect(result.category).toBe('المرجع');
  });

  it('should escape titles and keep code names left to right', async () => {
    pages = [page('/guide/di/', 'استخدام inject() مع <T>', [''])];

    const [result] = await service.searchWithQuery('inject');

    expect(result.labelHtml).toBe('استخدام <bdi dir="ltr">inject()</bdi> مع &lt;T&gt;');
  });
});

function page(url: string, title: string, hashes: string[]): PagefindPage {
  return {
    url,
    meta: {title},
    sub_results: hashes.map((hash) => ({
      url: url + hash,
      title: `title ${hash}`,
      excerpt: '<mark>match</mark>',
    })),
  };
}
