/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {Component, computed, inject, Signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {BidiText} from '../bidi-text/bidi-text.component';
import {NavigationItem} from '../../interfaces/index';
import {NavigationState} from '../../services/index';

@Component({
  selector: 'docs-breadcrumb',
  imports: [BidiText, RouterLink],
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
  host: {'data-pagefind-ignore': ''},
})
export class Breadcrumb {
  private readonly navigationState = inject(NavigationState);

  readonly breadcrumbItems: Signal<NavigationItem[]> = computed(() => {
    const breadcrumbs: NavigationItem[] = [];
    let activeItem = this.navigationState.activeNavigationItem()?.parent;

    while (activeItem != null) {
      breadcrumbs.push(activeItem);
      activeItem = activeItem.parent;
    }

    return breadcrumbs.reverse();
  });
}
