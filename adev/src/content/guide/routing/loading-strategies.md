# استراتيجيات تحميل المسارات

فهم كيفية تحميل المسارات والمكوّنات ومتى يحدث ذلك في توجيه Angular أمر أساسي لبناء تطبيقات ويب سريعة الاستجابة. يقدم Angular استراتيجيتين رئيسيتين للتحكم في سلوك التحميل:

1. **التحميل المباشر (Eagerly loaded)**: المسارات والمكوّنات التي تُحمَّل فورًا
2. **التحميل الكسول (Lazily loaded)**: المسارات والمكوّنات التي لا تُحمَّل إلا عند الحاجة

ولكل منهما مزايا مميزة تناسب سيناريوهات مختلفة.

## المكوّنات المحمَّلة مباشرةً {#eagerly-loaded-components}

عندما تعرّف مسارًا باستخدام الخاصية [`component`](api/router/Route#component)، يُحمَّل المكوّن المشار إليه مباشرةً ضمن حزمة JavaScript نفسها التي تضم إعداد المسارات.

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

يعني تحميل مكوّنات المسارات مباشرةً بهذه الطريقة أن على المتصفح تنزيل كل شيفرة JavaScript لهذه المكوّنات وتحليلها ضمن التحميل الأولي للصفحة، لكن المكوّنات تكون متاحة لـ Angular فورًا.

ومع أن تضمين مزيد من JavaScript في التحميل الأولي للصفحة يبطئ هذا التحميل، فإنه قد يؤدي إلى انتقالات أكثر سلاسة أثناء تنقل المستخدم داخل التطبيق.

## المكوّنات والمسارات المحمَّلة تحميلًا كسولًا {#lazily-loaded-components-and-routes}

يمكنك استخدام الخاصية [`loadComponent`](api/router/Route#loadComponent) لتحميل JavaScript الخاص بمكوّن تحميلًا كسولًا في اللحظة التي يصبح فيها ذلك المسار نشطًا. أما الخاصية [`loadChildren`](api/router/Route#loadChildren) فتحمّل المسارات الفرعية تحميلًا كسولًا أثناء مطابقة المسارات.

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

تقبل الخاصيتان [`loadComponent`](/api/router/Route#loadComponent) و[`loadChildren`](/api/router/Route#loadChildren) دالة تحميل (loader) تُرجع `Promise` يُنجَز بمكوّن Angular أو بمجموعة من المسارات على الترتيب. وفي معظم الحالات، تستخدم هذه الدالة [واجهة الاستيراد الديناميكي في JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) القياسية. غير أنه يمكنك استخدام أي دالة تحميل غير متزامنة.

إذا كان الملف المحمَّل تحميلًا كسولًا يستخدم تصديرًا من نوع `default`، فيمكنك إرجاع الوعد الناتج من `import()` مباشرةً دون استدعاء `.then` إضافي لاختيار الصنف المصدَّر.

يمكن للتحميل الكسول للمسارات أن يحسّن سرعة تحميل تطبيق Angular الخاص بك تحسينًا كبيرًا بإزالة أجزاء كبيرة من JavaScript من الحزمة الأولية. وتُبنى هذه الأجزاء من شيفرتك في «قطع» (chunks) JavaScript منفصلة لا يطلبها الموجِّه إلا عندما يزور المستخدم المسار المقابل.

## التحميل الكسول ضمن سياق الحقن {#injection-context-lazy-loading}

ينفّذ الموجِّه (Router) كلًا من [`loadComponent`](/api/router/Route#loadComponent) و[`loadChildren`](/api/router/Route#loadChildren) ضمن **سياق الحقن (injection context) للمسار الحالي**، مما يتيح لك استدعاء [`inject`](/api/core/inject) داخل دوال التحميل هذه للوصول إلى المزوّدات المعلنة على ذلك المسار، أو الموروثة من المسارات الأب عبر حقن التبعيات الهرمي، أو المتاحة على مستوى التطبيق كله. ويتيح ذلك تحميلًا كسولًا يراعي السياق.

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

## هل أستخدم مسارًا بتحميل مباشر أم كسول؟ {#should-i-use-an-eager-or-a-lazy-route}

هناك عوامل كثيرة يجب مراعاتها عند تقرير ما إذا كان المسار سيُحمَّل مباشرةً أم تحميلًا كسولًا.

وبشكل عام، يوصى بالتحميل المباشر لصفحة الهبوط الرئيسية (أو الصفحات الرئيسية)، بينما تُحمَّل الصفحات الأخرى تحميلًا كسولًا.

NOTE: مع أن المسارات ذات التحميل الكسول تحقق ميزة أداء في البداية بتقليل كمية البيانات الأولية التي يطلبها المستخدم، فإنها تضيف طلبات بيانات لاحقة قد تكون غير مرغوبة. ويصدق هذا خصوصًا عند التعامل مع تحميل كسول متداخل على عدة مستويات، إذ يمكن أن يؤثر كثيرًا في الأداء.

## الخطوات التالية {#next-steps}

تعلّم كيف [تعرض محتويات مساراتك باستخدام المنافذ](/guide/routing/show-routes-with-outlets).
