/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {h} from 'preact';
import {convertSectionNameToId} from '../transforms/reference-section-id.mjs';
import {SECTION_HEADING} from '../styling/css-classes.mjs';

/** Component to render the API section. */
export function SectionHeading(props: {name: string}): h.JSX.Element {
  const id = convertSectionNameToId(props.name);
  // The id keeps the English name, links depend on it.
  const name = getSectionLabel(props.name);
  const label = 'رابط إلى قسم ' + name;

  return (
    <h2 id={id} class={SECTION_HEADING}>
      <a class="docs-anchor" href={'#' + id} aria-label={label} tabIndex={-1}>
        {name}
      </a>
    </h2>
  );
}

const SECTION_LABELS: Record<string, string> = {
  'API': 'الواجهة البرمجية',
  'Description': 'الوصف',
  'Exported by': 'مُصدَّر بواسطة',
  'Usage Notes': 'ملاحظات الاستخدام',
  'Pipe usage': 'استخدام الأنبوب',
  'Arguments': 'الوسائط',
  'Options': 'الخيارات',
};

function getSectionLabel(name: string): string {
  const builder = name.match(/^(.*) builder options$/)?.[1];
  return builder ? `خيارات أداة البناء ${builder}` : (SECTION_LABELS[name] ?? name);
}
