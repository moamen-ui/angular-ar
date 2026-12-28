# العرض من جهة الخادم والعرض الهجين

يقدّم Angular جميع التطبيقات افتراضيًا على أنها تطبيقات تُعرض من جهة العميل (CSR). ومع أن هذا النهج يقدّم حمولة أولية خفيفة، فإنه ينطوي على مقايضات، منها بطء أوقات التحميل، وتدني مقاييس الأداء، وارتفاع الطلب على الموارد، لأن جهاز المستخدم هو الذي يُجري معظم العمليات الحسابية. ولهذا تحقق تطبيقات كثيرة تحسينات كبيرة في الأداء بدمج العرض من جهة الخادم (server-side rendering أو SSR) ضمن استراتيجية عرض هجينة.

## ما العرض الهجين؟ {#what-is-hybrid-rendering}

يتيح العرض الهجين (hybrid rendering) للمطورين الاستفادة من مزايا العرض من جهة الخادم (SSR)، والعرض المسبق (pre-rendering، ويُعرف أيضًا بـ «توليد المواقع الثابتة» أو SSG)، والعرض من جهة العميل (CSR)، لتحسين تطبيق Angular الخاص بك. ويمنحك تحكمًا دقيقًا في كيفية عرض الأجزاء المختلفة من تطبيقك لتمنح مستخدميك أفضل تجربة ممكنة.

## إعداد العرض الهجين {#setting-up-hybrid-rendering}

يمكنك إنشاء مشروع **جديد** يعتمد العرض الهجين باستخدام خيار العرض من جهة الخادم (أي `--ssr`) مع أمر `ng new` في Angular CLI:

```shell
ng new --ssr
```

ويمكنك أيضًا تفعيل العرض الهجين بإضافة العرض من جهة الخادم إلى مشروع موجود باستخدام أمر `ng add`:

```shell
ng add @angular/ssr
```

NOTE: يعرض Angular افتراضيًا تطبيقك بأكمله مسبقًا ويولّد ملف خادم. لتعطيل ذلك وإنشاء تطبيق ثابت بالكامل، اضبط `outputMode` على `static`. ولتفعيل SSR، حدّث مسارات (routes) الخادم لتستخدم `RenderMode.Server`. لمزيد من التفاصيل، راجع [`Server routing`](#server-routing) و[`Generate a fully static application`](#generate-a-fully-static-application).

## التوجيه على الخادم {#server-routing}

### إعداد مسارات الخادم {#configuring-server-routes}

يمكنك إنشاء إعداد لمسارات الخادم بالتصريح عن مصفوفة من كائنات [`ServerRoute`](api/ssr/ServerRoute 'API reference'). ويوجد هذا الإعداد عادةً في ملف اسمه `app.routes.server.ts`.

```typescript {header: "app.routes.server.ts"}
import {RenderMode, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '', // This renders the "/" route on the client (CSR)
    renderMode: RenderMode.Client,
  },
  {
    path: 'about', // This page is static, so we prerender it (SSG)
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'profile', // This page requires user-specific data, so we use SSR
    renderMode: RenderMode.Server,
  },
  {
    path: '**', // All other routes will be rendered on the server (SSR)
    renderMode: RenderMode.Server,
  },
];
```

يمكنك إضافة هذا الإعداد إلى تطبيقك عبر [`provideServerRendering`](api/ssr/provideServerRendering 'API reference') باستخدام الدالة [`withRoutes`](api/ssr/withRoutes 'API reference'):

```typescript {header: "app.config.server.ts"}
import {provideServerRendering, withRoutes} from '@angular/ssr';
import {ApplicationConfig} from '@angular/core';
import {serverRoutes} from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    // ... other providers ...
  ],
};
```

عند استخدام [نمط App shell](ecosystem/service-workers/app-shell)، يجب أن تحدد المكوّن (component) الذي سيُستخدم بوصفه هيكل التطبيق (app shell) للمسارات المعروضة من جهة العميل. ولفعل ذلك، استخدم ميزة [`withAppShell`](api/ssr/withAppShell 'API reference'):

```typescript
import {provideServerRendering, withRoutes, withAppShell} from '@angular/ssr';
import {ApplicationConfig} from '@angular/core';
import {AppShell} from './app-shell';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes), withAppShell(AppShell)),
    // ... other providers ...
  ],
};
```

### أوضاع العرض {#rendering-modes}

يتيح لك إعداد التوجيه على الخادم تحديد كيفية عرض كل مسار في تطبيقك بضبط [`RenderMode`](api/ssr/RenderMode 'API reference'):

| وضع العرض           | الوصف                                                                                   |
| ------------------- | --------------------------------------------------------------------------------------- |
| **Server (SSR)**    | يعرض التطبيق على الخادم مع كل طلب، ويرسل إلى المتصفح صفحة HTML مكتملة المحتوى.         |
| **Client (CSR)**    | يعرض التطبيق في المتصفح. وهذا هو السلوك الافتراضي في Angular.                           |
| **Prerender (SSG)** | يعرض التطبيق مسبقًا في وقت البناء (build)، ويولّد ملفات HTML ثابتة لكل مسار.            |

#### اختيار وضع العرض {#choosing-a-rendering-mode}

لكل وضع عرض مزاياه وعيوبه. ويمكنك اختيار أوضاع العرض بحسب الاحتياجات الخاصة بتطبيقك.

##### العرض من جهة العميل (CSR) {#client-side-rendering-csr}

يتميز العرض من جهة العميل بأبسط نموذج تطوير، إذ يمكنك كتابة شيفرة (code) تفترض أنها تعمل دائمًا في متصفح ويب. ويتيح لك ذلك استخدام مجموعة واسعة من مكتبات جهة العميل التي تفترض هي الأخرى أنها تعمل في متصفح.

وأداء العرض من جهة العميل أسوأ عمومًا من أوضاع العرض الأخرى، إذ يجب تنزيل شيفرة JavaScript الخاصة بصفحتك وتحليلها وتنفيذها قبل أن يرى المستخدم أي محتوى معروض. وإذا كانت صفحتك تجلب مزيدًا من البيانات من الخادم أثناء عرضها، فعلى المستخدمين أيضًا انتظار تلك الطلبات الإضافية قبل أن يتمكنوا من رؤية المحتوى كاملًا.

وإذا كانت صفحتك تُفهرس بواسطة زواحف محركات البحث، فقد يؤثر العرض من جهة العميل سلبًا في تحسين محركات البحث (SEO)، لأن لزواحف البحث حدودًا لمقدار JavaScript الذي تنفّذه عند فهرسة صفحة.

وعند العرض من جهة العميل، لا يحتاج الخادم إلى أي عمل لعرض الصفحة سوى تقديم أصول JavaScript الثابتة. ويمكنك أخذ هذا العامل في الحسبان إذا كانت تكلفة الخادم تهمك.

ويمكن للتطبيقات التي تدعم تجارب قابلة للتثبيت وتعمل دون اتصال باستخدام [عاملي الخدمة (service workers)](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) أن تعتمد على العرض من جهة العميل دون حاجة إلى التواصل مع خادم.

##### العرض من جهة الخادم (SSR) {#server-side-rendering-ssr}

يوفّر العرض من جهة الخادم تحميلًا أسرع للصفحات من العرض من جهة العميل. فبدلًا من انتظار تنزيل JavaScript وتشغيلها، يعرض الخادم مستند HTML مباشرة عند استقباله طلبًا من المتصفح. ولا يشعر المستخدم إلا بالتأخير اللازم للخادم كي يجلب البيانات ويعرض الصفحة المطلوبة. ويلغي هذا الوضع أيضًا الحاجة إلى طلبات شبكة إضافية من المتصفح، لأن شيفرتك تستطيع جلب البيانات أثناء العرض على الخادم.

ويتمتع العرض من جهة الخادم عمومًا بتحسين ممتاز لمحركات البحث (SEO)، لأن زواحف البحث تستقبل مستند HTML معروضًا بالكامل.

ويتطلب العرض من جهة الخادم أن تكتب شيفرة لا تعتمد اعتمادًا صارمًا على واجهات برمجة المتصفح، ويقيّد اختيارك لمكتبات JavaScript التي تفترض أنها تعمل في متصفح.

وعند العرض من جهة الخادم، يشغّل خادمك Angular لإنتاج استجابة HTML لكل طلب، وقد يزيد ذلك من تكاليف استضافة الخادم.

##### العرض المسبق في وقت البناء {#build-time-prerendering}

يوفّر العرض المسبق تحميلًا أسرع للصفحات من العرض من جهة العميل ومن العرض من جهة الخادم معًا. ولأن العرض المسبق ينشئ مستندات HTML في _وقت البناء_، يستطيع الخادم الرد على الطلبات مباشرةً بمستند HTML الثابت دون أي عمل إضافي.

ويتطلب العرض المسبق أن تكون كل المعلومات اللازمة لعرض الصفحة متاحة في _وقت البناء_. ويعني ذلك أن الصفحات المعروضة مسبقًا لا يمكن أن تتضمن أي بيانات تخص المستخدم المحدد الذي يحمّل الصفحة. ولذلك يفيد العرض المسبق أساسًا في الصفحات المتطابقة لدى جميع مستخدمي تطبيقك.

ولأن العرض المسبق يحدث في وقت البناء، فقد يضيف وقتًا ملحوظًا إلى بناء نسخ الإنتاج. وقد يؤثر استخدام [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') لإنتاج عدد كبير من مستندات HTML في الحجم الكلي لملفات عمليات النشر، مما يؤدي إلى بطء النشر.

ويتمتع العرض المسبق عمومًا بتحسين ممتاز لمحركات البحث (SEO)، لأن زواحف البحث تستقبل مستند HTML معروضًا بالكامل.

ويتطلب العرض المسبق أن تكتب شيفرة لا تعتمد اعتمادًا صارمًا على واجهات برمجة المتصفح، ويقيّد اختيارك لمكتبات JavaScript التي تفترض أنها تعمل في متصفح.

ولا يكلف العرض المسبق إلا عبئًا ضئيلًا جدًا على الخادم لكل طلب، لأن خادمك يرد بمستندات HTML ثابتة. كما يسهل تخزين الملفات الثابتة مؤقتًا في شبكات توصيل المحتوى (CDNs) والمتصفحات وطبقات التخزين المؤقت الوسيطة، فتصبح عمليات تحميل الصفحات اللاحقة أسرع. ويمكن أيضًا نشر المواقع الثابتة بالكامل عبر CDN أو خادم ملفات ثابتة فقط، فلا تعود بحاجة إلى صيانة بيئة تشغيل خادم مخصصة لتطبيقك. ويعزز هذا قابلية التوسع بنقل العمل بعيدًا عن خادم ويب التطبيق، مما يجعله مفيدًا بشكل خاص للتطبيقات ذات الزيارات الكثيفة.

NOTE: عند استخدام عامل خدمة Angular، يُعرض الطلب الأول على الخادم، أما جميع الطلبات اللاحقة فيتولاها عامل الخدمة وتُعرض من جهة العميل.

### ضبط الترويسات ورموز الحالة {#setting-headers-and-status-codes}

يمكنك ضبط ترويسات (headers) ورموز حالة مخصصة لمسارات خادم منفردة باستخدام خاصيتي `headers` و`status` في إعداد `ServerRoute`.

```typescript {header: "app.routes.server.ts"}
import {RenderMode, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'profile',
    renderMode: RenderMode.Server,
    headers: {
      'X-My-Custom-Header': 'some-value',
    },
    status: 201,
  },
  // ... other routes
];
```

### عمليات إعادة التوجيه {#redirects}

يتعامل Angular مع عمليات إعادة التوجيه المحددة بالخاصية [`redirectTo`](api/router/Route#redirectTo 'API reference') في إعدادات المسارات بطريقة مختلفة على جهة الخادم.

**العرض من جهة الخادم (SSR)**
تُنفَّذ عمليات إعادة التوجيه باستخدام إعادة التوجيه القياسية في HTTP (مثل 301 و302) ضمن عملية العرض من جهة الخادم.

**العرض المسبق (SSG)**
تُطبَّق عمليات إعادة التوجيه على أنها «إعادة توجيه ناعمة» باستخدام وسوم [`<meta http-equiv="refresh">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#refresh) في HTML المعروض مسبقًا.

### تخصيص العرض المسبق في وقت البناء (SSG) {#customizing-build-time-prerendering-ssg}

عند استخدام [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، يمكنك تحديد عدة خيارات إعداد لتخصيص عملية العرض المسبق والتقديم.

#### المسارات ذات المعاملات {#parameterized-routes}

لكل مسار يستخدم [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، يمكنك تحديد دالة [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference'). وتتيح لك هذه الدالة التحكم في المعاملات المحددة التي تنتج مستندات منفصلة معروضة مسبقًا.

تُرجع الدالة [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') كائن `Promise` يُنجَز بمصفوفة من الكائنات. وكل كائن هو خريطة مفتاح وقيمة تربط اسم معامل المسار بقيمته. فمثلًا، إذا عرّفت مسارًا مثل `post/:id`، يمكن أن تُرجع `getPrerenderParams ` المصفوفة `[{id: '123'}, {id: '456'}]`، وبذلك تُعرض مستندات منفصلة لكل من `post/123` و`post/456`.

يمكن لجسم [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') أن يستخدم دالة [`inject`](api/core/inject 'API reference') في Angular لحقن التبعيات (dependencies) وتنفيذ أي عمل لتحديد المسارات التي ستُعرض مسبقًا. ويشمل ذلك عادةً إرسال طلبات لجلب البيانات اللازمة لبناء مصفوفة قيم المعاملات.

يمكنك أيضًا استخدام هذه الدالة مع المسارات الشاملة (catch-all)، مثل `/**`، وفيها يكون اسم المعامل `"**"` وتكون القيمة المُرجعة هي أجزاء المسار، مثل `foo/bar`. ويمكن دمجها مع معاملات أخرى (مثل `/post/:id/**`) للتعامل مع إعدادات مسارات أكثر تعقيدًا.

```ts {header: "app.routes.server.ts"}
import {RenderMode, ServerRoute} from '@angular/ssr';
import {inject} from '@angular/core';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'post/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const dataService = inject(PostService);
      const ids = await dataService.getIds(); // Assuming this returns ['1', '2', '3']

      return ids.map((id) => ({id})); // Generates paths like: /post/1, /post/2, /post/3
    },
  },
  {
    path: 'post/:id/**',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return [
        {id: '1', '**': 'foo/3'},
        {id: '2', '**': 'bar/4'},
      ]; // Generates paths like: /post/1/foo/3, /post/2/bar/4
    },
  },
];
```

ولأن [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') تنطبق حصرًا على [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، فإن هذه الدالة تعمل دائمًا في _وقت البناء_. ويجب ألا تعتمد `getPrerenderParams` في الحصول على البيانات على أي واجهات برمجية خاصة بالمتصفح أو بالخادم.

IMPORTANT: عند استخدام [`inject`](api/core/inject 'API reference') داخل `getPrerenderParams`، تذكّر أن `inject` يجب أن تُستخدم بشكل متزامن. فلا يمكن استدعاؤها داخل دوال رد نداء (callbacks) غير متزامنة أو بعد أي عبارة `await`. لمزيد من المعلومات، راجع `runInInjectionContext`.

#### استراتيجيات البديل الاحتياطي {#fallback-strategies}

عند استخدام وضع [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، يمكنك تحديد استراتيجية بديلة (fallback) للتعامل مع طلبات المسارات التي لم تُعرض مسبقًا.

استراتيجيات البديل المتاحة هي:

- **Server:** يرجع إلى العرض من جهة الخادم. وهذا هو السلوك **الافتراضي** إذا لم تُحدد خاصية `fallback`.
- **Client:** يرجع إلى العرض من جهة العميل.
- **None:** لا يوجد بديل. لن يتعامل Angular مع طلبات المسارات التي لم تُعرض مسبقًا.

```ts {header: "app.routes.server.ts"}
import {RenderMode, PrerenderFallback, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'post/:id',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Client, // Fallback to CSR if not prerendered
    async getPrerenderParams() {
      // This function returns an array of objects representing prerendered posts at the paths:
      // `/post/1`, `/post/2`, and `/post/3`.
      // The path `/post/4` will utilize the fallback behavior if it's requested.
      return [{id: '1'}, {id: '2'}, {id: '3'}];
    },
  },
];
```

## كتابة مكوّنات متوافقة مع الخادم {#authoring-server-compatible-components}

قد لا تتوفر على الخادم بعض الواجهات البرمجية والإمكانات الشائعة في المتصفح. فلا تستطيع التطبيقات استخدام الكائنات العامة الخاصة بالمتصفح مثل `window` أو `document` أو `navigator` أو `location`، ولا بعض خصائص `HTMLElement`.

وعمومًا، ينبغي ألا تُنفَّذ الشيفرة المعتمدة على رموز خاصة بالمتصفح إلا في المتصفح، لا على الخادم. ويمكن فرض ذلك عبر خطّافي دورة الحياة `afterEveryRender` و`afterNextRender`. فهما لا يُنفَّذان إلا في المتصفح، ويُتخطَّيان على الخادم.

```angular-ts
import {Component, ElementRef, viewChild, afterNextRender} from '@angular/core';

@Component({
  selector: 'my-cmp',
  template: `<span #content>{{ ... }}</span>`,
})
export class MyComponent {
  contentRef = viewChild.required<ElementRef>('content');

  constructor() {
    afterNextRender(() => {
      // Safe to check `scrollHeight` because this will only run in the browser, not the server.
      console.log('content height: ' + this.contentRef().nativeElement.scrollHeight);
    });
  }
}
```

NOTE: فضّل [المزوّدات (providers) الخاصة بكل منصة](guide/ssr#providing-platform-specific-implementations) على عمليات التحقق في وقت التشغيل باستخدام `isPlatformBrowser` أو `isPlatformServer`.

IMPORTANT: تجنّب استخدام `isPlatformBrowser` في القوالب (templates) مع `@if` أو غيرها من الشروط لعرض محتوى مختلف على الخادم والعميل. فهذا يسبب عدم تطابق في الترطيب (hydration) وإزاحات في التخطيط، مما يؤثر سلبًا في تجربة المستخدم وفي [Core Web Vitals](https://web.dev/learn-core-web-vitals/). استخدم بدلًا من ذلك `afterNextRender` للتهيئة الخاصة بالمتصفح، وأبقِ المحتوى المعروض متسقًا عبر المنصات.

## ضبط المزوّدات على الخادم {#setting-providers-on-the-server}

على جهة الخادم، تُضبط قيم المزوّدات في المستوى الأعلى مرة واحدة عند تحليل شيفرة التطبيق وتقييمها أول مرة.
ويعني ذلك أن المزوّدات المضبوطة باستخدام `useValue` ستحتفظ بقيمتها عبر طلبات متعددة، إلى أن يُعاد تشغيل تطبيق الخادم.

إذا أردت توليد قيمة جديدة لكل طلب، فاستخدم مزوّد مصنع (factory provider) مع `useFactory`. ستعمل دالة المصنع مع كل طلب وارد، مما يضمن إنشاء قيمة جديدة وإسنادها إلى الرمز (token) في كل مرة.

## توفير تنفيذات خاصة بكل منصة {#providing-platform-specific-implementations}

عندما يحتاج تطبيقك إلى سلوك مختلف في المتصفح وعلى الخادم، وفّر تنفيذًا منفصلًا للخدمة (service) لكل منصة. ويجمع هذا النهج منطق المنصة في خدمات مخصصة.

```ts
export abstract class AnalyticsService {
  abstract trackEvent(name: string): void;
}
```

أنشئ تنفيذ المتصفح:

```ts
@Injectable()
export class BrowserAnalyticsService implements AnalyticsService {
  trackEvent(name: string): void {
    // Sends the event to the browser-based third-party analytics provider
  }
}
```

أنشئ تنفيذ الخادم:

```ts
@Injectable()
export class ServerAnalyticsService implements AnalyticsService {
  trackEvent(name: string): void {
    // Records the event on the server
  }
}
```

سجّل تنفيذ المتصفح في الإعداد الرئيسي لتطبيقك:

```ts {header: "app.config.ts"}
export const appConfig: ApplicationConfig = {
  providers: [{provide: AnalyticsService, useClass: BrowserAnalyticsService}],
};
```

تجاوزه بتنفيذ الخادم في إعداد الخادم:

```ts {header: "app.config.server.ts"}
const serverConfig: ApplicationConfig = {
  providers: [{provide: AnalyticsService, useClass: ServerAnalyticsService}],
};
```

احقن الخدمة واستخدمها في مكوّناتك:

```ts
@Component(/* ... */)
export class Checkout {
  private analytics = inject(AnalyticsService);

  onAction() {
    this.analytics.trackEvent('action');
  }
}
```

## الوصول إلى Document عبر حقن التبعيات {#accessing-document-via-di}

عند العمل مع العرض من جهة الخادم، ينبغي أن تتجنب الإشارة المباشرة إلى الكائنات العامة الخاصة بالمتصفح مثل `document`. استخدم بدلًا من ذلك الرمز [`DOCUMENT`](api/core/DOCUMENT) للوصول إلى كائن المستند بطريقة لا ترتبط بمنصة معينة.

```ts
import {inject, DOCUMENT, Service} from '@angular/core';

@Service()
export class CanonicalLinkService {
  private readonly document = inject(DOCUMENT);

  // During server rendering, inject a <link rel="canonical"> tag
  // so the generated HTML includes the correct canonical URL
  setCanonical(href: string): void {
    const link = this.document.createElement('link');
    link.rel = 'canonical';
    link.href = href;
    this.document.head.appendChild(link);
  }
}
```

HELPFUL: لإدارة وسوم meta، يوفّر Angular الخدمة `Meta`.

## الوصول إلى الطلب والاستجابة عبر حقن التبعيات {#accessing-request-and-response-via-di}

توفّر الحزمة `@angular/core` عدة رموز للتفاعل مع بيئة العرض من جهة الخادم. وتمنحك هذه الرموز إمكانية الوصول إلى معلومات وكائنات مهمة داخل تطبيق Angular الخاص بك أثناء SSR.

- **[`REQUEST`](api/core/REQUEST 'API reference'):** يتيح الوصول إلى كائن الطلب الحالي، وهو من نوع [`Request`](https://developer.mozilla.org/en-US/docs/Web/API/Request) من Web API. ويتيح لك ذلك الوصول إلى الترويسات وملفات تعريف الارتباط (cookies) ومعلومات الطلب الأخرى.
- **[`RESPONSE_INIT`](api/core/RESPONSE_INIT 'API reference'):** يتيح الوصول إلى خيارات إعداد الاستجابة، وهي من نوع [`ResponseInit`](https://developer.mozilla.org/en-US/docs/Web/API/Response/Response#parameters) من Web API. ويتيح لك ذلك ضبط ترويسات الاستجابة ورمز حالتها ديناميكيًا. استخدم هذا الرمز لضبط الترويسات أو رموز الحالة التي يلزم تحديدها في وقت التشغيل.
- **[`REQUEST_CONTEXT`](api/core/REQUEST_CONTEXT 'API reference'):** يتيح الوصول إلى سياق إضافي مرتبط بالطلب الحالي. ويمكن تمرير هذا السياق بوصفه المعامل الثاني للدالة [`handle`](api/ssr/AngularAppEngine#handle 'API reference'). ويُستخدم هذا عادةً لتوفير معلومات إضافية مرتبطة بالطلب ليست جزءًا من Web API القياسية.

```angular-ts
import {inject, REQUEST, Component} from '@angular/core';

@Component({
  selector: 'app-my-component',
  template: `<h1>My Component</h1>`,
})
export class MyComponent {
  constructor() {
    const request = inject(REQUEST);
    console.log(request?.url);
  }
}
```

<!-- UL is used below as otherwise the list will not be include as part of the note. -->
<!-- prettier-ignore-start -->

IMPORTANT: ستكون قيمة الرموز المذكورة أعلاه `null` في الحالات التالية:<ul class="docs-list">
  <li>أثناء عمليات البناء.</li>
  <li>عندما يُعرض التطبيق في المتصفح (CSR).</li>
  <li>عند توليد المواقع الثابتة (SSG).</li>
  <li>أثناء استخراج المسارات في بيئة التطوير (وقت الطلب).</li>
</ul>

<!-- prettier-ignore-end -->

## توليد تطبيق ثابت بالكامل {#generate-a-fully-static-application}

يعرض Angular افتراضيًا تطبيقك بأكمله مسبقًا ويولّد ملف خادم للتعامل مع الطلبات. ويتيح ذلك لتطبيقك تقديم محتوى معروض مسبقًا للمستخدمين. ولكن إذا كنت تفضّل موقعًا ثابتًا بالكامل من دون خادم، فيمكنك إلغاء هذا السلوك بضبط `outputMode` على `static` في ملف الإعداد `angular.json`.

عند ضبط `outputMode` على `static`، يولّد Angular ملفات HTML معروضة مسبقًا لكل مسار في وقت البناء، لكنه لا يولّد ملف خادم ولا يتطلب خادم Node.js لتقديم التطبيق. ويفيد هذا في النشر لدى مزودي الاستضافة الثابتة حيث لا تحتاج إلى خادم خلفي.

لإعداد ذلك، حدّث ملف `angular.json` على النحو التالي:

```json
{
  "projects": {
    "my-app": {
      "architect": {
        "build": {
          "options": {
            "outputMode": "static"
          }
        }
      }
    }
  }
}
```

### صيغة ملفات الإخراج المعروضة مسبقًا {#prerendered-file-output-format}

تتحكم الخاصية `format` التابعة للخيار `prerender` في بنية الملفات التي يكتبها Angular لكل مسار معروض مسبقًا. فبالنسبة إلى المسار `about`:

| `format`                | الملف المعروض مسبقًا |
| ----------------------- | -------------------- |
| `directory` (الافتراضي) | `about/index.html`   |
| `file`                  | `about.html`         |

بحسب مزود الاستضافة الثابتة لديك، يمكنك ضبط `format` على `"file"` إذا كان مضيفك يتطلب ملفات `<route>.html` لتقديم المسارات دون إعادة التوجيه إلى عنوان ينتهي بشرطة مائلة.

```json
{
  "projects": {
    "my-app": {
      "architect": {
        "build": {
          "options": {
            "outputMode": "static",
            "prerender": {
              "format": "file"
            }
          }
        }
      }
    }
  }
}
```

NOTE: لا يُؤخذ خيار `format` في الحسبان إلا عندما لا ينتج البناء خادمًا.

## تخزين البيانات مؤقتًا عند استخدام HttpClient {#caching-data-when-using-httpclient}

يخزّن `HttpClient` طلبات الشبكة الصادرة مؤقتًا عند تشغيله على الخادم. وتُسلسَل هذه المعلومات وتُنقل إلى المتصفح ضمن HTML الأولي المرسل من الخادم. وفي المتصفح، يتحقق `HttpClient` مما إذا كانت لديه بيانات في الذاكرة المؤقتة، فإن وجدها أعاد استخدامها بدلًا من إرسال طلب HTTP جديد أثناء العرض الأولي للتطبيق. ويتوقف `HttpClient` عن استخدام الذاكرة المؤقتة بمجرد أن يصبح التطبيق [مستقرًا](api/core/ApplicationRef#isStable) أثناء تشغيله في المتصفح.

### ضبط حد حجم جسم الاستجابة {#configuring-the-response-body-size-limit}

عندما يستخدم `HttpClient` الواجهة الخلفية الافتراضية المعتمدة على fetch أثناء العرض من جهة الخادم، يقيّد Angular كل جسم استجابة بحد 1 MB. ويمنع هذا الحد الخادم من تخزين استجابات كبيرة غير متوقعة في الذاكرة أثناء العرض. وإذا تجاوزت استجابة الحد المضبوط، يفشل الطلب مع الخطأ [NG02825](errors/NG02825).

إذا كان تطبيقك يحتاج إلى جلب استجابات أكبر أثناء العرض على الخادم، فاضبط `maxResponseBodySize` في خيارات `provideServerRendering`:

```ts
import {provideServerRendering, withRoutes} from '@angular/ssr';
import {ApplicationConfig} from '@angular/core';
import {serverRoutes} from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(
      {
        maxResponseBodySize: 5 * 1024 * 1024, // 5MB
      },
      withRoutes(serverRoutes),
    ),
  ],
};
```

يُضبط `maxResponseBodySize` بوحدة البايت، ويسري بشكل عام على طلبات `HttpClient` من جهة الخادم التي تستخدم الواجهة الخلفية المعتمدة على fetch.

IMPORTANT: أبقِ هذا الحد صغيرًا بالقدر الذي يسمح به تطبيقك. فزيادته تتيح لطلبات جهة الخادم تخزين أجسام استجابة أكبر في الذاكرة، مما قد يزيد استهلاك الذاكرة وخطر هجمات حجب الخدمة (denial-of-service). ويُفضَّل نقل التنزيلات الكبيرة خارج العرض على الخادم.

CRITICAL: أثناء SSR، يقرأ تنفيذ Fetch جسم الاستجابة كاملًا للتحقق من `integrity` قبل إرجاع الاستجابة، كما يقتضي [معيار Fetch](https://fetch.spec.whatwg.org/#concept-main-fetch). ولا يفرض Angular الحد [`maxResponseBodySize`](/guide/ssr#configuring-the-response-body-size-limit) إلا بعد أن يُرجع Fetch استجابة، لذا لا يقيّد هذا الحد البيانات المخزنة في الذاكرة أثناء التحقق من السلامة.

### ضبط خيارات التخزين المؤقت {#configuring-the-caching-options}

يمكنك تخصيص كيفية تخزين Angular لاستجابات HTTP مؤقتًا أثناء العرض من جهة الخادم (SSR) وإعادة استخدامها أثناء الترطيب بضبط `HttpTransferCacheOptions`.  
ويُوفَّر هذا الإعداد بشكل عام باستخدام `withHttpTransferCacheOptions` داخل `provideClientHydration()`.

يخزّن `HttpClient` افتراضيًا جميع طلبات `HEAD` و`QUERY` و`GET` التي لا تحتوي على ترويسات `Authorization` أو `Proxy-Authorization` أو `Cookie`، ولا تُرسل مع `withCredentials` أو مع أوضاع `credentials` في Fetch API التي يمكنها إرسال بيانات الاعتماد. ويتخطى Angular أيضًا ذاكرة النقل المؤقتة (transfer cache) عندما يتضمن الطلب أو الاستجابة توجيهات `Cache-Control` تمنع التخزين المؤقت (`no-store` أو `no-cache` أو `private`)، أو عندما يُضبط خيار `cache` في Fetch API على `no-store` أو `no-cache`. وتُتخطى كذلك الاستجابات التي تحمل ترويسة `Set-Cookie`. ويمكنك تجاوز إعدادات تصفية الطلبات باستخدام `withHttpTransferCacheOptions` في إعداد الترطيب.

```ts
import {
  bootstrapApplication,
  provideClientHydration,
  withHttpTransferCacheOptions,
} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [
    provideClientHydration(
      withHttpTransferCacheOptions({
        includeHeaders: ['ETag', 'Cache-Control'],
        filter: (req) => !req.url.includes('/api/profile'),
        includePostRequests: true,
        includeRequestsWithAuthHeaders: false,
      }),
    ),
  ],
});
```

### `includeHeaders`

يحدد ترويسات استجابة الخادم التي يجب تضمينها في العناصر المخزنة مؤقتًا.  
لا تُضمَّن أي ترويسات افتراضيًا.

```ts
withHttpTransferCacheOptions({
  includeHeaders: ['ETag', 'Cache-Control'],
});
```

IMPORTANT: تجنّب تضمين الترويسات الحساسة مثل رموز المصادقة. فقد تسرّب هذه بيانات خاصة بمستخدم معين بين الطلبات.

تضمين `Cache-Control` في `includeHeaders` لا يفعل سوى إتاحة تلك الترويسة في الاستجابة المرطَّبة. فـ Angular يقيّم أصلًا ترويسات `Cache-Control` تلقائيًا عندما يقرر ما إذا كان الطلب أو الاستجابة مؤهلًا لذاكرة النقل المؤقتة.

### `includePostRequests`

لا تُخزَّن مؤقتًا افتراضيًا إلا طلبات `GET` و`QUERY` و`HEAD`.  
ويمكنك تفعيل التخزين المؤقت لطلبات `POST` عندما تُستخدم بوصفها عمليات قراءة، مثل استعلامات GraphQL.

```ts
withHttpTransferCacheOptions({
  includePostRequests: true,
});
```

لا تستخدم هذا إلا عندما تكون طلبات `POST` **متكافئة التكرار (idempotent)** ويكون من الآمن إعادة استخدامها بين العرض على الخادم والعرض على العميل. والطلبات ذات الأجسام من نوع `ArrayBuffer` أو `Blob` أو `FormData` لا تُخزَّن مؤقتًا أبدًا.

### `includeRequestsWithAuthHeaders`

يحدد ما إذا كانت الطلبات التي تحتوي على ترويسات `Authorization` أو `Proxy‑Authorization` أو `Cookie` مؤهلة للتخزين المؤقت.  
تُستبعد هذه افتراضيًا لمنع تخزين الاستجابات الخاصة بمستخدم معين.

```ts
withHttpTransferCacheOptions({
  includeRequestsWithAuthHeaders: true,
});
```

لا تفعّله إلا عندما **لا** تؤثر ترويسات المصادقة في محتوى الاستجابة (مثل الرموز العامة لواجهات برمجة التحليلات).

### `includeRequestsWithCredentials`

يحدد ما إذا كانت الطلبات المرسلة باستخدام `withCredentials` أو أوضاع `credentials` في Fetch API (`include` أو `same-origin`) مؤهلة للتخزين المؤقت.  
تُستبعد هذه افتراضيًا لمنع تخزين الاستجابات الخاصة بمستخدم معين.

```ts
withHttpTransferCacheOptions({
  includeRequestsWithCredentials: true,
});
```

لا تفعّله إلا عندما تُرجع الطلبات المرسلة ببيانات اعتماد استجابات يكون من الآمن تخزينها مؤقتًا.

### `includeNonCacheableRequests`

يحدد ما إذا كانت الطلبات والاستجابات التي تحتوي على توجيهات `Cache-Control` تمنع التخزين المؤقت (`no-store` أو `no-cache` أو `private`)، أو الاستجابات التي تحمل ترويسة `Set-Cookie`، أو الطلبات التي تستخدم خيارات `cache` في Fetch API (`no-store` أو `no-cache`)، مؤهلة للتخزين المؤقت.  
تُستبعد هذه افتراضيًا احترامًا لضوابط التخزين المؤقت في HTTP.

```ts
withHttpTransferCacheOptions({
  includeNonCacheableRequests: true,
});
```

لا تفعّله إلا عندما تحتاج إلى تجاوز قيود التحكم في التخزين المؤقت لأغراض التخزين المؤقت للنقل.

### التجاوزات لكل طلب {#perrequest-overrides}

يمكنك تجاوز سلوك التخزين المؤقت لطلب معين باستخدام خيار الطلب `transferCache`.

```ts
// Include specific headers for this request
http.get('/api/profile', {transferCache: {includeHeaders: ['CustomHeader']}});
```

### تعطيل التخزين المؤقت {#disabling-caching}

يمكنك تعطيل التخزين المؤقت لطلبات HTTP المرسلة من الخادم إما بشكل عام أو لكل طلب على حدة.

#### بشكل عام {#globally}

لتعطيل التخزين المؤقت لجميع الطلبات في تطبيقك، استخدم ميزة `withNoHttpTransferCache`:

```ts
import {
  bootstrapApplication,
  provideClientHydration,
  withNoHttpTransferCache,
} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideClientHydration(withNoHttpTransferCache())],
});
```

#### التصفية {#filtering}

يمكنك أيضًا تعطيل التخزين المؤقت انتقائيًا لطلبات معينة باستخدام الخيار [`filter`](api/common/http/HttpTransferCacheOptions) في `withHttpTransferCacheOptions`. فمثلًا، يمكنك تعطيل التخزين المؤقت لنقطة نهاية محددة في واجهة برمجية:

```ts
import {
  bootstrapApplication,
  provideClientHydration,
  withHttpTransferCacheOptions,
} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [
    provideClientHydration(
      withHttpTransferCacheOptions({
        filter: (req) => !req.url.includes('/api/sensitive-data'),
      }),
    ),
  ],
});
```

استخدم هذا الخيار لاستبعاد نقاط النهاية التي تحمل بيانات خاصة بمستخدم معين أو بيانات ديناميكية (مثل `/api/profile`).

#### لكل طلب {#per-request}

لتعطيل التخزين المؤقت لطلب منفرد، يمكنك تحديد الخيار [`transferCache`](api/common/http/HttpRequest#transferCache) في `HttpRequest`.

```ts
httpClient.get('/api/sensitive-data', {transferCache: false});
```

لا يخزّن `HttpTransferCache` الطلبات أو الاستجابات التي ترفض التخزين المؤقت صراحةً. فيتخطى Angular التخزين في ذاكرة النقل المؤقتة عندما يتضمن الطلب ترويسة `Cache-Control` بقيمة `no-store` أو `no-cache` أو `private`، أو عندما يستخدم الطلب خيار `cache` في Fetch API مضبوطًا على `no-store` أو `no-cache`. ولا تُخزَّن أيضًا في ذاكرة النقل المؤقتة الاستجابات التي تحمل `Cache-Control: no-store` أو `Cache-Control: no-cache` أو `Cache-Control: private`. وكذلك لا تُخزَّن الاستجابات التي تتضمن ترويسة `Set-Cookie`، لأنها تحمل عادةً حالة خاصة بمستخدم معين.

NOTE: إذا كان تطبيقك يستخدم أصول HTTP (origins) مختلفة لإجراء استدعاءات الواجهة البرمجية على الخادم وعلى العميل، فإن الرمز `HTTP_TRANSFER_CACHE_ORIGIN_MAP` يتيح لك إنشاء تعيين بين تلك الأصول، بحيث تتمكن ميزة `HttpTransferCache` من التعرف على تلك الطلبات على أنها الطلبات نفسها، وإعادة استخدام البيانات المخزنة على الخادم أثناء الترطيب على العميل.

## إعداد خادم {#configuring-a-server}

### Node.js

توسّع `@angular/ssr/node` الحزمة `@angular/ssr` خصيصًا لبيئات Node.js. وتوفّر واجهات برمجية تسهّل تنفيذ العرض من جهة الخادم داخل تطبيق Node.js الخاص بك. للحصول على قائمة كاملة بالدوال وأمثلة الاستخدام، راجع [مرجع API الخاص بـ `@angular/ssr/node`](api/ssr/node/AngularNodeAppEngine).

```ts {header: "server.ts"}
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => {
      if (response) {
        writeResponseToNodeResponse(response, res);
      } else {
        next(); // Pass control to the next middleware
      }
    })
    .catch(next);
});

/**
 * The request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createNodeRequestHandler(app);
```

### بيئات غير Node.js {#non-nodejs}

توفّر `@angular/ssr` الواجهات البرمجية الأساسية لعرض تطبيق Angular من جهة الخادم على منصات غير Node.js. وتعتمد على كائني [`Request`](https://developer.mozilla.org/en-US/docs/Web/API/Request) و[`Response`](https://developer.mozilla.org/en-US/docs/Web/API/Response) القياسيين من Web API، مما يمكّنك من دمج Angular SSR في بيئات خوادم متنوعة. للحصول على معلومات مفصلة وأمثلة، راجع [مرجع API الخاص بـ `@angular/ssr`](api/ssr/AngularAppEngine).

```ts {header: "server.ts"}
import {AngularAppEngine, createRequestHandler} from '@angular/ssr';

const angularApp = new AngularAppEngine();

/**
 * This is a request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createRequestHandler(async (req: Request) => {
  const res: Response | null = await angularApp.handle(req);

  // ...
});
```

## الأمان {#security}

للحصول على معلومات مفصلة حول منع تزوير الطلبات من جهة الخادم (Server-Side Request Forgery أو SSRF) وإعداد المضيفين المسموح بهم، راجع دليل [الأمان من جهة الخادم](best-practices/security#preventing-server-side-request-forgery-ssrf).
