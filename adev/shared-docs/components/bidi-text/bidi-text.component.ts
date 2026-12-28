/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {Component, computed, input, InputSignalWithTransform, Signal} from '@angular/core';

const ARABIC = /[\u0600-\u06FF]/;
/** Code names inside of a text: `@defer`, `inject()`. */
const CODE = /(@\w[\w-]*|[\w$.]+\(\))/;

/**
 * Plain text label that may contain code names. The code names are isolated, otherwise their
 * punctuation moves to the wrong side in a right to left page (`inject()`, `@defer`).
 */
@Component({
  selector: 'docs-bidi-text',
  template: `@for (part of parts(); track $index) {
    <bdi [dir]="part.dir">{{ part.text }}</bdi>
  }`,
  host: {
    '[attr.dir]': 'isArabic() ? null : "ltr"',
  },
})
export class BidiText {
  readonly text: InputSignalWithTransform<string, string | undefined> = input.required<
    string,
    string | undefined
  >({transform: (text) => text ?? ''});

  protected readonly isArabic: Signal<boolean> = computed(() => ARABIC.test(this.text()));

  protected readonly parts: Signal<{text: string; dir: 'rtl' | 'ltr'}[]> = computed(() => {
    if (!this.isArabic()) {
      return [{text: this.text(), dir: 'ltr'}];
    }
    // A capturing group in `split` returns the matches at the odd indexes.
    return this.text()
      .split(CODE)
      .map((text, index) => ({text, dir: index % 2 ? ('ltr' as const) : ('rtl' as const)}))
      .filter(({text}) => text !== '');
  });
}
