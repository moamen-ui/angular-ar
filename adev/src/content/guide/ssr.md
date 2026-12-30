# الـ server-side rendering والـ hybrid rendering

يقدّم Angular جميع التطبيقات افتراضيًا على أنها تطبيقات تعتمد الـ client-side rendering (CSR). ومع أن هذا النهج يقدّم حمولة أولية خفيفة، فإنه ينطوي على مقايضات، منها بطء أوقات التحميل، وتدني مقاييس الأداء، وارتفاع الطلب على الموارد، لأن جهاز المستخدم هو الذي يُجري معظم العمليات الحسابية. ولهذا تحقق تطبيقات كثيرة تحسينات كبيرة في الأداء بدمج الـ server-side rendering (SSR) ضمن استراتيجية الـ hybrid rendering.

## ما الـ hybrid rendering؟ {#what-is-hybrid-rendering}

يتيح الـ hybrid rendering للمطورين الاستفادة من مزايا الـ server-side rendering (SSR)، والـ prerendering (ويُعرف أيضًا بـ «static site generation» أو SSG)، والـ client-side rendering (CSR)، لتحسين تطبيق Angular. ويمنحك تحكمًا دقيقًا في كيفية عرض الأجزاء المختلفة من تطبيقك لتمنح مستخدميك أفضل تجربة ممكنة.

## إعداد الـ hybrid rendering {#setting-up-hybrid-rendering}

يمكنك إنشاء مشروع **جديد** يعتمد الـ hybrid rendering باستخدام خيار سطر الأوامر (flag) الخاص بالـ server-side rendering (أي `--ssr`) مع أمر `ng new` في Angular CLI:

```shell
ng new --ssr
```

ويمكنك أيضًا تفعيل الـ hybrid rendering بإضافة الـ server-side rendering إلى مشروع موجود باستخدام أمر `ng add`:

```shell
ng add @angular/ssr
```

NOTE: يُجري Angular افتراضيًا الـ prerendering لتطبيقك بأكمله ويولّد ملف خادم (server). لتعطيل ذلك وإنشاء تطبيق ثابت (static) بالكامل، اضبط `outputMode` على `static`. ولتفعيل SSR، حدّث الـ server routes لتستخدم `RenderMode.Server`. لمزيد من التفاصيل، راجع [`Server routing`](#server-routing) و[`Generate a fully static application`](#generate-a-fully-static-application).

## الـ routing على الخادم {#server-routing}

### إعداد الـ routes الخاصة بالخادم {#configuring-server-routes}

يمكنك إنشاء إعداد للـ routes الخاصة بالخادم (server) بالتصريح عن مصفوفة (array) من كائنات [`ServerRoute`](api/ssr/ServerRoute 'API reference'). ويوجد هذا الإعداد عادةً في ملف اسمه `app.routes.server.ts`.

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

عند استخدام [نمط App shell](ecosystem/service-workers/app-shell)، يجب أن تحدد الـ component الذي سيُستخدم بوصفه هيكل التطبيق (app shell) للـ routes المعروضة بأسلوب الـ client-side rendering. ولفعل ذلك، استخدم ميزة [`withAppShell`](api/ssr/withAppShell 'API reference'):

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

يتيح لك إعداد الـ routing على الخادم (server) تحديد كيفية عرض كل route في تطبيقك بضبط [`RenderMode`](api/ssr/RenderMode 'API reference'):

| وضع العرض           | الوصف                                                                                   |
| ------------------- | --------------------------------------------------------------------------------------- |
| **Server (SSR)**    | يعرض التطبيق على الخادم مع كل طلب (request)، ويرسل إلى المتصفح صفحة HTML مكتملة المحتوى. |
| **Client (CSR)**    | يعرض التطبيق في المتصفح. وهذا هو السلوك الافتراضي في Angular.                           |
| **Prerender (SSG)** | يُجري الـ prerendering للتطبيق في وقت البناء (build time)، ويولّد ملفات HTML ثابتة لكل route.       |

#### اختيار وضع العرض {#choosing-a-rendering-mode}

لكل وضع عرض مزاياه وعيوبه. ويمكنك اختيار أوضاع العرض بحسب الاحتياجات الخاصة بتطبيقك.

##### الـ client-side rendering (CSR) {#client-side-rendering-csr}

يتميز الـ client-side rendering بأبسط نموذج تطوير، إذ يمكنك كتابة شيفرة تفترض أنها تعمل دائمًا في متصفح ويب. ويتيح لك ذلك استخدام مجموعة واسعة من مكتبات جهة العميل (client) التي تفترض هي الأخرى أنها تعمل في متصفح.

وأداء الـ client-side rendering أسوأ عمومًا من أوضاع العرض الأخرى، إذ يجب تنزيل شيفرة JavaScript الخاصة بصفحتك وتحليلها وتنفيذها قبل أن يرى المستخدم أي محتوى معروض. وإذا كانت صفحتك تجلب مزيدًا من البيانات من الخادم (server) أثناء عرضها، فعلى المستخدمين أيضًا انتظار تلك الطلبات (request) الإضافية قبل أن يتمكنوا من رؤية المحتوى كاملًا.

وإذا كانت صفحتك تُفهرس بواسطة زواحف محركات البحث، فقد يؤثر الـ client-side rendering سلبًا في تحسين محركات البحث (SEO)، لأن لزواحف البحث حدودًا لمقدار JavaScript الذي تنفّذه عند فهرسة صفحة.

وعند الـ client-side rendering، لا يحتاج الخادم إلى أي عمل لعرض الصفحة سوى تقديم أصول JavaScript الثابتة. ويمكنك أخذ هذا العامل في الحسبان إذا كانت تكلفة الخادم تهمك.

ويمكن للتطبيقات التي تدعم تجارب قابلة للتثبيت وتعمل دون اتصال باستخدام [الـ service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) أن تعتمد على الـ client-side rendering دون حاجة إلى التواصل مع خادم.

##### الـ server-side rendering (SSR) {#server-side-rendering-ssr}

يوفّر الـ server-side rendering تحميلًا أسرع للصفحات من الـ client-side rendering. فبدلًا من انتظار تنزيل JavaScript وتشغيلها، يعرض الخادم (server) مستند HTML مباشرة عند استقباله طلبًا (request) من المتصفح. ولا يشعر المستخدم إلا بالتأخير اللازم للخادم كي يجلب البيانات ويعرض الصفحة المطلوبة. ويلغي هذا الوضع أيضًا الحاجة إلى طلبات شبكة إضافية من المتصفح، لأن شيفرتك تستطيع جلب البيانات أثناء العرض على الخادم.

ويتمتع الـ server-side rendering عمومًا بتحسين ممتاز لمحركات البحث (SEO)، لأن زواحف البحث تستقبل مستند HTML معروضًا بالكامل.

ويتطلب الـ server-side rendering أن تكتب شيفرة لا تعتمد اعتمادًا صارمًا على الـ APIs الخاصة بالمتصفح، ويقيّد اختيارك لمكتبات JavaScript التي تفترض أنها تعمل في متصفح.

وعند الـ server-side rendering، يشغّل خادمك Angular لإنتاج استجابة (response) HTML لكل طلب، وقد يزيد ذلك من تكاليف استضافة الخادم.

##### الـ prerendering في وقت البناء {#build-time-prerendering}

يوفّر الـ prerendering تحميلًا أسرع للصفحات من الـ client-side rendering ومن الـ server-side rendering معًا. ولأن الـ prerendering ينشئ مستندات HTML في _وقت البناء (build time)_، يستطيع الخادم (server) الرد على الطلبات (request) مباشرةً بمستند HTML الثابت (static) دون أي عمل إضافي.

ويتطلب الـ prerendering أن تكون كل المعلومات اللازمة لعرض الصفحة متاحة في _وقت البناء_. ويعني ذلك أن الصفحات التي ينتجها الـ prerendering لا يمكن أن تتضمن أي بيانات تخص المستخدم المحدد الذي يحمّل الصفحة. ولذلك يفيد الـ prerendering أساسًا في الصفحات المتطابقة لدى جميع مستخدمي تطبيقك.

ولأن الـ prerendering يحدث في وقت البناء، فقد يضيف وقتًا ملحوظًا إلى بناء نسخ الإنتاج. وقد يؤثر استخدام [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') لإنتاج عدد كبير من مستندات HTML في الحجم الكلي لملفات عمليات النشر، مما يؤدي إلى بطء النشر.

ويتمتع الـ prerendering عمومًا بتحسين ممتاز لمحركات البحث (SEO)، لأن زواحف البحث تستقبل مستند HTML معروضًا بالكامل.

ويتطلب الـ prerendering أن تكتب شيفرة لا تعتمد اعتمادًا صارمًا على الـ APIs الخاصة بالمتصفح، ويقيّد اختيارك لمكتبات JavaScript التي تفترض أنها تعمل في متصفح.

ولا يكلف الـ prerendering إلا عبئًا ضئيلًا جدًا على الخادم لكل طلب، لأن خادمك يرد بمستندات HTML ثابتة. كما يسهل حفظ الملفات الثابتة في الـ cache لدى شبكات توصيل المحتوى (CDNs) والمتصفحات وطبقات الـ caching الوسيطة، فتصبح عمليات تحميل الصفحات اللاحقة أسرع. ويمكن أيضًا نشر المواقع الثابتة بالكامل عبر CDN أو خادم ملفات ثابتة فقط، فلا تعود بحاجة إلى صيانة بيئة تشغيل خادم مخصصة لتطبيقك. ويعزز هذا قابلية التوسع بنقل العمل بعيدًا عن خادم ويب التطبيق، مما يجعله مفيدًا بشكل خاص للتطبيقات ذات الزيارات الكثيفة.

NOTE: عند استخدام الـ service worker في Angular، يُعرض الطلب الأول على الخادم، أما جميع الطلبات اللاحقة فيتولاها الـ service worker وتُعرض من جهة العميل (client).

### ضبط الترويسات ورموز الحالة {#setting-headers-and-status-codes}

يمكنك ضبط ترويسات (headers) ورموز حالة مخصصة للـ routes المنفردة على الخادم (server) باستخدام خاصيتي `headers` و`status` في إعداد `ServerRoute`.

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

### الـ redirects {#redirects}

يتعامل Angular مع الـ redirects المحددة بالخاصية [`redirectTo`](api/router/Route#redirectTo 'API reference') في إعدادات الـ routes بطريقة مختلفة على جهة الخادم (server).

**الـ server-side rendering (SSR)**
تُنفَّذ الـ redirects باستخدام الـ redirects القياسية في HTTP (مثل 301 و302) ضمن عملية الـ server-side rendering.

**الـ prerendering (SSG)**
تُطبَّق الـ redirects على أنها «soft redirects» باستخدام وسوم [`<meta http-equiv="refresh">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#refresh) في HTML الذي ينتجه الـ prerendering.

### تخصيص الـ prerendering في وقت البناء (SSG) {#customizing-build-time-prerendering-ssg}

عند استخدام [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، يمكنك تحديد عدة خيارات إعداد لتخصيص عملية الـ prerendering والتقديم.

#### الـ routes ذات المعاملات {#parameterized-routes}

لكل route يستخدم [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، يمكنك تحديد دالة [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference'). وتتيح لك هذه الدالة (function) التحكم في المعاملات (parameter) المحددة التي تنتج مستندات منفصلة ينتجها الـ prerendering.

تُرجع الدالة [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') كائن `Promise` يُنجَز بمصفوفة (array) من الكائنات (object). وكل كائن هو خريطة مفتاح وقيمة تربط اسم الـ route parameter بقيمته. فمثلًا، إذا عرّفت route مثل `post/:id`، يمكن أن تُرجع `getPrerenderParams ` المصفوفة `[{id: '123'}, {id: '456'}]`، وبذلك تُعرض مستندات منفصلة لكل من `post/123` و`post/456`.

يمكن لجسم [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') أن يستخدم دالة [`inject`](api/core/inject 'API reference') في Angular لحقن الـ dependencies وتنفيذ أي عمل لتحديد الـ routes التي سيُجري Angular الـ prerendering لها. ويشمل ذلك عادةً إرسال طلبات (request) لجلب البيانات اللازمة لبناء مصفوفة قيم المعاملات.

يمكنك أيضًا استخدام هذه الدالة مع الـ routes الشاملة (catch-all)، مثل `/**`، وفيها يكون اسم المعامل `"**"` وتكون القيمة المُرجعة هي أجزاء المسار، مثل `foo/bar`. ويمكن دمجها مع معاملات أخرى (مثل `/post/:id/**`) للتعامل مع إعدادات أكثر تعقيدًا للـ routes.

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

ولأن [`getPrerenderParams`](api/ssr/ServerRoutePrerenderWithParams#getPrerenderParams 'API reference') تنطبق حصرًا على [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، فإن هذه الدالة تعمل دائمًا في _وقت البناء (build time)_. ويجب ألا تعتمد `getPrerenderParams` في الحصول على البيانات على أي APIs خاصة بالمتصفح أو بالخادم (server).

IMPORTANT: عند استخدام [`inject`](api/core/inject 'API reference') داخل `getPrerenderParams`، تذكّر أن `inject` يجب أن تُستخدم بشكل متزامن (synchronous). فلا يمكن استدعاؤها داخل الـ callbacks غير المتزامنة (asynchronous) أو بعد أي عبارة `await`. لمزيد من المعلومات، راجع `runInInjectionContext`.

#### استراتيجيات البديل الاحتياطي {#fallback-strategies}

عند استخدام وضع [`RenderMode.Prerender`](api/ssr/RenderMode#Prerender 'API reference')، يمكنك تحديد استراتيجية بديلة (fallback) للتعامل مع طلبات (request) المسارات التي لم يُجرَ لها الـ prerendering.

استراتيجيات البديل المتاحة هي:

- **Server:** يرجع إلى الـ server-side rendering. وهذا هو السلوك **الافتراضي** إذا لم تُحدد خاصية `fallback`.
- **Client:** يرجع إلى الـ client-side rendering.
- **None:** لا يوجد بديل. لن يتعامل Angular مع طلبات المسارات التي لم يُجرَ لها الـ prerendering.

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

## كتابة components متوافقة مع الخادم {#authoring-server-compatible-components}

قد لا تتوفر على الخادم (server) بعض الـ APIs والإمكانات الشائعة في المتصفح. فلا تستطيع التطبيقات استخدام الكائنات (object) العامة الخاصة بالمتصفح مثل `window` أو `document` أو `navigator` أو `location`، ولا بعض خصائص `HTMLElement`.

وعمومًا، ينبغي ألا تُنفَّذ الشيفرة المعتمدة على رموز خاصة بالمتصفح إلا في المتصفح، لا على الخادم. ويمكن فرض ذلك عبر الـ lifecycle hooks `afterEveryRender` و`afterNextRender`. فهي لا تُنفَّذ إلا في المتصفح، وتُتخطَّى على الخادم.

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

NOTE: فضّل [الـ providers الخاصة بكل منصة](guide/ssr#providing-platform-specific-implementations) على عمليات التحقق في وقت التشغيل (runtime) باستخدام `isPlatformBrowser` أو `isPlatformServer`.

IMPORTANT: تجنّب استخدام `isPlatformBrowser` في الـ templates مع `@if` أو غيرها من الشروط لعرض محتوى مختلف على الخادم والعميل (client). فهذا يسبب عدم تطابق في الـ hydration وإزاحات في التخطيط، مما يؤثر سلبًا في تجربة المستخدم وفي [Core Web Vitals](https://web.dev/learn-core-web-vitals/). استخدم بدلًا من ذلك `afterNextRender` للتهيئة الخاصة بالمتصفح، وأبقِ المحتوى المعروض متسقًا عبر المنصات.

## ضبط الـ providers على الخادم {#setting-providers-on-the-server}

على جهة الخادم (server)، تُضبط قيم الـ providers في المستوى الأعلى مرة واحدة عند تحليل شيفرة التطبيق وتقييمها أول مرة.
ويعني ذلك أن الـ providers المضبوطة باستخدام `useValue` ستحتفظ بقيمتها عبر طلبات (request) متعددة، إلى أن يُعاد تشغيل تطبيق الخادم.

إذا أردت توليد قيمة جديدة لكل طلب، فاستخدم الـ factory provider مع `useFactory`. سيعمل الـ factory مع كل طلب وارد، مما يضمن إنشاء قيمة جديدة وإسنادها إلى الـ token في كل مرة.

## توفير تنفيذات خاصة بكل منصة {#providing-platform-specific-implementations}

عندما يحتاج تطبيقك إلى سلوك مختلف في المتصفح وعلى الخادم (server)، وفّر تنفيذًا منفصلًا للـ service لكل منصة. ويجمع هذا النهج منطق المنصة في services مخصصة.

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

احقن الـ service واستخدمه في الـ components:

```ts
@Component(/* ... */)
export class Checkout {
  private analytics = inject(AnalyticsService);

  onAction() {
    this.analytics.trackEvent('action');
  }
}
```

## الوصول إلى Document عبر الـ dependency injection {#accessing-document-via-di}

عند العمل مع الـ server-side rendering، ينبغي أن تتجنب الرجوع المباشر إلى الكائنات (object) العامة الخاصة بالمتصفح مثل `document`. استخدم بدلًا من ذلك الـ token [`DOCUMENT`](api/core/DOCUMENT) للوصول إلى كائن المستند بطريقة لا ترتبط بمنصة معينة.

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

HELPFUL: لإدارة وسوم meta، يوفّر Angular الـ service `Meta`.

## الوصول إلى الطلب والاستجابة عبر الـ dependency injection {#accessing-request-and-response-via-di}

يوفّر الـ package `@angular/core` عدة tokens للتفاعل مع بيئة الـ server-side rendering. وتمنحك هذه الـ tokens إمكانية الوصول إلى معلومات وكائنات مهمة داخل تطبيق Angular أثناء SSR.

- **[`REQUEST`](api/core/REQUEST 'API reference'):** يتيح الوصول إلى كائن (object) الطلب (request) الحالي، وهو من نوع [`Request`](https://developer.mozilla.org/en-US/docs/Web/API/Request) من Web API. ويتيح لك ذلك الوصول إلى الترويسات وملفات تعريف الارتباط (cookies) ومعلومات الطلب الأخرى.
- **[`RESPONSE_INIT`](api/core/RESPONSE_INIT 'API reference'):** يتيح الوصول إلى خيارات إعداد الاستجابة (response)، وهي من نوع [`ResponseInit`](https://developer.mozilla.org/en-US/docs/Web/API/Response/Response#parameters) من Web API. ويتيح لك ذلك ضبط ترويسات الاستجابة ورمز حالتها ديناميكيًا. استخدم هذا الـ token لضبط الترويسات أو رموز الحالة التي يلزم تحديدها في وقت التشغيل (runtime).
- **[`REQUEST_CONTEXT`](api/core/REQUEST_CONTEXT 'API reference'):** يتيح الوصول إلى سياق إضافي مرتبط بالطلب الحالي. ويمكن تمرير هذا السياق بوصفه المعامل (parameter) الثاني للدالة [`handle`](api/ssr/AngularAppEngine#handle 'API reference'). ويُستخدم هذا عادةً لتوفير معلومات إضافية مرتبطة بالطلب ليست جزءًا من Web API القياسي.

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

IMPORTANT: ستكون قيمة الـ tokens المذكورة أعلاه `null` في الحالات التالية:<ul class="docs-list">
  <li>أثناء عمليات البناء.</li>
  <li>عندما يُعرض التطبيق في المتصفح (CSR).</li>
  <li>عند تنفيذ الـ static site generation (SSG).</li>
  <li>أثناء استخراج الـ routes في بيئة التطوير (وقت الطلب).</li>
</ul>

<!-- prettier-ignore-end -->

## توليد تطبيق ثابت بالكامل {#generate-a-fully-static-application}

يُجري Angular افتراضيًا الـ prerendering لتطبيقك بأكمله ويولّد ملف خادم (server) للتعامل مع الطلبات (request). ويتيح ذلك لتطبيقك تقديم محتوى ينتجه الـ prerendering للمستخدمين. ولكن إذا كنت تفضّل موقعًا ثابتًا (static) بالكامل من دون خادم، فيمكنك إلغاء هذا السلوك بضبط `outputMode` على `static` في ملف الإعداد `angular.json`.

عند ضبط `outputMode` على `static`، يولّد Angular ملفات HTML ينتجها الـ prerendering لكل route في وقت البناء (build time)، لكنه لا يولّد ملف خادم ولا يتطلب خادم Node.js لتقديم التطبيق. ويفيد هذا في النشر لدى جهات الاستضافة الثابتة حيث لا تحتاج إلى خادم backend.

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

### صيغة ملفات الإخراج التي ينتجها الـ prerendering {#prerendered-file-output-format}

تتحكم الخاصية `format` التابعة للخيار `prerender` في بنية الملفات التي يكتبها Angular لكل route يُجري له الـ prerendering. فبالنسبة إلى route مساره `about`:

| `format`                | الملف الذي ينتجه الـ prerendering |
| ----------------------- | --------------------------------- |
| `directory` (الافتراضي) | `about/index.html`                |
| `file`                  | `about.html`                      |

بحسب جهة الاستضافة الثابتة لديك، يمكنك ضبط `format` على `"file"` إذا كان مضيفك يتطلب ملفات `<route>.html` لتقديم الـ routes دون عمل redirect إلى عنوان ينتهي بشرطة مائلة.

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

NOTE: لا يُؤخذ خيار `format` في الحسبان إلا عندما لا ينتج البناء خادمًا (server).

## الـ caching للبيانات عند استخدام HttpClient {#caching-data-when-using-httpclient}

يحفظ `HttpClient` طلبات (request) الشبكة الصادرة في الـ cache عند تشغيله على الخادم (server). ويُجرى الـ serialization لهذه المعلومات وتُنقل إلى المتصفح ضمن HTML الأولي المرسل من الخادم. وفي المتصفح، يتحقق `HttpClient` مما إذا كانت لديه بيانات في الـ cache، فإن وجدها أعاد استخدامها بدلًا من إرسال طلب HTTP جديد أثناء العرض الأولي للتطبيق. ويتوقف `HttpClient` عن استخدام الـ cache بمجرد أن يصبح التطبيق [مستقرًا (stable)](api/core/ApplicationRef#isStable) أثناء تشغيله في المتصفح.

### ضبط حد حجم جسم الاستجابة {#configuring-the-response-body-size-limit}

عندما يستخدم `HttpClient` الـ backend الافتراضي المعتمد على fetch أثناء الـ server-side rendering، يقيّد Angular كل جسم استجابة (response) بحد 1 MB. ويمنع هذا الحد الخادم (server) من تخزين استجابات كبيرة غير متوقعة في الذاكرة أثناء العرض. وإذا تجاوزت استجابة الحد المضبوط، يفشل الطلب (request) مع الخطأ [NG02825](errors/NG02825).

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

يُضبط `maxResponseBodySize` بوحدة البايت، ويسري بشكل عام على طلبات `HttpClient` من جهة الخادم التي تستخدم الـ backend المعتمد على fetch.

IMPORTANT: أبقِ هذا الحد صغيرًا بالقدر الذي يسمح به تطبيقك. فزيادته تتيح لطلبات جهة الخادم تخزين أجسام استجابة أكبر في الذاكرة، مما قد يزيد استهلاك الذاكرة وخطر هجمات حجب الخدمة (denial-of-service). ويُفضَّل نقل التنزيلات الكبيرة خارج العرض على الخادم.

CRITICAL: أثناء SSR، يقرأ تنفيذ Fetch جسم الاستجابة كاملًا للتحقق من `integrity` قبل إرجاع الاستجابة، كما يقتضي [معيار Fetch](https://fetch.spec.whatwg.org/#concept-main-fetch). ولا يفرض Angular الحد [`maxResponseBodySize`](/guide/ssr#configuring-the-response-body-size-limit) إلا بعد أن يُرجع Fetch استجابة، لذا لا يقيّد هذا الحد البيانات المخزنة في الذاكرة أثناء التحقق من السلامة.

### ضبط خيارات الـ caching {#configuring-the-caching-options}

يمكنك تخصيص كيفية حفظ Angular لاستجابات (response) HTTP في الـ cache أثناء الـ server-side rendering (SSR) وإعادة استخدامها أثناء الـ hydration بضبط `HttpTransferCacheOptions`.  
ويُوفَّر هذا الإعداد بشكل عام باستخدام `withHttpTransferCacheOptions` داخل `provideClientHydration()`.

يحفظ `HttpClient` افتراضيًا في الـ cache جميع طلبات `HEAD` و`QUERY` و`GET` التي لا تحتوي على ترويسات `Authorization` أو `Proxy-Authorization` أو `Cookie`، ولا تُرسل مع `withCredentials` أو مع أوضاع `credentials` في Fetch API التي يمكنها إرسال بيانات الاعتماد. ويتخطى Angular أيضًا الـ transfer cache عندما يتضمن الطلب (request) أو الاستجابة توجيهات `Cache-Control` تمنع الـ caching (`no-store` أو `no-cache` أو `private`)، أو عندما يُضبط خيار `cache` في Fetch API على `no-store` أو `no-cache`. وتُتخطى كذلك الاستجابات التي تحمل ترويسة `Set-Cookie`. ويمكنك تجاوز إعدادات تصفية الطلبات باستخدام `withHttpTransferCacheOptions` في إعداد الـ hydration.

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

يحدد ترويسات استجابة (response) الخادم (server) التي يجب تضمينها في العناصر المحفوظة في الـ cache.  
لا تُضمَّن أي ترويسات افتراضيًا.

```ts
withHttpTransferCacheOptions({
  includeHeaders: ['ETag', 'Cache-Control'],
});
```

IMPORTANT: تجنّب تضمين الترويسات الحساسة مثل الـ tokens الخاصة بالمصادقة. فقد تسرّب هذه الترويسات بيانات خاصة بمستخدم معين بين الطلبات (request).

تضمين `Cache-Control` في `includeHeaders` لا يفعل سوى إتاحة تلك الترويسة في الاستجابة بعد الـ hydration. فـ Angular يقيّم أصلًا ترويسات `Cache-Control` تلقائيًا عندما يقرر ما إذا كان الطلب أو الاستجابة مؤهلًا للـ transfer cache.

### `includePostRequests`

لا تُحفظ في الـ cache افتراضيًا إلا طلبات `GET` و`QUERY` و`HEAD`.  
ويمكنك تفعيل الـ caching لطلبات `POST` عندما تُستخدم بوصفها عمليات قراءة، مثل استعلامات GraphQL.

```ts
withHttpTransferCacheOptions({
  includePostRequests: true,
});
```

لا تستخدم هذا إلا عندما تكون طلبات `POST` **متكافئة التكرار (idempotent)** ويكون من الآمن إعادة استخدامها بين العرض على الخادم (server) والعرض على العميل (client). والطلبات (request) ذات الأجسام من نوع `ArrayBuffer` أو `Blob` أو `FormData` لا تُحفظ في الـ cache أبدًا.

### `includeRequestsWithAuthHeaders`

يحدد ما إذا كانت الطلبات (request) التي تحتوي على ترويسات `Authorization` أو `Proxy‑Authorization` أو `Cookie` مؤهلة للـ caching.  
تُستبعد هذه افتراضيًا لمنع حفظ الاستجابات (response) الخاصة بمستخدم معين في الـ cache.

```ts
withHttpTransferCacheOptions({
  includeRequestsWithAuthHeaders: true,
});
```

لا تفعّله إلا عندما **لا** تؤثر ترويسات المصادقة في محتوى الاستجابة (مثل الـ tokens العامة للـ APIs الخاصة بالتحليلات).

### `includeRequestsWithCredentials`

يحدد ما إذا كانت الطلبات (request) المرسلة باستخدام `withCredentials` أو أوضاع `credentials` في Fetch API (`include` أو `same-origin`) مؤهلة للـ caching.  
تُستبعد هذه افتراضيًا لمنع حفظ الاستجابات (response) الخاصة بمستخدم معين في الـ cache.

```ts
withHttpTransferCacheOptions({
  includeRequestsWithCredentials: true,
});
```

لا تفعّله إلا عندما تُرجع الطلبات المرسلة ببيانات اعتماد استجابات يكون من الآمن حفظها في الـ cache.

### `includeNonCacheableRequests`

يحدد ما إذا كانت الطلبات (request) والاستجابات (response) التي تحتوي على توجيهات `Cache-Control` تمنع الـ caching (`no-store` أو `no-cache` أو `private`)، أو الاستجابات التي تحمل ترويسة `Set-Cookie`، أو الطلبات التي تستخدم خيارات `cache` في Fetch API (`no-store` أو `no-cache`)، مؤهلة للـ caching.  
تُستبعد هذه افتراضيًا احترامًا لضوابط الـ caching في HTTP.

```ts
withHttpTransferCacheOptions({
  includeNonCacheableRequests: true,
});
```

لا تفعّله إلا عندما تحتاج إلى تجاوز قيود الـ cache-control لأغراض الـ transfer caching.

### التجاوزات لكل طلب {#perrequest-overrides}

يمكنك تجاوز سلوك الـ caching لطلب (request) معين باستخدام خيار الطلب `transferCache`.

```ts
// Include specific headers for this request
http.get('/api/profile', {transferCache: {includeHeaders: ['CustomHeader']}});
```

### تعطيل الـ caching {#disabling-caching}

يمكنك تعطيل الـ caching لطلبات (request) HTTP المرسلة من الخادم (server) إما بشكل عام أو لكل طلب على حدة.

#### بشكل عام {#globally}

لتعطيل الـ caching لجميع الطلبات (request) في تطبيقك، استخدم ميزة `withNoHttpTransferCache`:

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

يمكنك أيضًا تعطيل الـ caching انتقائيًا لطلبات (request) معينة باستخدام الخيار [`filter`](api/common/http/HttpTransferCacheOptions) في `withHttpTransferCacheOptions`. فمثلًا، يمكنك تعطيل الـ caching لنقطة نهاية محددة في الـ API:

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

لتعطيل الـ caching لطلب (request) منفرد، يمكنك تحديد الخيار [`transferCache`](api/common/http/HttpRequest#transferCache) في `HttpRequest`.

```ts
httpClient.get('/api/sensitive-data', {transferCache: false});
```

لا يحفظ `HttpTransferCache` في الـ cache الطلبات أو الاستجابات (response) التي ترفض الـ caching صراحةً. فيتخطى Angular الحفظ في الـ transfer cache عندما يتضمن الطلب ترويسة `Cache-Control` بقيمة `no-store` أو `no-cache` أو `private`، أو عندما يستخدم الطلب خيار `cache` في Fetch API مضبوطًا على `no-store` أو `no-cache`. ولا تُحفظ أيضًا في الـ transfer cache الاستجابات التي تحمل `Cache-Control: no-store` أو `Cache-Control: no-cache` أو `Cache-Control: private`. وكذلك لا تُحفظ الاستجابات التي تتضمن ترويسة `Set-Cookie`، لأنها تحمل عادةً حالة (state) خاصة بمستخدم معين.

NOTE: إذا كان تطبيقك يستخدم أصول HTTP (origins) مختلفة لإجراء استدعاءات الـ API على الخادم (server) وعلى العميل (client)، فإن الـ token `HTTP_TRANSFER_CACHE_ORIGIN_MAP` يتيح لك إنشاء تعيين بين تلك الأصول، بحيث تتمكن ميزة `HttpTransferCache` من التعرف على تلك الطلبات على أنها الطلبات نفسها، وإعادة استخدام البيانات المحفوظة في الـ cache على الخادم أثناء الـ hydration على العميل.

## إعداد خادم {#configuring-a-server}

### Node.js

توسّع `@angular/ssr/node` الـ package `@angular/ssr` خصيصًا لبيئات Node.js. وتوفّر APIs تسهّل تنفيذ الـ server-side rendering داخل تطبيق Node.js. للحصول على قائمة كاملة بالدوال (function) وأمثلة الاستخدام، راجع [مرجع API الخاص بـ `@angular/ssr/node`](api/ssr/node/AngularNodeAppEngine).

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

توفّر `@angular/ssr` الـ APIs الأساسية لتنفيذ الـ server-side rendering لتطبيق Angular على منصات غير Node.js. وتعتمد على كائني [`Request`](https://developer.mozilla.org/en-US/docs/Web/API/Request) و[`Response`](https://developer.mozilla.org/en-US/docs/Web/API/Response) القياسيين من Web API، مما يمكّنك من دمج Angular SSR في بيئات خوادم (server) متنوعة. للحصول على معلومات مفصلة وأمثلة، راجع [مرجع API الخاص بـ `@angular/ssr`](api/ssr/AngularAppEngine).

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
