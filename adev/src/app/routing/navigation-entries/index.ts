/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {isDevMode} from '@angular/core';
import type {NavigationItem} from '@angular/docs';
// These imports are expected to be red because they are generated a build time
// @ts-ignore
import ERRORS_NAV_DATA from '../../../content/reference/errors/routes.json' with {type: 'json'};
// @ts-ignore
import EXT_DIAGNOSTICS_NAV_DATA from '../../../content/reference/extended-diagnostics/routes.json' with {type: 'json'};
// @ts-ignore
import FIRST_APP_TUTORIAL_NAV_DATA from '../../../content/tutorials/first-app/first-app/routes.json' with {type: 'json'};
// @ts-ignore
import LEARN_ANGULAR_TUTORIAL_NAV_DATA from '../../../content/tutorials/learn-angular/learn-angular/routes.json' with {type: 'json'};
// @ts-ignore
import DEFERRABLE_VIEWS_TUTORIAL_NAV_DATA from '../../../content/tutorials/deferrable-views/deferrable-views/routes.json' with {type: 'json'};
// @ts-ignore
import SIGNALS_TUTORIAL_NAV_DATA from '../../../content/tutorials/signals/signals/routes.json' with {type: 'json'};
// @ts-ignore
import SIGNAL_FORMS_TUTORIAL_NAV_DATA from '../../../content/tutorials/signal-forms/signal-forms/routes.json' with {type: 'json'};
// @ts-ignore
import API_MANIFEST_JSON from '../../../assets/manifest.json' with {type: 'json'};

export const DOCS_SUB_NAVIGATION_DATA: NavigationItem[] = [
  {
    label: 'المقدمة',
    children: [
      {
        label: 'ما هو Angular؟',
        path: 'overview',
        contentPath: 'introduction/what-is-angular',
      },
      {
        label: 'التثبيت',
        path: 'installation',
        contentPath: 'introduction/installation',
      },
      {
        label: 'الأساسيات',
        children: [
          {
            label: 'نظرة عامة',
            path: 'essentials',
            contentPath: 'introduction/essentials/overview',
          },
          {
            label: 'الـ components',
            path: 'essentials/components',
            contentPath: 'introduction/essentials/components',
          },
          {
            label: 'الـ signals',
            path: 'essentials/signals',
            contentPath: 'introduction/essentials/signals',
          },
          {
            label: 'الـ templates',
            path: 'essentials/templates',
            contentPath: 'introduction/essentials/templates',
          },
          {
            label: 'النماذج باستخدام الـ signals',
            path: 'essentials/signal-forms',
            contentPath: 'introduction/essentials/signal-forms',
            status: 'new',
          },
          {
            label: 'الـ dependency injection',
            path: 'essentials/dependency-injection',
            contentPath: 'introduction/essentials/dependency-injection',
          },
          {
            label: 'الخطوات التالية',
            path: 'essentials/next-steps',
            contentPath: 'introduction/essentials/next-steps',
          },
        ],
      },
      {
        label: 'ابدأ البرمجة! 🚀',
        path: 'tutorials/learn-angular',
      },
    ],
  },
  {
    label: 'أدلة متعمقة',
    children: [
      {
        label: 'الـ signals',
        status: 'updated',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/signals',
            contentPath: 'guide/signals/overview',
          },
          {
            label: 'الحالة التابعة باستخدام linkedSignal',
            path: 'guide/signals/linked-signal',
            contentPath: 'guide/signals/linked-signal',
          },
          {
            label: 'التفاعلية غير المتزامنة باستخدام الـ resources',
            path: 'guide/signals/resource',
            contentPath: 'guide/signals/resource',
          },
          {
            label: 'تأخير تحديثات الـ signals باستخدام debounced',
            path: 'guide/signals/debounced',
            contentPath: 'guide/signals/debounced',
            status: 'new',
          },
          {
            label: 'الـ effects',
            path: 'guide/signals/effect',
            contentPath: 'guide/signals/effect',
            status: 'new',
          },
        ],
      },
      {
        label: 'الـ components',
        children: [
          {
            label: 'بنية الـ component',
            path: 'guide/components',
            contentPath: 'guide/components/anatomy-of-components',
          },
          {
            label: 'الـ selectors',
            path: 'guide/components/selectors',
            contentPath: 'guide/components/selectors',
          },
          {
            label: 'التنسيق',
            path: 'guide/components/styling',
            contentPath: 'guide/components/styling',
          },
          {
            label: 'استقبال البيانات بخصائص الـ input',
            path: 'guide/components/inputs',
            contentPath: 'guide/components/inputs',
          },
          {
            label: 'الأحداث المخصصة باستخدام الـ outputs',
            path: 'guide/components/outputs',
            contentPath: 'guide/components/outputs',
          },
          {
            label: 'الـ content projection باستخدام ng-content',
            path: 'guide/components/content-projection',
            contentPath: 'guide/components/content-projection',
          },
          {
            label: 'الـ host elements',
            path: 'guide/components/host-elements',
            contentPath: 'guide/components/host-elements',
          },
          {
            label: 'دورة الحياة',
            path: 'guide/components/lifecycle',
            contentPath: 'guide/components/lifecycle',
          },
          {
            label: 'الرجوع إلى الـ components الأبناء باستخدام الـ queries',
            path: 'guide/components/queries',
            contentPath: 'guide/components/queries',
          },
          {
            label: 'استخدام الـ DOM APIs',
            path: 'guide/components/dom-apis',
            contentPath: 'guide/components/dom-apis',
          },
          {
            label: 'الوراثة',
            path: 'guide/components/inheritance',
            contentPath: 'guide/components/inheritance',
          },
          {
            label: 'عرض الـ components برمجيًا',
            path: 'guide/components/programmatic-rendering',
            contentPath: 'guide/components/programmatic-rendering',
          },
          {
            label: 'الإعداد المتقدم',
            path: 'guide/components/advanced-configuration',
            contentPath: 'guide/components/advanced-configuration',
          },
          {
            label: 'نظرة عامة على عناصر Angular',
            path: 'guide/elements',
            contentPath: 'guide/elements',
          },
        ],
      },
      {
        label: 'الـ templates',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/templates',
            contentPath: 'guide/templates/overview',
          },
          {
            label: 'ربط النص والخصائص والسمات الديناميكية',
            path: 'guide/templates/binding',
            contentPath: 'guide/templates/binding',
          },
          {
            label: 'إضافة مستمعي الأحداث',
            path: 'guide/templates/event-listeners',
            contentPath: 'guide/templates/event-listeners',
          },
          {
            label: 'الـ two-way binding',
            path: 'guide/templates/two-way-binding',
            contentPath: 'guide/templates/two-way-binding',
          },
          {
            label: 'الـ control flow',
            path: 'guide/templates/control-flow',
            contentPath: 'guide/templates/control-flow',
          },
          {
            label: 'الـ pipes',
            path: 'guide/templates/pipes',
            contentPath: 'guide/templates/pipes',
          },
          {
            label: 'عرض الـ templates القادمة من الـ component الأب باستخدام ng-content',
            path: 'guide/templates/ng-content',
            contentPath: 'guide/templates/ng-content',
          },
          {
            label: 'إنشاء مقاطع الـ template باستخدام ng-template',
            path: 'guide/templates/ng-template',
            contentPath: 'guide/templates/ng-template',
          },
          {
            label: 'تجميع العناصر باستخدام ng-container',
            path: 'guide/templates/ng-container',
            contentPath: 'guide/templates/ng-container',
          },
          {
            label: 'المتغيّرات في الـ templates',
            path: 'guide/templates/variables',
            contentPath: 'guide/templates/variables',
          },
          {
            label: 'التحميل المؤجل باستخدام @defer',
            path: 'guide/templates/defer',
            contentPath: 'guide/templates/defer',
          },
          {
            label: 'حدود الأخطاء باستخدام @boundary',
            path: 'guide/templates/error-boundaries',
            contentPath: 'guide/templates/error-boundaries',
            status: 'new',
          },
          {
            label: 'صياغة التعبيرات',
            path: 'guide/templates/expression-syntax',
            contentPath: 'guide/templates/expression-syntax',
          },
          {
            label: 'المسافات البيضاء في الـ templates',
            path: 'guide/templates/whitespace',
            contentPath: 'guide/templates/whitespace',
          },
        ],
      },
      {
        label: 'الـ directives',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/directives',
            contentPath: 'guide/directives/overview',
          },
          {
            label: 'الـ attribute directives',
            path: 'guide/directives/attribute-directives',
            contentPath: 'guide/directives/attribute-directives',
          },
          {
            label: 'الـ structural directives',
            path: 'guide/directives/structural-directives',
            contentPath: 'guide/directives/structural-directives',
          },
          {
            label: 'الـ directive composition API',
            path: 'guide/directives/directive-composition-api',
            contentPath: 'guide/directives/directive-composition-api',
          },
          {
            label: 'تحسين الصور باستخدام NgOptimizedImage',
            path: 'guide/image-optimization',
            contentPath: 'guide/image-optimization',
          },
        ],
      },
      {
        label: 'الـ dependency injection',
        status: 'updated',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/di',
            contentPath: 'guide/di/overview',
          },
          {
            label: 'إنشاء الـ services واستخدامها',
            path: 'guide/di/creating-and-using-services',
            contentPath: 'guide/di/creating-and-using-services',
          },
          {
            label: 'الـ lazy loading للـ services',
            path: 'guide/di/lazy-loading-services',
            contentPath: 'guide/di/lazy-loading-services',
            status: 'new',
          },
          {
            label: 'تعريف الـ providers الخاصة بالـ dependencies',
            path: 'guide/di/defining-dependency-providers',
            contentPath: 'guide/di/defining-dependency-providers',
          },
          {
            label: 'الـ injection context',
            path: 'guide/di/dependency-injection-context',
            contentPath: 'guide/di/dependency-injection-context',
          },
          {
            label: 'الـ injectors الهرمية',
            path: 'guide/di/hierarchical-dependency-injection',
            contentPath: 'guide/di/hierarchical-dependency-injection',
          },
          {
            label: 'تحسين حجم تطبيق العميل باستخدام الـ lightweight injection tokens',
            path: 'guide/di/lightweight-injection-tokens',
            contentPath: 'guide/di/lightweight-injection-tokens',
          },
          {
            label: 'الـ dependency injection عمليًا',
            path: 'guide/di/di-in-action',
            contentPath: 'guide/di/di-in-action',
          },
          {
            label: 'تصحيح أخطاء الـ dependency injection واستكشاف أخطائه وإصلاحها',
            path: 'guide/di/debugging-and-troubleshooting-di',
            contentPath: 'guide/di/debugging-and-troubleshooting-di',
            status: 'new',
          },
        ],
      },
      {
        label: 'الـ routing',
        status: 'updated',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/routing',
            contentPath: 'guide/routing/overview',
          },
          {
            label: 'تعريف الـ routes',
            path: 'guide/routing/define-routes',
            contentPath: 'guide/routing/define-routes',
          },
          {
            label: 'استراتيجيات تحميل الـ routes',
            path: 'guide/routing/loading-strategies',
            contentPath: 'guide/routing/loading-strategies',
          },
          {
            label: 'عرض الـ routes باستخدام الـ outlets',
            path: 'guide/routing/show-routes-with-outlets',
            contentPath: 'guide/routing/show-routes-with-outlets',
          },
          {
            label: 'الانتقال إلى الـ routes',
            path: 'guide/routing/navigate-to-routes',
            contentPath: 'guide/routing/navigate-to-routes',
          },
          {
            label: 'قراءة حالة الـ route',
            path: 'guide/routing/read-route-state',
            contentPath: 'guide/routing/read-route-state',
          },
          {
            label: 'عمل redirect للـ routes',
            path: 'guide/routing/redirecting-routes',
            contentPath: 'guide/routing/redirecting-routes',
          },
          {
            label: 'التحكم في الوصول إلى الـ routes باستخدام الـ guards',
            path: 'guide/routing/route-guards',
            contentPath: 'guide/routing/route-guards',
          },
          {
            label: 'الـ data resolvers',
            path: 'guide/routing/data-resolvers',
            contentPath: 'guide/routing/data-resolvers',
          },
          {
            label: 'جلب البيانات باستخدام الـ resources',
            path: 'guide/routing/data-fetching-with-resources',
            contentPath: 'guide/routing/data-fetching-with-resources',
            status: 'new',
          },
          {
            label: 'حدود الأخطاء',
            path: 'guide/routing/error-boundaries',
            contentPath: 'guide/routing/error-boundaries',
            status: 'new',
          },
          {
            label: 'دورة الحياة والأحداث',
            path: 'guide/routing/lifecycle-and-events',
            contentPath: 'guide/routing/lifecycle-and-events',
          },
          {
            label: 'اختبار الـ routing والتنقل',
            path: 'guide/routing/testing',
            contentPath: 'guide/routing/testing',
          },
          {
            label: 'مهام الـ routing الشائعة الأخرى',
            path: 'guide/routing/common-router-tasks',
            contentPath: 'guide/routing/common-router-tasks',
          },
          {
            label: 'إنشاء مطابقات مخصصة للـ routes',
            path: 'guide/routing/routing-with-urlmatcher',
            contentPath: 'guide/routing/routing-with-urlmatcher',
          },
          {
            label: 'استراتيجيات العرض',
            path: 'guide/routing/rendering-strategies',
            contentPath: 'guide/routing/rendering-strategies',
          },
          {
            label: 'تخصيص سلوك الـ routes',
            path: 'guide/routing/customizing-route-behavior',
            contentPath: 'guide/routing/customizing-route-behavior',
          },
          {
            label: 'مرجع الـ router',
            path: 'guide/routing/router-reference',
            contentPath: 'guide/routing/router-reference',
          },
          {
            label: 'الرسوم المتحركة للانتقال بين الـ routes',
            path: 'guide/routing/route-transition-animations',
            contentPath: 'guide/routing/route-transition-animations',
          },
        ],
      },
      {
        label: 'النماذج',
        status: 'updated',
        preserveOtherCategoryOrder: true,
        categoriesStatus: [
          {
            'النماذج باستخدام الـ signals': 'new',
          },
        ],
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/forms',
            contentPath: 'guide/forms/overview',
          },

          {
            label: 'نظرة عامة',
            path: 'guide/forms/signals/overview',
            contentPath: 'guide/forms/signals/overview',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الـ form models',
            path: 'guide/forms/signals/models',
            contentPath: 'guide/forms/signals/models',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'تصميم الـ form model',
            path: 'guide/forms/signals/model-design',
            contentPath: 'guide/forms/signals/designing-your-form-model',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'إدارة حالة الحقل',
            path: 'guide/forms/signals/field-state-management',
            contentPath: 'guide/forms/signals/field-state-management',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'التحقق',
            path: 'guide/forms/signals/validation',
            contentPath: 'guide/forms/signals/validation',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'منطق النموذج',
            path: 'guide/forms/signals/form-logic',
            contentPath: 'guide/forms/signals/form-logic',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'المنطق عبر الحقول',
            path: 'guide/forms/signals/cross-field-logic',
            contentPath: 'guide/forms/signals/cross-field-logic',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'إرسال النموذج',
            path: 'guide/forms/signals/form-submission',
            contentPath: 'guide/forms/signals/form-submission',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الـ schemas',
            path: 'guide/forms/signals/schemas',
            contentPath: 'guide/forms/signals/schemas',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الـ metadata للحقل',
            path: 'guide/forms/signals/field-metadata',
            contentPath: 'guide/forms/signals/field-metadata',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'العمليات غير المتزامنة',
            path: 'guide/forms/signals/async-operations',
            contentPath: 'guide/forms/signals/async-operations',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'النماذج الديناميكية باستخدام JSON',
            path: 'guide/forms/signals/dynamic-forms-with-json',
            contentPath: 'guide/forms/signals/dynamic-forms-with-json',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الـ controls المخصصة',
            path: 'guide/forms/signals/custom-controls',
            contentPath: 'guide/forms/signals/custom-controls',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الاختبار',
            path: 'guide/forms/signals/testing',
            contentPath: 'guide/forms/signals/testing',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'المقارنة مع أساليب النماذج الأخرى',
            path: 'guide/forms/signals/comparison',
            contentPath: 'guide/forms/signals/comparison',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الانتقال بالنماذج الحالية إلى Signal Forms',
            path: 'guide/forms/signals/migration',
            contentPath: 'guide/forms/signals/migration',
            category: 'النماذج باستخدام الـ signals',
          },
          {
            label: 'الـ reactive forms',
            path: 'guide/forms/reactive-forms',
            contentPath: 'guide/forms/reactive-forms',
            category: 'الـ reactive forms',
          },
          {
            label: 'النماذج محددة الأنواع',
            path: 'guide/forms/typed-forms',
            contentPath: 'guide/forms/typed-forms',
            category: 'الـ reactive forms',
          },
          {
            label: 'بناء template-driven form',
            path: 'guide/forms/template-driven-forms',
            contentPath: 'guide/forms/template-driven-forms',
            category: 'الـ template-driven forms',
          },
          {
            label: 'التحقق من مدخلات النماذج',
            path: 'guide/forms/form-validation',
            contentPath: 'guide/forms/form-validation',
            category: 'الـ reactive forms',
          },
          {
            label: 'التحقق من مدخلات النماذج',
            path: 'guide/forms/form-validation',
            contentPath: 'guide/forms/form-validation',
            category: 'الـ template-driven forms',
          },
          {
            label: 'بناء النماذج الديناميكية',
            path: 'guide/forms/dynamic-forms',
            contentPath: 'guide/forms/dynamic-forms',
            category: 'الـ reactive forms',
          },
        ],
      },
      {
        label: 'الـ HTTP client',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/http',
            contentPath: 'guide/http/overview',
          },
          {
            label: 'إعداد HttpClient',
            path: 'guide/http/setup',
            contentPath: 'guide/http/setup',
          },
          {
            label: 'إرسال الطلبات',
            path: 'guide/http/making-requests',
            contentPath: 'guide/http/making-requests',
          },
          {
            label: 'جلب البيانات التفاعلي باستخدام httpResource',
            path: 'guide/http/http-resource',
            contentPath: 'guide/http/http-resource',
          },
          {
            label: 'الـ interceptors',
            path: 'guide/http/interceptors',
            contentPath: 'guide/http/interceptors',
          },
          {
            label: 'الاختبار',
            path: 'guide/http/testing',
            contentPath: 'guide/http/testing',
          },
        ],
      },
      {
        label: 'الـ server-side rendering والـ hybrid rendering',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/performance',
            contentPath: 'guide/performance/overview',
          },
          {
            label: 'الـ server-side rendering والـ hybrid rendering',
            path: 'guide/ssr',
            contentPath: 'guide/ssr',
          },
          {
            label: 'الـ hydration',
            path: 'guide/hydration',
            contentPath: 'guide/hydration',
          },
          {
            label: 'الـ incremental hydration',
            path: 'guide/incremental-hydration',
            contentPath: 'guide/incremental-hydration',
          },
        ],
      },
      {
        label: 'الاختبار',
        children: [
          {
            label: 'اختبار الوحدة',
            path: 'guide/testing',
            contentPath: 'guide/testing/overview',
          },
          {
            label: 'أساسيات اختبار الـ components',
            path: 'guide/testing/components-basics',
            contentPath: 'guide/testing/components-basics',
          },
          {
            label: 'سيناريوهات اختبار الـ components',
            path: 'guide/testing/components-scenarios',
            contentPath: 'guide/testing/components-scenarios',
          },
          {
            label: 'اختبار الـ services',
            path: 'guide/testing/services',
            contentPath: 'guide/testing/services',
          },
          {
            label: 'اختبار الـ attribute directives',
            path: 'guide/testing/attribute-directives',
            contentPath: 'guide/testing/attribute-directives',
          },
          {
            label: 'اختبار الـ pipes',
            path: 'guide/testing/pipes',
            contentPath: 'guide/testing/pipes',
          },
          {
            label: 'اختبار الـ routing والتنقل',
            path: 'guide/routing/testing',
            contentPath: 'guide/routing/testing',
            status: 'new',
            isCrossReferenced: true,
          },
          {
            label: 'تصحيح أخطاء الاختبارات',
            path: 'guide/testing/debugging',
            contentPath: 'guide/testing/debugging',
          },
          {
            label: 'تغطية الشيفرة',
            path: 'guide/testing/code-coverage',
            contentPath: 'guide/testing/code-coverage',
          },
          {
            label: 'الـ APIs المساعدة للاختبار',
            path: 'guide/testing/utility-apis',
            contentPath: 'guide/testing/utility-apis',
          },
          {
            label: 'نظرة عامة على الـ component harnesses',
            path: 'guide/testing/component-harnesses-overview',
            contentPath: 'guide/testing/component-harnesses-overview',
          },
          {
            label: 'استخدام الـ component harnesses في الاختبارات',
            path: 'guide/testing/using-component-harnesses',
            contentPath: 'guide/testing/using-component-harnesses',
          },
          {
            label: 'إنشاء harnesses للـ components',
            path: 'guide/testing/creating-component-harnesses',
            contentPath: 'guide/testing/creating-component-harnesses',
          },
          {
            label: 'إضافة دعم الـ harnesses لبيئات اختبار إضافية',
            path: 'guide/testing/component-harnesses-testing-environments',
            contentPath: 'guide/testing/component-harnesses-testing-environments',
          },
          {
            label: 'الانتقال من Karma إلى Vitest',
            path: 'guide/testing/migrating-to-vitest',
            contentPath: 'guide/testing/migrating-to-vitest',
          },
          {
            label: 'الاختبار باستخدام Karma وJasmine',
            path: 'guide/testing/karma',
            contentPath: 'guide/testing/karma',
          },
          {
            label: 'أدوات الاختبار الخاصة بـ Zone.js',
            path: 'guide/testing/zone-js-testing-utilities',
            contentPath: 'guide/testing/zone-js-testing-utilities',
          },
        ],
      },
      {
        label: 'Angular Aria',
        status: 'new',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/aria/overview',
            contentPath: 'guide/aria/overview',
          },
          {
            label: 'الـ accordion',
            path: 'guide/aria/accordion',
            contentPath: 'guide/aria/accordion',
          },
          {
            label: 'الـ autocomplete',
            path: 'guide/aria/autocomplete',
            contentPath: 'guide/aria/autocomplete',
          },
          {
            label: 'الـ combobox',
            path: 'guide/aria/combobox',
            contentPath: 'guide/aria/combobox',
          },
          {
            label: 'الـ grid',
            path: 'guide/aria/grid',
            contentPath: 'guide/aria/grid',
          },
          {
            label: 'الـ listbox',
            path: 'guide/aria/listbox',
            contentPath: 'guide/aria/listbox',
          },
          {
            label: 'الـ menu',
            path: 'guide/aria/menu',
            contentPath: 'guide/aria/menu',
          },
          {
            label: 'الـ menubar',
            path: 'guide/aria/menubar',
            contentPath: 'guide/aria/menubar',
          },
          {
            label: 'الـ multiselect',
            path: 'guide/aria/multiselect',
            contentPath: 'guide/aria/multiselect',
          },
          {
            label: 'الـ select',
            path: 'guide/aria/select',
            contentPath: 'guide/aria/select',
          },
          {
            label: 'الـ tabs',
            path: 'guide/aria/tabs',
            contentPath: 'guide/aria/tabs',
          },
          {
            label: 'الـ toolbar',
            path: 'guide/aria/toolbar',
            contentPath: 'guide/aria/toolbar',
          },
          {
            label: 'الـ tree',
            path: 'guide/aria/tree',
            contentPath: 'guide/aria/tree',
          },
        ],
      },
      {
        label: 'التدويل',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/i18n',
            contentPath: 'guide/i18n/overview',
          },
          {
            label: 'إضافة الـ localize package',
            path: 'guide/i18n/add-package',
            contentPath: 'guide/i18n/add-package',
          },
          {
            label: 'الإشارة إلى اللغات المحلية بالمعرّف',
            path: 'guide/i18n/locale-id',
            contentPath: 'guide/i18n/locale-id',
          },
          {
            label: 'تنسيق البيانات حسب اللغة المحلية',
            path: 'guide/i18n/format-data-locale',
            contentPath: 'guide/i18n/format-data-locale',
          },
          {
            label: 'إعداد الـ component للترجمة',
            path: 'guide/i18n/prepare',
            contentPath: 'guide/i18n/prepare',
          },
          {
            label: 'العمل مع ملفات الترجمة',
            path: 'guide/i18n/translation-files',
            contentPath: 'guide/i18n/translation-files',
          },
          {
            label: 'دمج الترجمات في التطبيق',
            path: 'guide/i18n/merge',
            contentPath: 'guide/i18n/merge',
          },
          {
            label: 'نشر عدة لغات محلية',
            path: 'guide/i18n/deploy',
            contentPath: 'guide/i18n/deploy',
          },
          {
            label: 'استيراد الصيغ العامة لبيانات اللغة المحلية',
            path: 'guide/i18n/import-global-variants',
            contentPath: 'guide/i18n/import-global-variants',
          },
          {
            label: 'إدارة النص المعلَّم بمعرّفات مخصصة',
            path: 'guide/i18n/manage-marked-text',
            contentPath: 'guide/i18n/manage-marked-text',
          },
          {
            label: 'مثال على تطبيق Angular مدوَّل',
            path: 'guide/i18n/example',
            contentPath: 'guide/i18n/example',
          },
        ],
      },
      {
        label: 'الرسوم المتحركة',
        children: [
          {
            label: 'حركات الدخول والخروج',
            path: 'guide/animations',
            contentPath: 'guide/animations/enter-and-leave',
          },
          {
            label: 'الرسوم المتحركة المعقدة باستخدام CSS',
            path: 'guide/animations/css',
            contentPath: 'guide/animations/css',
          },
          {
            label: 'الرسوم المتحركة للانتقال بين الـ routes',
            path: 'guide/routing/route-transition-animations',
            contentPath: 'guide/routing/route-transition-animations',
            isCrossReferenced: true,
          },
        ],
      },
      {
        label: 'السحب والإفلات',
        path: 'guide/drag-drop',
        contentPath: 'guide/drag-drop',
      },
    ],
  },
  {
    label: 'البناء باستخدام الذكاء الاصطناعي',
    children: [
      {
        label: 'ابدأ هنا',
        path: 'ai',
        contentPath: 'ai/overview',
      },
      {
        label: 'مطالبات النماذج اللغوية الكبيرة وإعداد بيئات التطوير المدعومة بالذكاء الاصطناعي',
        path: 'ai/develop-with-ai',
        contentPath: 'ai/develop-with-ai',
      },
      {
        label: 'مهارات الوكلاء',
        path: 'ai/agent-skills',
        contentPath: 'ai/agent-skills',
        status: 'new',
      },
      {
        label: 'إعداد خادم MCP لـ Angular CLI',
        path: 'ai/mcp',
        contentPath: 'ai/mcp-server-setup',
      },
      {
        label: 'معلّم Angular الذكي',
        path: 'ai/ai-tutor',
        contentPath: 'ai/ai-tutor',
      },
      {
        label: 'أنماط التصميم',
        path: 'ai/design-patterns',
        contentPath: 'ai/design-patterns',
      },
      {
        label: 'WebMCP',
        path: 'ai/webmcp',
        contentPath: 'ai/webmcp',
        status: 'new',
      },
    ],
  },
  {
    label: 'أدوات المطورين',
    children: [
      {
        label: 'Angular CLI',
        children: [
          {
            label: 'نظرة عامة',
            path: 'tools/cli',
            contentPath: 'tools/cli/overview',
          },
          {
            label: 'إعداد البيئة المحلية',
            path: 'tools/cli/setup-local',
            contentPath: 'tools/cli/setup-local',
          },
          {
            label: 'بناء تطبيقات Angular',
            path: 'tools/cli/build',
            contentPath: 'tools/cli/build',
          },
          {
            label: 'تشغيل تطبيقات Angular على خادم التطوير',
            path: 'tools/cli/serve',
            contentPath: 'tools/cli/serve',
          },
          {
            label: 'النشر',
            path: 'tools/cli/deployment',
            contentPath: 'tools/cli/deployment',
          },
          {
            label: 'الاختبار الشامل',
            path: 'tools/cli/end-to-end',
            contentPath: 'tools/cli/end-to-end',
          },
          {
            label: 'نظام بناء تطبيقات Angular',
            path: 'tools/cli/build-system-migration',
            contentPath: 'tools/cli/build-system-migration',
          },
          {
            label: 'ضبط بيئات البناء',
            path: 'tools/cli/environments',
            contentPath: 'tools/cli/environments',
          },
          {
            label: 'أدوات البناء في Angular CLI',
            path: 'tools/cli/cli-builder',
            contentPath: 'tools/cli/cli-builder',
          },
          {
            label: 'توليد الشيفرة باستخدام الـ schematics',
            path: 'tools/cli/schematics',
            contentPath: 'tools/cli/schematics',
          },
          {
            label: 'تأليف الـ schematics',
            path: 'tools/cli/schematics-authoring',
            contentPath: 'tools/cli/schematics-authoring',
          },
          {
            label: 'الـ schematics للمكتبات',
            path: 'tools/cli/schematics-for-libraries',
            contentPath: 'tools/cli/schematics-for-libraries',
          },
          {
            label: 'فحص أنواع الـ templates',
            path: 'tools/cli/template-typecheck',
            contentPath: 'tools/cli/template-typecheck',
          },
          {
            label: 'الترجمة البرمجية المسبقة AOT',
            path: 'tools/cli/aot-compiler',
            contentPath: 'tools/cli/aot-compiler',
          },
          {
            label: 'أخطاء الـ metadata في AOT',
            path: 'tools/cli/aot-metadata-errors',
            contentPath: 'tools/cli/aot-metadata-errors',
          },
        ],
      },
      {
        label: 'المكتبات',
        children: [
          {
            label: 'نظرة عامة',
            path: 'tools/libraries',
            contentPath: 'tools/libraries/overview',
          },
          {
            label: 'إنشاء المكتبات',
            path: 'tools/libraries/creating-libraries',
            contentPath: 'tools/libraries/creating-libraries',
          },
          {
            label: 'استخدام المكتبات',
            path: 'tools/libraries/using-libraries',
            contentPath: 'tools/libraries/using-libraries',
          },
          {
            label: 'صيغة الـ package في Angular',
            path: 'tools/libraries/angular-package-format',
            contentPath: 'tools/libraries/angular-package-format',
          },
        ],
      },
      {
        label: 'DevTools',
        children: [
          {
            label: 'نظرة عامة',
            path: 'tools/devtools',
            contentPath: 'tools/devtools/overview',
          },
          {
            label: 'الـ components',
            path: 'tools/devtools/component',
            contentPath: 'tools/devtools/component',
          },
          {
            label: 'الـ Profiler',
            path: 'tools/devtools/profiler',
            contentPath: 'tools/devtools/profiler',
          },
          {
            label: 'الـ injectors',
            path: 'tools/devtools/injectors',
            contentPath: 'tools/devtools/injectors',
          },
          {
            label: 'الـ signals',
            path: 'tools/devtools/signals',
            contentPath: 'tools/devtools/signals',
          },
          {
            label: 'شجرة الـ router',
            path: 'tools/devtools/router',
            contentPath: 'tools/devtools/router',
          },
        ],
      },
      {
        label: 'Angular Language Service',
        path: 'tools/language-service',
        contentPath: 'tools/language-service',
      },
    ],
  },
  {
    label: 'أفضل الممارسات',
    children: [
      {
        label: 'دليل الأسلوب',
        path: 'style-guide',
        contentPath: 'best-practices/style-guide',
      },
      {
        label: 'الأمان',
        path: 'best-practices/security',
        contentPath: 'guide/security', // Have not refactored due to build issues
      },
      {
        label: 'إمكانية الوصول',
        path: 'best-practices/a11y',
        contentPath: 'best-practices/a11y',
      },
      {
        label: 'الأخطاء غير المعالَجة في Angular',
        path: 'best-practices/error-handling',
        contentPath: 'best-practices/error-handling',
      },
      {
        label: 'الأداء',
        preserveOtherCategoryOrder: true,
        children: [
          {
            label: 'نظرة عامة',
            path: 'best-practices/performance',
            contentPath: 'best-practices/performance/overview',
          },

          // Loading Performance
          {
            label: 'استراتيجيات تحميل الـ routes',
            path: 'best-practices/performance/lazy-loaded-routes',
            contentPath: 'guide/routing/loading-strategies',
            category: 'أداء التحميل',
          },
          {
            label: 'التحميل المؤجل باستخدام @defer',
            path: 'best-practices/performance/defer',
            contentPath: 'guide/templates/defer',
            category: 'أداء التحميل',
          },
          {
            label: 'الـ lazy loading للـ services',
            path: 'best-practices/performance/lazy-loading-services',
            contentPath: 'guide/di/lazy-loading-services',
            category: 'أداء التحميل',
          },
          {
            label: 'تحسين الصور',
            path: 'best-practices/performance/image-optimization',
            contentPath: 'guide/image-optimization',
            category: 'أداء التحميل',
          },
          {
            label: 'الـ server-side rendering والـ hybrid rendering',
            path: 'best-practices/performance/ssr',
            contentPath: 'guide/ssr',
            category: 'أداء التحميل',
          },

          // Runtime Performance
          {
            label: 'نظرة عامة',
            path: 'best-practices/runtime-performance',
            contentPath: 'best-practices/runtime-performance/overview',
            category: 'الأداء وقت التشغيل',
          },
          {
            label: 'الـ zoneless من دون Zone.js',
            path: 'guide/zoneless',
            contentPath: 'guide/zoneless',
            category: 'الأداء وقت التشغيل',
          },
          {
            label: 'العمليات الحسابية البطيئة',
            path: 'best-practices/slow-computations',
            contentPath: 'best-practices/runtime-performance/slow-computations',
            category: 'الأداء وقت التشغيل',
          },
          {
            label: 'تخطي الأشجار الفرعية للـ components',
            path: 'best-practices/skipping-subtrees',
            contentPath: 'best-practices/runtime-performance/skipping-subtrees',
            category: 'الأداء وقت التشغيل',
          },
          {
            label: 'معالجة تلوّث المنطقة',
            path: 'best-practices/zone-pollution',
            contentPath: 'best-practices/runtime-performance/zone-pollution',
            category: 'الأداء وقت التشغيل',
          },

          {
            label: 'تحليل الأداء باستخدام Chrome DevTools',
            path: 'best-practices/profiling-with-chrome-devtools',
            contentPath: 'best-practices/runtime-performance/profiling-with-chrome-devtools',
            category: 'الأداء وقت التشغيل',
          },
        ],
      },
      {
        label: 'إبقاء المشاريع محدَّثة',
        path: 'update',
        contentPath: 'best-practices/update',
      },
    ],
  },
  {
    label: 'فعاليات المطورين',
    children: [
      {
        label: 'إصدار Angular v22',
        path: 'events/v22',
        contentPath: 'events/v22',
        status: 'new',
      },
      {
        label: 'إصدار Angular v21',
        path: 'events/v21',
        contentPath: 'events/v21',
      },
    ],
  },
  {
    label: 'النظام البيئي الموسَّع',
    children: [
      {
        label: 'NgModules',
        path: 'guide/ngmodules/overview',
        contentPath: 'guide/ngmodules/overview',
      },
      {
        label: 'الرسوم المتحركة القديمة',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/legacy-animations',
            contentPath: 'guide/animations/overview',
          },
          {
            label: 'انتقالات الرسوم المتحركة والـ triggers',
            path: 'guide/legacy-animations/transition-and-triggers',
            contentPath: 'guide/animations/transition-and-triggers',
          },
          {
            label: 'التسلسلات المعقدة',
            path: 'guide/legacy-animations/complex-sequences',
            contentPath: 'guide/animations/complex-sequences',
          },
          {
            label: 'الرسوم المتحركة القابلة لإعادة الاستخدام',
            path: 'guide/legacy-animations/reusable-animations',
            contentPath: 'guide/animations/reusable-animations',
          },
          {
            label: 'الانتقال من الـ package الخاص بالرسوم المتحركة في Angular',
            path: 'guide/animations/migration',
            contentPath: 'guide/animations/migration',
          },
        ],
      },
      {
        label: 'استخدام RxJS مع Angular',
        children: [
          {
            label: 'التكامل بين RxJS والـ signals في Angular',
            path: 'ecosystem/rxjs-interop',
            contentPath: 'ecosystem/rxjs-interop/signals-interop',
          },
          {
            label: 'التكامل بين RxJS والـ outputs الخاصة بالـ components والـ directives',
            path: 'ecosystem/rxjs-interop/output-interop',
            contentPath: 'ecosystem/rxjs-interop/output-interop',
          },
          {
            label: 'إلغاء الـ subscription باستخدام takeUntilDestroyed',
            path: 'ecosystem/rxjs-interop/take-until-destroyed',
            contentPath: 'ecosystem/rxjs-interop/take-until-destroyed',
          },
        ],
      },
      {
        label: 'الـ service workers وتطبيقات PWA',
        children: [
          {
            label: 'نظرة عامة',
            path: 'ecosystem/service-workers',
            contentPath: 'ecosystem/service-workers/overview',
          },
          {
            label: 'البدء',
            path: 'ecosystem/service-workers/getting-started',
            contentPath: 'ecosystem/service-workers/getting-started',
          },
          {
            label: 'سكربتات الـ service worker المخصصة',
            path: 'ecosystem/service-workers/custom-service-worker-scripts',
            contentPath: 'ecosystem/service-workers/custom-service-worker-scripts',
          },
          {
            label: 'ملف إعداد الـ service worker',
            path: 'ecosystem/service-workers/config',
            contentPath: 'ecosystem/service-workers/config',
          },
          {
            label: 'التواصل مع الـ service worker',
            path: 'ecosystem/service-workers/communications',
            contentPath: 'ecosystem/service-workers/communications',
          },
          {
            label: 'الإشعارات الفورية',
            path: 'ecosystem/service-workers/push-notifications',
            contentPath: 'ecosystem/service-workers/push-notifications',
          },
          {
            label: 'عمليات DevOps للـ service worker',
            path: 'ecosystem/service-workers/devops',
            contentPath: 'ecosystem/service-workers/devops',
          },
          {
            label: 'نمط هيكل التطبيق',
            path: 'ecosystem/service-workers/app-shell',
            contentPath: 'ecosystem/service-workers/app-shell',
          },
        ],
      },
      {
        label: 'عمّال الويب',
        path: 'ecosystem/web-workers',
        contentPath: 'ecosystem/web-workers',
      },
      {
        label: 'مسار بناء مخصّص',
        path: 'ecosystem/custom-build-pipeline',
        contentPath: 'ecosystem/custom-build-pipeline',
      },
      {
        label: 'Tailwind',
        path: 'guide/tailwind',
        contentPath: 'guide/tailwind',
      },
      {
        label: 'Angular Fire',
        path: 'https://github.com/angular/angularfire#readme',
      },
      {
        label: 'Google Maps',
        path: 'https://github.com/angular/components/tree/main/src/google-maps#readme',
      },
      {
        label: 'Google Pay',
        path: 'https://github.com/google-pay/google-pay-button#angular',
      },
      {
        label: 'مشغّل YouTube',
        path: 'https://github.com/angular/components/blob/main/src/youtube-player/README.md',
      },
      {
        label: 'Angular CDK',
        path: 'https://material.angular.dev/cdk/categories',
      },
      {
        label: 'Angular Material',
        path: 'https://material.angular.dev/',
      },
    ],
  },
  ...(isDevMode()
    ? [
        {
          label: 'دليل تطوير adev',
          children: [
            {
              label: 'معرض العناصر الشامل',
              path: 'kitchen-sink',
              contentPath: 'kitchen-sink',
            },
          ],
        },
      ]
    : []),
];

export const TUTORIALS_SUB_NAVIGATION_DATA: NavigationItem[] = [
  FIRST_APP_TUTORIAL_NAV_DATA,
  LEARN_ANGULAR_TUTORIAL_NAV_DATA,
  DEFERRABLE_VIEWS_TUTORIAL_NAV_DATA,
  SIGNALS_TUTORIAL_NAV_DATA,
  SIGNAL_FORMS_TUTORIAL_NAV_DATA,
  {
    path: 'tutorials',
    contentPath: 'tutorials/home',
    label: 'الدروس التعليمية',
  },
];

export const REFERENCE_SUB_NAVIGATION_DATA: NavigationItem[] = [
  {
    label: 'خارطة الطريق',
    path: 'roadmap',
    contentPath: 'reference/roadmap',
  },
  {
    label: 'المصطلحات',
    path: 'reference/glossary',
    contentPath: 'reference/glossary',
  },
  {
    label: 'شارك في المشروع',
    path: 'https://github.com/angular/angular/blob/main/CONTRIBUTING.md',
  },
  {
    label: 'مرجع الـ API',
    preserveOtherCategoryOrder: true,
    children: [
      {
        label: 'نظرة عامة',
        path: 'api',
      },
      ...getApiNavigationItems(),
    ],
  },
  {
    label: 'مرجع الـ CLI',
    children: [
      {
        label: 'نظرة عامة',
        path: 'cli',
        contentPath: 'reference/cli',
      },
      {
        label: 'ng add',
        path: 'cli/add',
      },
      {
        label: 'ng analytics',
        children: [
          {
            label: 'نظرة عامة',
            path: 'cli/analytics',
          },
          {
            label: 'تعطيل',
            path: 'cli/analytics/disable',
          },
          {
            label: 'تفعيل',
            path: 'cli/analytics/enable',
          },
          {
            label: 'info',
            path: 'cli/analytics/info',
          },
          {
            label: 'prompt',
            path: 'cli/analytics/prompt',
          },
        ],
      },
      {
        label: 'ng build',
        path: 'cli/build',
      },
      {
        label: 'ng cache',
        children: [
          {
            label: 'نظرة عامة',
            path: 'cli/cache',
          },
          {
            label: 'clean',
            path: 'cli/cache/clean',
          },
          {
            label: 'تعطيل',
            path: 'cli/cache/disable',
          },
          {
            label: 'تفعيل',
            path: 'cli/cache/enable',
          },
          {
            label: 'info',
            path: 'cli/cache/info',
          },
        ],
      },
      {
        label: 'ng completion',
        children: [
          {
            label: 'نظرة عامة',
            path: 'cli/completion',
          },
          {
            label: 'script',
            path: 'cli/completion/script',
          },
        ],
      },
      {
        label: 'ng config',
        path: 'cli/config',
      },
      {
        label: 'ng deploy',
        path: 'cli/deploy',
      },
      {
        label: 'ng e2e',
        path: 'cli/e2e',
      },
      {
        label: 'ng extract-i18n',
        path: 'cli/extract-i18n',
      },
      {
        label: 'ng generate',
        children: [
          {
            label: 'نظرة عامة',
            path: 'cli/generate',
          },
          {
            label: 'ai-config',
            path: 'cli/generate/ai-config',
          },
          {
            label: 'app-shell',
            path: 'cli/generate/app-shell',
          },
          {
            label: 'application',
            path: 'cli/generate/application',
          },
          {
            label: 'class',
            path: 'cli/generate/class',
          },
          {
            label: 'component',
            path: 'cli/generate/component',
          },
          {
            label: 'config',
            path: 'cli/generate/config',
          },
          {
            label: 'directive',
            path: 'cli/generate/directive',
          },
          {
            label: 'entry-point',
            path: 'cli/generate/entry-point',
          },
          {
            label: 'enum',
            path: 'cli/generate/enum',
          },
          {
            label: 'environments',
            path: 'cli/generate/environments',
          },
          {
            label: 'guard',
            path: 'cli/generate/guard',
          },
          {
            label: 'interceptor',
            path: 'cli/generate/interceptor',
          },
          {
            label: 'interface',
            path: 'cli/generate/interface',
          },
          {
            label: 'library',
            path: 'cli/generate/library',
          },
          {
            label: 'module',
            path: 'cli/generate/module',
          },
          {
            label: 'pipe',
            path: 'cli/generate/pipe',
          },
          {
            label: 'resolver',
            path: 'cli/generate/resolver',
          },
          {
            label: 'service-worker',
            path: 'cli/generate/service-worker',
          },
          {
            label: 'service',
            path: 'cli/generate/service',
          },
          {
            label: 'web-worker',
            path: 'cli/generate/web-worker',
          },
        ],
      },
      {
        label: 'ng lint',
        path: 'cli/lint',
      },
      {
        label: 'ng new',
        path: 'cli/new',
      },
      {
        label: 'ng run',
        path: 'cli/run',
      },
      {
        label: 'ng serve',
        path: 'cli/serve',
      },
      {
        label: 'ng test',
        path: 'cli/test',
      },
      {
        label: 'ng update',
        path: 'cli/update',
      },
      {
        label: 'ng version',
        path: 'cli/version',
      },
    ],
  },
  {
    label: 'موسوعة الأخطاء',
    children: [
      {
        label: 'نظرة عامة',
        path: 'errors',
        contentPath: 'reference/errors/overview',
      },
      ...ERRORS_NAV_DATA,
    ],
  },
  {
    label: 'التشخيصات الموسَّعة',
    children: [
      {
        label: 'نظرة عامة',
        path: 'extended-diagnostics',
        contentPath: 'reference/extended-diagnostics/overview',
      },
      ...EXT_DIAGNOSTICS_NAV_DATA,
    ],
  },
  {
    label: 'الإصدارات والإطلاقات',
    path: 'reference/releases',
    contentPath: 'reference/releases',
  },
  {
    label: 'توافق الإصدارات',
    path: 'reference/versions',
    contentPath: 'reference/versions',
  },
  {
    label: 'دليل التحديث',
    path: 'update-guide',
  },
  {
    label: 'الإعدادات',
    children: [
      {
        label: 'بنية الملفات',
        path: 'reference/configs/file-structure',
        contentPath: 'reference/configs/file-structure',
      },
      {
        label: 'إعداد الـ workspace',
        path: 'reference/configs/workspace-config',
        contentPath: 'reference/configs/workspace-config',
      },
      {
        label: 'خيارات مصرِّف Angular',
        path: 'reference/configs/angular-compiler-options',
        contentPath: 'reference/configs/angular-compiler-options',
      },
      {
        label: 'الـ dependencies الخاصة بـ npm',
        path: 'reference/configs/npm-packages',
        contentPath: 'reference/configs/npm-packages',
      },
    ],
  },
  {
    label: 'الـ migrations',
    children: [
      {
        label: 'نظرة عامة',
        path: 'reference/migrations',
        contentPath: 'reference/migrations/overview',
      },
      {
        label: 'الانتقال بمشروع Angular قائم إلى الـ standalone',
        path: 'reference/migrations/standalone',
        contentPath: 'reference/migrations/standalone',
      },
      {
        label: 'صياغة الـ control flow',
        path: 'reference/migrations/control-flow',
        contentPath: 'reference/migrations/control-flow',
      },
      {
        label: 'الدالة inject()',
        path: 'reference/migrations/inject-function',
        contentPath: 'reference/migrations/inject-function',
      },
      {
        label: 'الـ routes التي تُحمَّل بأسلوب lazy',
        path: 'reference/migrations/route-lazy-loading',
        contentPath: 'reference/migrations/route-lazy-loading',
      },
      {
        label: 'الـ signal inputs',
        path: 'reference/migrations/signal-inputs',
        contentPath: 'reference/migrations/signal-inputs',
      },
      {
        label: 'الدالة output()',
        path: 'reference/migrations/outputs',
        contentPath: 'reference/migrations/outputs',
      },
      {
        label: 'الـ signal queries',
        path: 'reference/migrations/signal-queries',
        contentPath: 'reference/migrations/signal-queries',
      },
      {
        label: 'تنظيف الاستيرادات غير المستخدمة',
        path: 'reference/migrations/cleanup-unused-imports',
        contentPath: 'reference/migrations/cleanup-unused-imports',
      },
      {
        label: 'الوسوم ذاتية الإغلاق',
        path: 'reference/migrations/self-closing-tags',
        contentPath: 'reference/migrations/self-closing-tags',
      },
      {
        label: 'من NgClass إلى الـ class bindings',
        path: 'reference/migrations/ngclass-to-class',
        contentPath: 'reference/migrations/ngclass-to-class',
      },
      {
        label: 'من NgStyle إلى الـ style bindings',
        path: 'reference/migrations/ngstyle-to-style',
        contentPath: 'reference/migrations/ngstyle-to-style',
      },
      {
        label: 'الـ migration الخاص بـ RouterTestingModule',
        path: 'reference/migrations/router-testing-module-migration',
        contentPath: 'reference/migrations/router-testing-module-migration',
      },
      {
        label: 'تحويل استخدام CommonModule إلى standalone imports',
        path: 'reference/migrations/common-to-standalone',
        contentPath: 'reference/migrations/common-to-standalone',
      },
      {
        label: 'من Injectable إلى Service',
        path: 'reference/migrations/injectable-to-service',
        contentPath: 'reference/migrations/injectable-to-service',
      },
    ],
  },
];

export const FOOTER_NAVIGATION_DATA: NavigationItem[] = [
  {
    label: 'الحزمة الإعلامية',
    path: 'press-kit',
    contentPath: 'reference/press-kit',
  },
  {
    label: 'الترخيص',
    path: 'license',
    contentPath: 'reference/license',
  },
];

export const ALL_ITEMS = [
  ...DOCS_SUB_NAVIGATION_DATA,
  ...REFERENCE_SUB_NAVIGATION_DATA,
  ...FOOTER_NAVIGATION_DATA,
  ...TUTORIALS_SUB_NAVIGATION_DATA,
];

interface ApiManifestPackage {
  normalizedModuleName: string;
  moduleLabel: string;
  entries: {name: string; category: string | undefined}[];
}

function getApiNavigationItems(): NavigationItem[] {
  const manifest = API_MANIFEST_JSON as ApiManifestPackage[];

  const apiNavigationItems: NavigationItem[] = [];

  for (const packageEntry of manifest) {
    const packageNavigationItem: NavigationItem = {
      label: packageEntry.moduleLabel,
      children: packageEntry.entries.map((api) => ({
        path: getApiUrl(packageEntry, api.name),
        label: api.name,
        category: api.category,
      })),
    };

    apiNavigationItems.push(packageNavigationItem);
  }

  return apiNavigationItems;
}

function getApiUrl(packageEntry: ApiManifestPackage, apiName: string): string {
  const packageName = packageEntry.normalizedModuleName
    // packages like `angular_core` should be `core`
    // packages like `angular_animation_browser` should be `animation/browser`
    .replace('angular_', '')
    .replaceAll('_', '/');
  return `api/${packageName}/${apiName}`;
}
