/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {Component, computed, inject} from '@angular/core';
import {Router} from '@angular/router';

import {ANGULAR_DEV} from '../../core/constants/links';
import {ErrorType, NodeRuntimeState} from '../node-runtime-state.service';

@Component({
  selector: 'docs-tutorial-preview-error',
  templateUrl: './preview-error.component.html',
  styleUrls: ['./preview-error.component.scss'],
})
export class PreviewError {
  private readonly nodeRuntimeState = inject(NodeRuntimeState);
  private readonly router = inject(Router);

  protected readonly error = this.nodeRuntimeState.error;
  protected readonly ErrorType = ErrorType;

  protected readonly originalPageUrl = computed(() => {
    // The next tutorial step keeps this component.
    this.router.lastSuccessfulNavigation();
    return ANGULAR_DEV + this.router.url;
  });
}
