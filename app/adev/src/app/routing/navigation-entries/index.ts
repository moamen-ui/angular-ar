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
            label: 'التركيب باستخدام المكوّنات',
            path: 'essentials/components',
            contentPath: 'introduction/essentials/components',
          },
          {
            label: 'التفاعلية باستخدام الإشارات',
            path: 'essentials/signals',
            contentPath: 'introduction/essentials/signals',
          },
          {
            label: 'الواجهات الديناميكية باستخدام القوالب',
            path: 'essentials/templates',
            contentPath: 'introduction/essentials/templates',
          },
          {
            label: 'النماذج باستخدام الإشارات',
            path: 'essentials/signal-forms',
            contentPath: 'introduction/essentials/signal-forms',
            status: 'new',
          },
          {
            label: 'التصميم المعياري باستخدام حقن التبعيات',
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
        label: 'الإشارات',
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
            label: 'التفاعلية غير المتزامنة باستخدام الموارد',
            path: 'guide/signals/resource',
            contentPath: 'guide/signals/resource',
          },
          {
            label: 'الإشارات المؤخَّرة باستخدام debounced',
            path: 'guide/signals/debounced',
            contentPath: 'guide/signals/debounced',
            status: 'new',
          },
          {
            label: 'التأثيرات للواجهات غير التفاعلية',
            path: 'guide/signals/effect',
            contentPath: 'guide/signals/effect',
            status: 'new',
          },
        ],
      },
      {
        label: 'المكوّنات',
        children: [
          {
            label: 'بنية المكوّن',
            path: 'guide/components',
            contentPath: 'guide/components/anatomy-of-components',
          },
          {
            label: 'المحدِّدات',
            path: 'guide/components/selectors',
            contentPath: 'guide/components/selectors',
          },
          {
            label: 'التنسيق',
            path: 'guide/components/styling',
            contentPath: 'guide/components/styling',
          },
          {
            label: 'استقبال البيانات بخصائص المُدخلات',
            path: 'guide/components/inputs',
            contentPath: 'guide/components/inputs',
          },
          {
            label: 'الأحداث المخصصة باستخدام المُخرجات',
            path: 'guide/components/outputs',
            contentPath: 'guide/components/outputs',
          },
          {
            label: 'إسقاط المحتوى باستخدام ng-content',
            path: 'guide/components/content-projection',
            contentPath: 'guide/components/content-projection',
          },
          {
            label: 'العناصر المضيفة',
            path: 'guide/components/host-elements',
            contentPath: 'guide/components/host-elements',
          },
          {
            label: 'دورة الحياة',
            path: 'guide/components/lifecycle',
            contentPath: 'guide/components/lifecycle',
          },
          {
            label: 'الرجوع إلى أبناء المكوّن باستخدام الاستعلامات',
            path: 'guide/components/queries',
            contentPath: 'guide/components/queries',
          },
          {
            label: 'استخدام واجهات DOM البرمجية',
            path: 'guide/components/dom-apis',
            contentPath: 'guide/components/dom-apis',
          },
          {
            label: 'الوراثة',
            path: 'guide/components/inheritance',
            contentPath: 'guide/components/inheritance',
          },
          {
            label: 'عرض المكوّنات برمجيًا',
            path: 'guide/components/programmatic-rendering',
            contentPath: 'guide/components/programmatic-rendering',
          },
          {
            label: 'الإعداد المتقدم',
            path: 'guide/components/advanced-configuration',
            contentPath: 'guide/components/advanced-configuration',
          },
          {
            label: 'عناصر مخصصة (Custom Elements)',
            path: 'guide/elements',
            contentPath: 'guide/elements',
          },
        ],
      },
      {
        label: 'القوالب',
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
            label: 'الربط ثنائي الاتجاه',
            path: 'guide/templates/two-way-binding',
            contentPath: 'guide/templates/two-way-binding',
          },
          {
            label: 'التحكم في التدفق',
            path: 'guide/templates/control-flow',
            contentPath: 'guide/templates/control-flow',
          },
          {
            label: 'الأنابيب',
            path: 'guide/templates/pipes',
            contentPath: 'guide/templates/pipes',
          },
          {
            label: 'إسقاط المحتوى الفرعي باستخدام ng-content',
            path: 'guide/templates/ng-content',
            contentPath: 'guide/templates/ng-content',
          },
          {
            label: 'إنشاء مقاطع القوالب باستخدام ng-template',
            path: 'guide/templates/ng-template',
            contentPath: 'guide/templates/ng-template',
          },
          {
            label: 'تجميع العناصر باستخدام ng-container',
            path: 'guide/templates/ng-container',
            contentPath: 'guide/templates/ng-container',
          },
          {
            label: 'المتغيّرات في القوالب',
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
            label: 'المسافات البيضاء في القوالب',
            path: 'guide/templates/whitespace',
            contentPath: 'guide/templates/whitespace',
          },
        ],
      },
      {
        label: 'الموجّهات',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/directives',
            contentPath: 'guide/directives/overview',
          },
          {
            label: 'موجّهات السمة',
            path: 'guide/directives/attribute-directives',
            contentPath: 'guide/directives/attribute-directives',
          },
          {
            label: 'الموجّهات البنيوية',
            path: 'guide/directives/structural-directives',
            contentPath: 'guide/directives/structural-directives',
          },
          {
            label: 'واجهة تركيب الموجّهات البرمجية',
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
        label: 'حقن التبعيات',
        status: 'updated',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/di',
            contentPath: 'guide/di/overview',
          },
          {
            label: 'إنشاء الخدمات واستخدامها',
            path: 'guide/di/creating-and-using-services',
            contentPath: 'guide/di/creating-and-using-services',
          },
          {
            label: 'التحميل الكسول للخدمات',
            path: 'guide/di/lazy-loading-services',
            contentPath: 'guide/di/lazy-loading-services',
            status: 'new',
          },
          {
            label: 'تعريف مزوّدات التبعيات',
            path: 'guide/di/defining-dependency-providers',
            contentPath: 'guide/di/defining-dependency-providers',
          },
          {
            label: 'سياق الحقن',
            path: 'guide/di/dependency-injection-context',
            contentPath: 'guide/di/dependency-injection-context',
          },
          {
            label: 'الحاقنات الهرمية',
            path: 'guide/di/hierarchical-dependency-injection',
            contentPath: 'guide/di/hierarchical-dependency-injection',
          },
          {
            label: 'تحسين رموز الحقن',
            path: 'guide/di/lightweight-injection-tokens',
            contentPath: 'guide/di/lightweight-injection-tokens',
          },
          {
            label: 'حقن التبعيات عمليًا',
            path: 'guide/di/di-in-action',
            contentPath: 'guide/di/di-in-action',
          },
          {
            label: 'تصحيح أخطاء حقن التبعيات واستكشافها',
            path: 'guide/di/debugging-and-troubleshooting-di',
            contentPath: 'guide/di/debugging-and-troubleshooting-di',
            status: 'new',
          },
        ],
      },
      {
        label: 'التوجيه',
        status: 'updated',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/routing',
            contentPath: 'guide/routing/overview',
          },
          {
            label: 'تعريف المسارات',
            path: 'guide/routing/define-routes',
            contentPath: 'guide/routing/define-routes',
          },
          {
            label: 'استراتيجيات تحميل المسارات',
            path: 'guide/routing/loading-strategies',
            contentPath: 'guide/routing/loading-strategies',
          },
          {
            label: 'عرض المسارات باستخدام المنافذ',
            path: 'guide/routing/show-routes-with-outlets',
            contentPath: 'guide/routing/show-routes-with-outlets',
          },
          {
            label: 'الانتقال إلى المسارات',
            path: 'guide/routing/navigate-to-routes',
            contentPath: 'guide/routing/navigate-to-routes',
          },
          {
            label: 'قراءة حالة المسار',
            path: 'guide/routing/read-route-state',
            contentPath: 'guide/routing/read-route-state',
          },
          {
            label: 'إعادة توجيه المسارات',
            path: 'guide/routing/redirecting-routes',
            contentPath: 'guide/routing/redirecting-routes',
          },
          {
            label: 'التحكم في الوصول إلى المسارات باستخدام الحرّاس',
            path: 'guide/routing/route-guards',
            contentPath: 'guide/routing/route-guards',
          },
          {
            label: 'محلِّلات بيانات المسارات',
            path: 'guide/routing/data-resolvers',
            contentPath: 'guide/routing/data-resolvers',
          },
          {
            label: 'جلب البيانات باستخدام الموارد',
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
            label: 'اختبار التوجيه والتنقل',
            path: 'guide/routing/testing',
            contentPath: 'guide/routing/testing',
          },
          {
            label: 'مهام توجيه أخرى',
            path: 'guide/routing/common-router-tasks',
            contentPath: 'guide/routing/common-router-tasks',
          },
          {
            label: 'إنشاء مطابقات مسارات مخصصة',
            path: 'guide/routing/routing-with-urlmatcher',
            contentPath: 'guide/routing/routing-with-urlmatcher',
          },
          {
            label: 'استراتيجيات العرض',
            path: 'guide/routing/rendering-strategies',
            contentPath: 'guide/routing/rendering-strategies',
          },
          {
            label: 'تخصيص سلوك المسارات',
            path: 'guide/routing/customizing-route-behavior',
            contentPath: 'guide/routing/customizing-route-behavior',
          },
          {
            label: 'مرجع الموجِّه',
            path: 'guide/routing/router-reference',
            contentPath: 'guide/routing/router-reference',
          },
          {
            label: 'حركات الانتقال بين المسارات',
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
            'نماذج الإشارات': 'new',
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
            category: 'نماذج الإشارات',
          },
          {
            label: 'نماذج البيانات',
            path: 'guide/forms/signals/models',
            contentPath: 'guide/forms/signals/models',
            category: 'نماذج الإشارات',
          },
          {
            label: 'تصميم نموذج البيانات',
            path: 'guide/forms/signals/model-design',
            contentPath: 'guide/forms/signals/designing-your-form-model',
            category: 'نماذج الإشارات',
          },
          {
            label: 'إدارة حالة الحقل',
            path: 'guide/forms/signals/field-state-management',
            contentPath: 'guide/forms/signals/field-state-management',
            category: 'نماذج الإشارات',
          },
          {
            label: 'التحقق',
            path: 'guide/forms/signals/validation',
            contentPath: 'guide/forms/signals/validation',
            category: 'نماذج الإشارات',
          },
          {
            label: 'منطق النموذج',
            path: 'guide/forms/signals/form-logic',
            contentPath: 'guide/forms/signals/form-logic',
            category: 'نماذج الإشارات',
          },
          {
            label: 'المنطق عبر الحقول',
            path: 'guide/forms/signals/cross-field-logic',
            contentPath: 'guide/forms/signals/cross-field-logic',
            category: 'نماذج الإشارات',
          },
          {
            label: 'إرسال النموذج',
            path: 'guide/forms/signals/form-submission',
            contentPath: 'guide/forms/signals/form-submission',
            category: 'نماذج الإشارات',
          },
          {
            label: 'المخططات',
            path: 'guide/forms/signals/schemas',
            contentPath: 'guide/forms/signals/schemas',
            category: 'نماذج الإشارات',
          },
          {
            label: 'البيانات الوصفية للحقل',
            path: 'guide/forms/signals/field-metadata',
            contentPath: 'guide/forms/signals/field-metadata',
            category: 'نماذج الإشارات',
          },
          {
            label: 'العمليات غير المتزامنة',
            path: 'guide/forms/signals/async-operations',
            contentPath: 'guide/forms/signals/async-operations',
            category: 'نماذج الإشارات',
          },
          {
            label: 'النماذج الديناميكية باستخدام JSON',
            path: 'guide/forms/signals/dynamic-forms-with-json',
            contentPath: 'guide/forms/signals/dynamic-forms-with-json',
            category: 'نماذج الإشارات',
          },
          {
            label: 'عناصر التحكم المخصصة',
            path: 'guide/forms/signals/custom-controls',
            contentPath: 'guide/forms/signals/custom-controls',
            category: 'نماذج الإشارات',
          },
          {
            label: 'الاختبار',
            path: 'guide/forms/signals/testing',
            contentPath: 'guide/forms/signals/testing',
            category: 'نماذج الإشارات',
          },
          {
            label: 'المقارنة مع أساليب النماذج الأخرى',
            path: 'guide/forms/signals/comparison',
            contentPath: 'guide/forms/signals/comparison',
            category: 'نماذج الإشارات',
          },
          {
            label: 'الترحيل من النماذج التفاعلية',
            path: 'guide/forms/signals/migration',
            contentPath: 'guide/forms/signals/migration',
            category: 'نماذج الإشارات',
          },
          {
            label: 'النماذج التفاعلية',
            path: 'guide/forms/reactive-forms',
            contentPath: 'guide/forms/reactive-forms',
            category: 'النماذج التفاعلية',
          },
          {
            label: 'النماذج التفاعلية محددة الأنواع',
            path: 'guide/forms/typed-forms',
            contentPath: 'guide/forms/typed-forms',
            category: 'النماذج التفاعلية',
          },
          {
            label: 'النماذج المعتمدة على القالب',
            path: 'guide/forms/template-driven-forms',
            contentPath: 'guide/forms/template-driven-forms',
            category: 'النماذج المعتمدة على القالب',
          },
          {
            label: 'التحقق من مدخلات النماذج',
            path: 'guide/forms/form-validation',
            contentPath: 'guide/forms/form-validation',
            category: 'النماذج التفاعلية',
          },
          {
            label: 'التحقق من مدخلات النماذج',
            path: 'guide/forms/form-validation',
            contentPath: 'guide/forms/form-validation',
            category: 'النماذج المعتمدة على القالب',
          },
          {
            label: 'بناء النماذج الديناميكية',
            path: 'guide/forms/dynamic-forms',
            contentPath: 'guide/forms/dynamic-forms',
            category: 'النماذج التفاعلية',
          },
        ],
      },
      {
        label: 'عميل HTTP',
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
            label: 'اعتراض الطلبات والاستجابات',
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
        label: 'العرض من جهة الخادم والعرض الهجين',
        children: [
          {
            label: 'نظرة عامة',
            path: 'guide/performance',
            contentPath: 'guide/performance/overview',
          },
          {
            label: 'العرض من جهة الخادم والعرض الهجين',
            path: 'guide/ssr',
            contentPath: 'guide/ssr',
          },
          {
            label: 'الترطيب (hydration)',
            path: 'guide/hydration',
            contentPath: 'guide/hydration',
          },
          {
            label: 'الترطيب التدريجي',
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
            label: 'أساسيات اختبار المكوّنات',
            path: 'guide/testing/components-basics',
            contentPath: 'guide/testing/components-basics',
          },
          {
            label: 'سيناريوهات اختبار المكوّنات',
            path: 'guide/testing/components-scenarios',
            contentPath: 'guide/testing/components-scenarios',
          },
          {
            label: 'اختبار الخدمات',
            path: 'guide/testing/services',
            contentPath: 'guide/testing/services',
          },
          {
            label: 'اختبار موجّهات السمة',
            path: 'guide/testing/attribute-directives',
            contentPath: 'guide/testing/attribute-directives',
          },
          {
            label: 'اختبار الأنابيب',
            path: 'guide/testing/pipes',
            contentPath: 'guide/testing/pipes',
          },
          {
            label: 'اختبار التوجيه والتنقل',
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
            label: 'واجهات الاختبار البرمجية المساعدة',
            path: 'guide/testing/utility-apis',
            contentPath: 'guide/testing/utility-apis',
          },
          {
            label: 'نظرة عامة على أدوات تسخير المكوّنات',
            path: 'guide/testing/component-harnesses-overview',
            contentPath: 'guide/testing/component-harnesses-overview',
          },
          {
            label: 'استخدام أدوات تسخير المكوّنات في الاختبارات',
            path: 'guide/testing/using-component-harnesses',
            contentPath: 'guide/testing/using-component-harnesses',
          },
          {
            label: 'إنشاء أدوات تسخير الاختبار لمكوّناتك',
            path: 'guide/testing/creating-component-harnesses',
            contentPath: 'guide/testing/creating-component-harnesses',
          },
          {
            label: 'إضافة دعم أدوات التسخير لبيئات اختبار إضافية',
            path: 'guide/testing/component-harnesses-testing-environments',
            contentPath: 'guide/testing/component-harnesses-testing-environments',
          },
          {
            label: 'الترحيل من Karma إلى Vitest',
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
            label: 'الأكورديون',
            path: 'guide/aria/accordion',
            contentPath: 'guide/aria/accordion',
          },
          {
            label: 'الإكمال التلقائي (Autocomplete)',
            path: 'guide/aria/autocomplete',
            contentPath: 'guide/aria/autocomplete',
          },
          {
            label: 'مربع التحرير والسرد (Combobox)',
            path: 'guide/aria/combobox',
            contentPath: 'guide/aria/combobox',
          },
          {
            label: 'الشبكة (Grid)',
            path: 'guide/aria/grid',
            contentPath: 'guide/aria/grid',
          },
          {
            label: 'صندوق القائمة (Listbox)',
            path: 'guide/aria/listbox',
            contentPath: 'guide/aria/listbox',
          },
          {
            label: 'القائمة',
            path: 'guide/aria/menu',
            contentPath: 'guide/aria/menu',
          },
          {
            label: 'شريط القوائم',
            path: 'guide/aria/menubar',
            contentPath: 'guide/aria/menubar',
          },
          {
            label: 'الاختيار المتعدد (Multiselect)',
            path: 'guide/aria/multiselect',
            contentPath: 'guide/aria/multiselect',
          },
          {
            label: 'قائمة الاختيار',
            path: 'guide/aria/select',
            contentPath: 'guide/aria/select',
          },
          {
            label: 'علامات التبويب (Tabs)',
            path: 'guide/aria/tabs',
            contentPath: 'guide/aria/tabs',
          },
          {
            label: 'شريط الأدوات (Toolbar)',
            path: 'guide/aria/toolbar',
            contentPath: 'guide/aria/toolbar',
          },
          {
            label: 'الشجرة (Tree)',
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
            label: 'إضافة حزمة localize',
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
            label: 'إعداد المكوّن للترجمة',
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
            label: 'حركات الانتقال بين المسارات',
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
            label: 'الاختبار من طرف إلى طرف',
            path: 'tools/cli/end-to-end',
            contentPath: 'tools/cli/end-to-end',
          },
          {
            label: 'الترحيل إلى نظام البناء الجديد',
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
            label: 'توليد الشيفرة باستخدام مخططات التوليد',
            path: 'tools/cli/schematics',
            contentPath: 'tools/cli/schematics',
          },
          {
            label: 'تأليف مخططات التوليد',
            path: 'tools/cli/schematics-authoring',
            contentPath: 'tools/cli/schematics-authoring',
          },
          {
            label: 'مخططات التوليد للمكتبات',
            path: 'tools/cli/schematics-for-libraries',
            contentPath: 'tools/cli/schematics-for-libraries',
          },
          {
            label: 'فحص أنواع القوالب',
            path: 'tools/cli/template-typecheck',
            contentPath: 'tools/cli/template-typecheck',
          },
          {
            label: 'الترجمة المسبقة (AOT)',
            path: 'tools/cli/aot-compiler',
            contentPath: 'tools/cli/aot-compiler',
          },
          {
            label: 'أخطاء البيانات الوصفية في AOT',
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
            label: 'صيغة حزم Angular',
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
            label: 'المكوّنات',
            path: 'tools/devtools/component',
            contentPath: 'tools/devtools/component',
          },
          {
            label: 'المحلِّل (Profiler)',
            path: 'tools/devtools/profiler',
            contentPath: 'tools/devtools/profiler',
          },
          {
            label: 'الحاقنات',
            path: 'tools/devtools/injectors',
            contentPath: 'tools/devtools/injectors',
          },
          {
            label: 'الإشارات',
            path: 'tools/devtools/signals',
            contentPath: 'tools/devtools/signals',
          },
          {
            label: 'شجرة الموجِّه',
            path: 'tools/devtools/router',
            contentPath: 'tools/devtools/router',
          },
        ],
      },
      {
        label: 'خدمة اللغة',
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
            label: 'المسارات ذات التحميل الكسول',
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
            label: 'التحميل الكسول للخدمات',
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
            label: 'العرض من جهة الخادم',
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
            label: 'من دون Zone.js (Zoneless)',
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
            label: 'تخطي الأشجار الفرعية للمكوّنات',
            path: 'best-practices/skipping-subtrees',
            contentPath: 'best-practices/runtime-performance/skipping-subtrees',
            category: 'الأداء وقت التشغيل',
          },
          {
            label: 'تلوّث المنطقة (Zone)',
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
            label: 'الانتقالات والمشغِّلات',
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
            label: 'الترحيل إلى رسوم CSS الأصلية',
            path: 'guide/animations/migration',
            contentPath: 'guide/animations/migration',
          },
        ],
      },
      {
        label: 'استخدام RxJS مع Angular',
        children: [
          {
            label: 'التوافق مع الإشارات',
            path: 'ecosystem/rxjs-interop',
            contentPath: 'ecosystem/rxjs-interop/signals-interop',
          },
          {
            label: 'التوافق مع مُخرجات المكوّنات',
            path: 'ecosystem/rxjs-interop/output-interop',
            contentPath: 'ecosystem/rxjs-interop/output-interop',
          },
          {
            label: 'إلغاء الاشتراك باستخدام takeUntilDestroyed',
            path: 'ecosystem/rxjs-interop/take-until-destroyed',
            contentPath: 'ecosystem/rxjs-interop/take-until-destroyed',
          },
        ],
      },
      {
        label: 'عمّال الخدمة وتطبيقات PWA',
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
            label: 'سكربتات عامل الخدمة المخصصة',
            path: 'ecosystem/service-workers/custom-service-worker-scripts',
            contentPath: 'ecosystem/service-workers/custom-service-worker-scripts',
          },
          {
            label: 'ملف الإعداد',
            path: 'ecosystem/service-workers/config',
            contentPath: 'ecosystem/service-workers/config',
          },
          {
            label: 'التواصل مع عامل الخدمة',
            path: 'ecosystem/service-workers/communications',
            contentPath: 'ecosystem/service-workers/communications',
          },
          {
            label: 'الإشعارات الفورية',
            path: 'ecosystem/service-workers/push-notifications',
            contentPath: 'ecosystem/service-workers/push-notifications',
          },
          {
            label: 'عمليات التطوير (DevOps) لعامل الخدمة',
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
    label: 'شارك في المشروع',
    path: 'https://github.com/angular/angular/blob/main/CONTRIBUTING.md',
  },
  {
    label: 'مرجع الواجهة البرمجية',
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
    label: 'مرجع CLI',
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
        label: 'إعداد مساحة العمل',
        path: 'reference/configs/workspace-config',
        contentPath: 'reference/configs/workspace-config',
      },
      {
        label: 'خيارات مصرِّف Angular',
        path: 'reference/configs/angular-compiler-options',
        contentPath: 'reference/configs/angular-compiler-options',
      },
      {
        label: 'تبعيات npm',
        path: 'reference/configs/npm-packages',
        contentPath: 'reference/configs/npm-packages',
      },
    ],
  },
  {
    label: 'الترحيل',
    children: [
      {
        label: 'نظرة عامة',
        path: 'reference/migrations',
        contentPath: 'reference/migrations/overview',
      },
      {
        label: 'المستقل (Standalone)',
        path: 'reference/migrations/standalone',
        contentPath: 'reference/migrations/standalone',
      },
      {
        label: 'صيغة التحكم في التدفق',
        path: 'reference/migrations/control-flow',
        contentPath: 'reference/migrations/control-flow',
      },
      {
        label: 'الدالة inject()',
        path: 'reference/migrations/inject-function',
        contentPath: 'reference/migrations/inject-function',
      },
      {
        label: 'المسارات ذات التحميل الكسول',
        path: 'reference/migrations/route-lazy-loading',
        contentPath: 'reference/migrations/route-lazy-loading',
      },
      {
        label: 'مُدخلات الإشارات',
        path: 'reference/migrations/signal-inputs',
        contentPath: 'reference/migrations/signal-inputs',
      },
      {
        label: 'المُخرجات',
        path: 'reference/migrations/outputs',
        contentPath: 'reference/migrations/outputs',
      },
      {
        label: 'استعلامات الإشارات',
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
        label: 'من NgClass إلى ربط الأصناف',
        path: 'reference/migrations/ngclass-to-class',
        contentPath: 'reference/migrations/ngclass-to-class',
      },
      {
        label: 'من NgStyle إلى ربط الأنماط',
        path: 'reference/migrations/ngstyle-to-style',
        contentPath: 'reference/migrations/ngstyle-to-style',
      },
      {
        label: 'ترحيل RouterTestingModule',
        path: 'reference/migrations/router-testing-module-migration',
        contentPath: 'reference/migrations/router-testing-module-migration',
      },
      {
        label: 'من CommonModule إلى المستقل',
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
