/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {
  DOCUMENT,
  InjectionToken,
  ResourceRef,
  Resource,
  Service,
  WritableSignal,
  debounced,
  inject,
  linkedSignal,
  resource,
  signal,
} from '@angular/core';
import type {PagefindClient, PagefindPage, SearchResultItem} from '../interfaces/index';

const SEARCH_DELAY = 200;
const MAX_PAGES = 8;
const MAX_RESULTS_PER_PAGE = 4;

/** Code names inside of a text: `@defer`, `inject()`. They are left to right in Arabic text. */
const CODE = /@\w[\w-]*|[\w$.]+\(\)/g;

/**
 * Loads the search client on the first search. Its files are not part of the application bundle:
 * `pagefind --site <browser dir>` writes them next to the built pages.
 */
export const PAGEFIND_LOADER: InjectionToken<() => Promise<PagefindClient>> = new InjectionToken(
  'Pagefind loader',
  {
    factory: () => {
      const document = inject(DOCUMENT);
      let client: Promise<PagefindClient> | undefined;

      const load = async () => {
        const url = new URL('pagefind/pagefind.js', document.baseURI).href;
        const pagefind: PagefindClient = await import(/* @vite-ignore */ url);
        // Result addresses are then relative to the application, like the router links.
        await pagefind.options({baseUrl: '/'});
        return pagefind;
      };

      return () =>
        (client ??= load().catch((error) => {
          client = undefined;
          throw error;
        }));
    },
  },
);

@Service()
export class Search {
  readonly searchQuery: WritableSignal<string> = signal('');

  private readonly loadPagefind = inject(PAGEFIND_LOADER);
  private readonly document = inject(DOCUMENT);
  private readonly hasFailed = signal(false);

  debounceParams: Resource<string> = debounced(this.searchQuery, SEARCH_DELAY);

  readonly resultsResource: ResourceRef<SearchResultItem[] | undefined> = resource({
    params: () => this.debounceParams.value() || undefined, // coerces empty string to undefined
    loader: async ({params}) => {
      try {
        const results = await this.searchWithQuery(params);
        this.hasFailed.set(false);
        return results;
      } catch {
        this.hasFailed.set(true);
        return [];
      }
    },
  });

  readonly searchResults: WritableSignal<SearchResultItem[]> = linkedSignal<
    SearchResultItem[] | undefined,
    SearchResultItem[]
  >({
    source: this.resultsResource.value,
    computation: (next, prev) => (!next && this.searchQuery() ? prev?.value : next) ?? [],
  });

  readonly emptyState: WritableSignal<'start' | 'no-results' | 'error'> = linkedSignal<
    {query: string; pending: boolean; hasFailed: boolean},
    'start' | 'no-results' | 'error'
  >({
    source: () => ({
      query: this.searchQuery(),
      pending:
        this.searchQuery() !== this.debounceParams.value() || this.resultsResource.isLoading(),
      hasFailed: this.hasFailed(),
    }),
    computation: ({query, pending, hasFailed}, prev) => {
      if (!query) {
        return 'start';
      }
      if (pending) {
        return prev?.value ?? 'start';
      }
      return hasFailed ? 'error' : 'no-results';
    },
  });

  async searchWithQuery(query: string): Promise<SearchResultItem[]> {
    const pagefind = await this.loadPagefind();
    const {results} = await pagefind.search(query);
    const pages = await Promise.all(results.slice(0, MAX_PAGES).map((result) => result.data()));

    // `inject` should first find the page of `inject`, then the pages which use it a lot.
    const isExactMatch = (page: PagefindPage) =>
      Number(page.meta['title']?.toLowerCase() === query.trim().toLowerCase());
    pages.sort((a, b) => isExactMatch(b) - isExactMatch(a));

    return pages.flatMap((page) => this.parsePage(page));
  }

  /** The matching sections of a page, one after the other. */
  private parsePage(page: PagefindPage): SearchResultItem[] {
    const [section, ...rest] = page.url.split('/').filter(Boolean);
    // These pages are written from the source code: signatures and English descriptions.
    const isSourceText = section === 'api' || section === 'cli';
    const isTutorial = section === 'tutorials';
    const isReference = ['api', 'cli', 'errors', 'extended-diagnostics', 'reference'].includes(
      section,
    );

    return page.sub_results.slice(0, MAX_RESULTS_PER_PAGE).map((result) => ({
      id: result.url,
      type: isTutorial ? 'code' : 'doc',
      url: new URL(result.url, this.document.baseURI).href,
      labelHtml: titleToHtml(page.meta['title'] ?? ''),
      subLabelHtml: result.url.includes('#') ? titleToHtml(result.title) : null,
      // Pagefind escapes the text and adds only `<mark>`.
      contentHtml: isSourceText
        ? `<bdi dir="ltr">${result.excerpt}</bdi>`
        : isolateCode(result.excerpt),
      package:
        section === 'api' && rest.length > 1
          ? `<code>@angular/${escapeHtml(rest.slice(0, -1).join('/'))}</code>`
          : null,
      category: isTutorial ? 'الدروس التعليمية' : isReference ? 'المرجع' : 'الوثائق',
    }));
  }
}

function titleToHtml(title: string): string {
  return isolateCode(escapeHtml(title));
}

function isolateCode(html: string): string {
  return html.replace(CODE, '<bdi dir="ltr">$&</bdi>');
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
