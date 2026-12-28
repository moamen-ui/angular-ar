/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

/** The used part of the search client in `pagefind/pagefind.js`. */
export interface PagefindClient {
  options(options: {baseUrl: string}): Promise<void>;
  search(query: string): Promise<{results: {data(): Promise<PagefindPage>}[]}>;
}

/** A page which matches the search query. */
export interface PagefindPage {
  url: string;
  meta: Record<string, string>;
  /** The matching sections of the page, each one starts with a heading. */
  sub_results: {
    title: string;
    url: string;
    /** Escaped text, with the matches in `<mark>` */
    excerpt: string;
  }[];
}

/** Parsed & Structured search results */
export interface SearchResultItem {
  type: 'doc' | 'code';
  labelHtml: string | null;
  subLabelHtml: string | null;
  contentHtml: string | null;
  package: string | null;
  url: string;

  id: string;
  category: string | null;
}
