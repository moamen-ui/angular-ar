# استراتيجيات تحميل الـ routes

فهم كيفية تحميل الـ routes والـ components ومتى يحدث ذلك في الـ routing في Angular أمر أساسي لبناء تطبيقات ويب سريعة الاستجابة. يقدم Angular استراتيجيتين رئيسيتين للتحكم في سلوك التحميل:

1. **التحميل بأسلوب eager**: الـ routes والـ components التي تُحمَّل فورًا
2. **التحميل بأسلوب lazy**: الـ routes والـ components التي لا تُحمَّل إلا عند الحاجة

ولكل منهما مزايا مميزة تناسب سيناريوهات مختلفة.

## الـ components المحمَّلة بأسلوب eager {#eagerly-loaded-components}

عندما تعرّف route باستخدام الخاصية [`component`](api/router/Route#component)، يُحمَّل الـ component المشار إليه بأسلوب eager ضمن الـ JavaScript bundle نفسه الذي يضم إعداد الـ routes.

```ts
import {Routes} from '@angular/router';
import {HomePage} from './components/home/home-page';
import {LoginPage} from './components/auth/login-page';

export const routes: Routes = [
  // HomePage and LoginPage are both directly referenced in this config,
  // so their code is eagerly included in the same JavaScript bundle as this file.
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'login',
    component: LoginPage,
  },
];
```

يعني تحميل الـ components الخاصة بالـ routes بأسلوب eager بهذه الطريقة أن على المتصفح تنزيل كل شيفرة JavaScript لهذه الـ components وتحليلها ضمن التحميل الأولي للصفحة، لكن الـ components تكون متاحة لـ Angular فورًا.

ومع أن تضمين مزيد من JavaScript في التحميل الأولي للصفحة يبطئ هذا التحميل، فإنه قد يؤدي إلى انتقالات أكثر سلاسة أثناء تنقل المستخدم داخل التطبيق.

## الـ components والـ routes المحمَّلة بأسلوب lazy {#lazily-loaded-components-and-routes}

يمكنك استخدام الخاصية [`loadComponent`](api/router/Route#loadComponent) لتحميل JavaScript الخاص بالـ component بأسلوب lazy في اللحظة التي يصبح فيها ذلك الـ route نشطًا. أما الخاصية [`loadChildren`](api/router/Route#loadChildren) فتحمّل الـ routes الأبناء (child) بأسلوب lazy أثناء مطابقة الـ routes.

```ts
import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login-page'),
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.component'),
    loadChildren: () => import('./admin/admin.routes'),
  },
];
```

تقبل الخاصيتان (property) [`loadComponent`](/api/router/Route#loadComponent) و[`loadChildren`](/api/router/Route#loadChildren) دالة (function) تحميل (loader) تُرجع `Promise` يُنجَز بـ component من Angular أو بمجموعة من الـ routes على الترتيب. وفي معظم الحالات، تستخدم هذه الدالة [الـ API القياسي للاستيراد الديناميكي في JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import). غير أنه يمكنك استخدام أي دالة تحميل غير متزامنة.

إذا كان الملف المحمَّل بأسلوب lazy يستخدم تصديرًا من نوع `default`، فيمكنك إرجاع الـ promise الناتج من `import()` مباشرةً دون استدعاء `.then` إضافي لاختيار الصنف (class) المصدَّر.

يمكن للـ lazy loading للـ routes أن يحسّن سرعة تحميل تطبيق Angular تحسينًا كبيرًا بإزالة أجزاء كبيرة من JavaScript من الـ bundle الأولي. وتُبنى هذه الأجزاء من شيفرتك في «قطع» (chunks) JavaScript منفصلة لا يطلبها الـ router إلا عندما يزور المستخدم الـ route المقابل.

## الـ lazy loading ضمن الـ injection context {#injection-context-lazy-loading}

ينفّذ الـ router كلًا من [`loadComponent`](/api/router/Route#loadComponent) و[`loadChildren`](/api/router/Route#loadChildren) ضمن **الـ injection context للـ route الحالي**، مما يتيح لك استدعاء [`inject`](/api/core/inject) داخل دوال (function) التحميل هذه للوصول إلى الـ providers المصرَّح عنها على ذلك الـ route، أو الموروثة من الـ routes الأب (parent) عبر الـ dependency injection الهرمي، أو المتاحة على مستوى التطبيق كله. ويتيح ذلك الـ lazy loading الذي يراعي السياق.

```ts
import {Routes} from '@angular/router';
import {inject} from '@angular/core';
import {FeatureFlags} from './feature-flags';

export const routes: Routes = [
  {
    path: 'dashboard',
    // Runs inside the route's injection context
    loadComponent: () => {
      const flags = inject(FeatureFlags);
      return flags.isPremium
        ? import('./dashboard/premium-dashboard')
        : import('./dashboard/basic-dashboard');
    },
  },
];
```

## هل أستخدم route بأسلوب eager أم lazy؟ {#should-i-use-an-eager-or-a-lazy-route}

هناك عوامل كثيرة يجب مراعاتها عند تقرير ما إذا كان الـ route سيُحمَّل بأسلوب eager أم lazy.

وبشكل عام، يوصى بالـ eager loading لصفحة الهبوط الرئيسية (أو الصفحات الرئيسية)، بينما تُحمَّل الصفحات الأخرى بأسلوب lazy.

NOTE: مع أن الـ routes التي تُحمَّل بأسلوب lazy تحقق ميزة أداء في البداية بتقليل كمية البيانات الأولية التي يطلبها المستخدم، فإنها تضيف طلبات (request) بيانات لاحقة قد تكون غير مرغوبة. ويصدق هذا خصوصًا عند التعامل مع lazy loading متداخل (nested) على عدة مستويات، إذ يمكن أن يؤثر كثيرًا في الأداء.

## الخطوات التالية {#next-steps}

تعلّم كيف [تعرض محتويات الـ routes باستخدام الـ outlets](/guide/routing/show-routes-with-outlets).
