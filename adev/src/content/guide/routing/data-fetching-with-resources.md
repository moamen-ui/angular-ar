# جلب البيانات باستخدام الـ resources

IMPORTANT: الـ route resources في [معاينة للمطورين (developer preview)](reference/releases#developer-preview).

يتكامل الـ router في Angular مع الـ signals في Angular عبر إعداد الـ route `resources`. ويتيح لك ذلك جلب البيانات بشكل تفاعلي (reactive) باستخدام الـ APIs الخاصة بـ `Resource`.

## لماذا تستخدم الـ route resources؟ {#why-use-route-resources}

تقدّم الـ route resources عدة مزايا مقارنةً بالـ [data resolvers](/guide/routing/data-resolvers) التقليدية:

- **التنفيذ المتوازي**: تُحمَّل الـ route resources عبر جميع الـ routes المطابقة في الوقت نفسه (concurrent)، لا route واحدًا في كل مرة.
- **تحميل البيانات دون حجب**: استخدم `nonBlocking()` لتفعيل الـ route فورًا وعرض هياكل التحميل (loading skeletons) أو حالات (state) واجهة المستخدم بينما تُحمَّل البيانات في الخلفية.
- **إعادة التحميل دون إعادة التنقل**: استدعِ `.reload()` على resources منفردة أو حدّث معاملات (parameter) الـ signals لتحديث البيانات دون إعادة تشغيل الـ guards أو إعادة مطابقة الـ routes.
- **جلب البيانات التفاعلي (reactive)**: تتكامل الـ resources مباشرةً مع الـ signals في Angular، فيُعاد تقييمها تلقائيًا عند تغيّر الـ dependencies الخاصة بالـ signals، وتوفّر signals تفاعلية للحالة مثل `isLoading()` و`error()`.

## تفعيل الـ route resources {#enabling-route-resources}

لتفعيل الـ route resources، مرّر `withRouterResources()` إلى إعداد الـ router:

```ts
import {provideRouter, withComponentInputBinding, withRouterResources} from '@angular/router';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideRouter(routes, withComponentInputBinding(), withRouterResources())],
});
```

TIP: فعّل `withComponentInputBinding()` ليتمكن الـ router من ربط الـ resources المحلولة مباشرةً بالـ component inputs.

## تعريف الـ route resources {#defining-route-resources}

تعرّف الـ resources على الـ route باستخدام الدالة `resources`. تعمل هذه الدالة (function) في injection context، لذا يمكنك استخدام `inject()` للوصول إلى الـ services أو عملاء الـ API أو المخازن مباشرةً داخل تعريف الـ route.

```angular-ts
import {Component, inject, input, resource} from '@angular/core';
import {Routes} from '@angular/router';
import {UserService} from './user.service';

const routes: Routes = [
  {
    path: 'user/:id',
    component: UserProfile,
    resources: (ctx) => {
      const userService = inject(UserService);
      return {
        user: resource({
          params: () => ctx.params()['id'],
          loader: ({params: id}) => userService.getUser(id),
        }),
      };
    },
  },
];

@Component({
  template: `<p>User: {{ user().name }}</p>`,
})
export class UserProfile {
  // The router binds only the value for blocking resources.
  user = input.required<User>();
}
```

### الكائن `ResourceContext` {#the-resourcecontext-object}

تتلقى الدالة `resources` كائن `ResourceContext` يوفّر ما يلي:

- الـ signals الخاصة بالـ route: `params` و`queryParams` و`fragment` و`data`.
- `resources`: signal يحمل الـ resources الموروثة من الـ routes الأسلاف. راجع [وراثة الـ resources](#resource-inheritance).

### تنفيذات الـ resource المدعومة {#supported-resource-implementations}

يمكن للدالة `resources` أن تُرجع أي تنفيذ لـ `Resource` في Angular، مثل `resource()` أو `rxResource()` أو resource مخصص.

```ts
import {Routes} from '@angular/router';
import {rxResource} from '@angular/core/rxjs-interop';

const routes: Routes = [
  {
    path: 'user/:id',
    component: UserProfile,
    resources: (ctx) => ({
      user: rxResource({
        params: () => ctx.params()['id'],
        stream: ({params: id}) => fetchUserObservable(id),
      }),
    }),
  },
];
```

NOTE: يستخدم `rxResource` الخاصية `stream` بدلًا من `loader` لقبول دالة (function) تُرجع observable.

يمكن أيضًا أن تكون الدالة `resources` من النوع `async` وتُرجع `Promise` إذا كنت تحتاج إلى إجراء إعداد غير متزامن (asynchronous) أو استيراد ديناميكي قبل تهيئة الـ resources:

```ts
resources: async (ctx) => {
  const injector = inject(Injector);
  const {fetchUserData} = await import('./user-api');
  return {
    user: resource({
      params: () => ctx.params()['id'],
      loader: ({params: id}) => fetchUserData(id),
      injector,
    }),
  };
},
```

## تتبّع التغييرات بدقة باستخدام الـ signals {#fine-grained-change-tracking-with-signals}

يتتبّع الـ resource الـ signals التي تقرأها دالته `params`. اقرأ القيمة التي تحتاجها بالضبط حتى لا يعيد الـ resource الجلب إلا عند تغيّر تلك القيمة:

```ts
resources: (ctx) => ({
  products: resource({
    // Tracks only the 'category' query parameter
    params: () => ctx.queryParams()['category'],
    loader: ({params: category}) => fetchProducts(category),
  }),
}),
```

إن التنقل الذي يغيّر query parameter غير ذي صلة، مثل `?sort=desc` أو `?page=2`، يترك `category` دون تغيير، ولذلك لا يعيد الـ resource الجلب.

TIP: اقرأ خصائص (property) محددة، مثل `ctx.params()['id']`، بدلًا من إرجاع كائن (object) المعاملات (parameter) بأكمله، مثل `ctx.params()`. ينشئ الـ router كائنًا جديدًا في كل تنقل، لذا فإن إرجاع الكائن كاملًا يؤدي إلى إعادة جلب الـ resource حتى عندما تبقى القيم المنفردة دون تغيير.

## التنفيذ المتوازي {#parallel-execution}

تُنفَّذ الـ data resolvers بالتتابع من الـ route الأب (parent) إلى الـ route الابن (child). فإذا استغرق الـ resolver الخاص بالـ route الأب 200ms، واستغرق الـ resolver الخاص بالـ route الابن 300ms، واستغرق الـ resolver الخاص بالـ route الحفيد 200ms، فسيكون التنقل محجوبًا لمدة 700ms.

أما الـ route resources عبر تسلسل الـ routes المطابقة فتعمل في الوقت نفسه (concurrent)، لذا يكتمل التنقل نفسه في 300ms، وهو زمن أبطأ resource. كما يبدأ فورًا، دون انتظار، إعداد الـ resources التي تعتمد على بيانات من route سلف؛ راجع [ربط resource بـ resource سلف](#chaining-a-resource-off-an-ancestor-resource).

```mermaid
---
displayMode: compact
config:
  gantt:
    useWidth: 860
    leftPadding: 195
    rightPadding: 40
    barHeight: 34
    barGap: 4
    fontSize: 14
    sectionFontSize: 14
---
gantt
  dateFormat x
  axisFormat %Lms
  tickInterval 100millisecond
  todayMarker off
  section Data resolvers (700ms)
    Parent (200ms)     : 0, 200
    Child (300ms)      : active, 200, 500
    Grandchild (200ms) : done, 500, 700
    Route activates    : milestone, 699, 699
  section Route resources (300ms)
    Parent (200ms)     : 0, 200
    Child (300ms)      : active, 0, 300
    Grandchild (200ms) : done, 0, 200
    Route activates    : milestone, 300, 300
```

## وراثة الـ resources {#resource-inheritance}

يرث كل route الـ resources الخاصة بالـ routes الأسلاف. ويتيح Angular تلك الـ resources الموروثة بصيغتين:

| API                                                               | يحتوي على                                        | السلوك                                                                                          | استخدمه من أجل                                                     |
| :---------------------------------------------------------------- | :----------------------------------------------- | :---------------------------------------------------------------------------------------------- | :----------------------------------------------------------------- |
| `ctx.resources()` داخل دالة `resources`                           | resources الأسلاف فقط                            | الـ resources الخام التي تُرجعها دوال `resources` الخاصة بالأسلاف. حالتها (state) آنية دائمًا.  | ربط resource بـ resource سلف                                       |
| `ActivatedRoute.resources` و`ActivatedRouteSnapshot.resources`    | الـ resources الخاصة بالـ route نفسه والـ resources الخاصة بالأسلاف | resources للقراءة فقط يديرها الـ router. تتجمد حالتها أثناء وجود تنقل معلّق.             | قراءة البيانات أو استدعاء `reload()` من component أو directive أو guard |

إذا عرّف أحد الـ routes resource بالاسم نفسه لـ resource سلف، فإن الـ resource الخاص بذلك الـ route يحجب الـ resource الموروث.

### ربط الـ resources الموروثة بالـ component inputs {#binding-inherited-resources-to-component-inputs}

مع `withComponentInputBinding()`، يربط الـ router كلًا من الـ resources الموروثة والـ resources الخاصة بالـ route نفسه بالـ component inputs المطابقة:

```angular-ts
import {Component, input, resource} from '@angular/core';
import {Routes} from '@angular/router';

interface Project {
  id: string;
  name: string;
}

interface Task {
  id: string;
  title: string;
}

const routes: Routes = [
  {
    path: 'projects/:projectId',
    resources: (ctx) => ({
      project: resource({
        params: () => ctx.params()['projectId'],
        loader: ({params: id}) => fetchProject(id),
      }),
    }),
    children: [
      {
        path: 'tasks/:taskId',
        component: TaskDetail,
        resources: (ctx) => ({
          task: resource({
            params: () => ctx.params()['taskId'],
            loader: ({params: id}) => fetchTask(id),
          }),
        }),
      },
    ],
  },
];

@Component({
  template: `
    <h1>Project: {{ project().name }}</h1>
    <h2>Task: {{ task().title }}</h2>
  `,
})
export class TaskDetail {
  // Inherited from the parent 'projects/:projectId' route
  project = input.required<Project>();

  // Bound from the route's own resource
  task = input.required<Task>();
}
```

NOTE: عندما يربط الـ router حالة (state) الـ route بالـ component inputs، تكون لأسماء الـ resources الأولوية على `data` الخاصة بالـ route (بما في ذلك القيم المحلولة) وعلى الـ path parameters والـ query parameters.

### ربط resource بـ resource سلف {#chaining-a-resource-off-an-ancestor-resource}

كثيرًا ما يحتاج الـ route الابن (child) إلى بيانات من route سلف قبل أن يتمكن من تحميل بياناته. وبدلًا من انتظار انتهاء تحميل الـ route السلف، اربط دالة `params` الخاصة بالابن بالـ resource السلف باستخدام [`chain()`](/guide/signals/resource#chaining-resources). يمرّر Angular كائن (object) سياق يحتوي على `chain` إلى كل دالة `params`:

```ts
import {Resource, resource} from '@angular/core';
import {Routes} from '@angular/router';

interface User {
  id: string;
  role: string;
}

const routes: Routes = [
  {
    path: 'user/:id',
    resources: (ctx) => ({
      user: resource({
        params: () => ctx.params()['id'],
        loader: ({params: id}) => fetchUser(id),
      }),
    }),
    children: [
      {
        path: 'details',
        component: UserDetails,
        resources: (ctx) => ({
          details: resource({
            // Retains the loading state until the inherited 'user' resource resolves
            params: ({chain}) => chain(ctx.resources()['user'] as Resource<User>).role,
            loader: ({params: role}) => fetchRoleDetails(role),
          }),
        }),
      },
    ],
  },
];
```

IMPORTANT: لا تفكّك `ctx.resources()` أو تستدعِه مباشرةً في جسم الدالة `resources` الخارجية (مثلًا `const {user} = ctx.resources()`). فلأن الـ routes الأسلاف تُهيَّأ بالتوازي ويمكنها أن تفعل ذلك بشكل غير متزامن (asynchronous)، لا تكون الـ resources الأسلاف متاحة أثناء إعداد الـ route. ويؤدي استدعاء `ctx.resources()` بشكل متزامن (synchronous) خارج سياق تفاعلي (reactive context) إلى رمي خطأ وفشل التنقل. اقرأ `ctx.resources()` دائمًا بشكل تفاعلي داخل دالة `params` الخاصة بالـ resource.

NOTE: لأن نوع (type) `ctx.resources()` هو سجلّ من `Resource<unknown>`، حوّل نوع الـ resource الموروث إلى نوع قيمته (مثل `as Resource<User>`) عند قراءته.

تنقل `chain()` أيضًا حالة (state) الـ resource السلف. فإذا حدث خطأ في السلف، حدث خطأ في الـ resource المرتبط من النوع `ResourceDependencyError`، ويلغي الـ router التنقل إذا كان ذلك الـ resource المرتبط حاجبًا. وإذا كان السلف في حالة `idle`، أصبح الـ resource المرتبط `idle`.

## الـ resources الحاجبة وغير الحاجبة {#blocking-and-non-blocking-resources}

افتراضيًا، يكون كل resource تُرجعه `resources` حاجبًا: إذ ينتظر الـ router حتى تُحمَّل البيانات بالكامل قبل تفعيل الـ route والـ component.

بالنسبة إلى الـ resource الحاجب، يربط الـ router القيمة المحلولة بالـ input الخاص بالـ component، لذا يكون نوع (type) الـ input هو `T` بدلًا من `Resource<T>`. ولا يرى الـ component حالة `loading` أبدًا لأن الـ router يحجب التنقل حتى يُحمَّل الـ resource، ولا يرى حالة `error` أبدًا لأن الـ router يلغي التنقل عند حدوث خطأ في الـ resource.

وللتعامل مع حالات التحميل (state) في واجهة المستخدم بدلًا من ذلك، غلّف الـ resource بـ `nonBlocking()`. يفعّل الـ router الـ component فورًا ويربط كائن `Resource<T>` كاملًا بالـ input الخاص بالـ component، مما يتيح لك الوصول إلى `isLoading()` و`error()` وغيرها من الـ resource signals.

```angular-ts
import {Component, input, Resource, resource} from '@angular/core';
import {Routes, nonBlocking} from '@angular/router';

const routes: Routes = [
  {
    path: 'reports',
    component: Reports,
    resources: () => ({
      reportData: nonBlocking(
        resource({
          loader: () => fetchHeavyReportData(),
        }),
      ),
    }),
  },
];

@Component({
  template: `
    @if (reportData().isLoading()) {
      <p>Loading...</p>
    } @else if (reportData().error()) {
      <p>Error loading report.</p>
    } @else if (reportData().hasValue()) {
      <report-view [data]="reportData().value()" />
    }
  `,
})
export class Reports {
  reportData = input.required<Resource<ReportData>>();
}
```

NOTE: إذا حدث خطأ في resource حاجب، يلغي الـ router التنقل ويصدر الحدث `NavigationError`. أما الـ resource المغلَّف بـ `nonBlocking()` فيُكمل التنقل ويُظهر الفشل عبر الـ signal `error()` الخاص به.

### الـ redirect من resource {#redirecting-from-a-resource}

إذا احتاج resource حاجب إلى عمل redirect للمستخدم (مثلًا عند عدم العثور على عنصر)، فارمِ `RedirectCommand` داخل محمِّل الـ resource (loader). يلغي الـ router التنقل الحالي ويعمل redirect إلى عنوان URL المحدد:

```ts
import {inject, resource} from '@angular/core';
import {RedirectCommand, Router, Routes} from '@angular/router';

const routes: Routes = [
  {
    path: 'user/:id',
    component: UserProfile,
    resources: (ctx) => {
      const router = inject(Router);

      return {
        user: resource({
          params: () => ctx.params()['id'],
          loader: async ({params: id}) => {
            const user = await fetchUser(id);
            if (!user) {
              throw new RedirectCommand(router.parseUrl('/not-found'));
            }
            return user;
          },
        }),
      };
    },
  },
];
```

## إعادة تحميل الـ resources دون إعادة التنقل {#reloading-resources-without-renavigation}

مع الـ data resolvers، تتطلب إعادة جلب البيانات تنقلًا بين الـ routes (مثلًا التنقل باستخدام `onSameUrlNavigation: 'reload'`)، وهو ما يعيد مطابقة الـ routes ويعيد تشغيل الـ guards والـ resolvers.

تدعم الـ route resources طريقتين لتحديث البيانات في مكانها:

1. **إعادة التحميل برمجيًا**: استدعِ `.reload()` على نسخة `Resource`.
2. **إعادة التحميل التفاعلية (reactive)**: حدّث signal تقرأه دالة `params` الخاصة بالـ resource، مثل signal مرشّح التطبيق أو حالته (state)، مما يعيد تشغيل المحمِّل.

لأن الـ router لا يربط بالـ input الخاص بالـ component سوى قيمة الـ resource الحاجب، اقرأ نسخة `Resource` من `ActivatedRoute` أو `ActivatedRouteSnapshot` عندما تحتاج إلى استدعاء `.reload()` أو فحص signals الحالة:

```angular-ts
import {Component, inject, input} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
  template: `
    <p>User: {{ user().name }}</p>
    <button (click)="refreshUser()">Refresh</button>
  `,
})
export class UserProfile {
  user = input.required<User>();
  private userResource = inject(ActivatedRoute).resources?.['user'];

  refreshUser() {
    // Reloads only this specific resource without renavigating the route
    this.userResource?.reload();
  }
}
```

## الحالات الانتقالية أثناء التنقلات المعلّقة {#transitional-states-during-pending-navigations}

أثناء وجود تنقل معلّق، يجمّد الـ router الـ resources التي يتيحها على `ActivatedRoute`، مما يخفي حالتي `loading` و`reloading` الوسيطتين.

إذا انتقلت من `/user/1` إلى `/user/2` وأعاد الـ router استخدام الـ component `UserProfile`، فسيستمر الـ component في عرض البيانات من `/user/1` إلى أن تجهز بيانات `/user/2`. ثم يلغي الـ router تجميد الـ resources وتنتقل واجهة المستخدم مباشرةً إلى البيانات الجديدة دون وميض تحميل.

يتيح الـ router هذه الـ resources للقراءة فقط، حتى عندما تُرجع الدالة `resources` resource قابلًا للكتابة مثل `resource()`. يمكنك قراءة signals الـ resource واستدعاء `reload()`، لكن لا يمكنك استدعاء `set()` أو `update()`. ويُرجع استدعاء `reload()` أثناء تنقل نشط أو أثناء الاستعادة بالتراجع القيمة `false` حتى لا يقاطع تتبّع الـ router للانتقال.

NOTE: لا ينطبق التجميد إلا على الـ resources التي يتيحها الـ router على `ActivatedRoute`. أما الـ resources الخام المتاحة عبر `ctx.resources()` فتعرض دائمًا حالتها (state) الآنية، وهذا ما يتيح للـ resource المرتبط أن يتفاعل مع resource سلف أثناء التنقل.

### الاستعادة بالتراجع عند الإلغاء {#rollback-recovery-on-cancellation}

إذا أُلغي تنقل (مثلًا بواسطة guard)، يعيد الـ router شجرة (tree) الحالة (state) إلى حالتها السابقة. وقد يؤدي هذا التراجع إلى عودة الـ dependencies الخاصة بـ signals الـ resource، مثل الـ route parameters، إلى قيمها السابقة.

ولأن الـ route parameters عادت إلى ما كانت عليه، فقد يُطلق الـ resource تلقائيًا تحميلًا جديدًا لجلب بيانات الـ route parameters القديمة. ولمنع وميض حالة التحميل لبيانات كانت ظاهرة بالفعل، يحتفظ الـ router بلقطة الـ resource السابقة في واجهة المستخدم إلى أن يستقر الـ resource في الحالة المتراجَع إليها.

TIP: مرّر `abortSignal` الذي يوفّره محمِّل الـ resource إلى استدعاءاتك غير المتزامنة (asynchronous) مثل `fetch`. وعندما يتراجع الـ router عن الـ route parameters أو يحلّ تنقل محلّ آخر، يُلغى الطلب (request) المعلّق بشكل نظيف: `loader: ({params: id, abortSignal}) => fetchUser(id, {signal: abortSignal})`.
