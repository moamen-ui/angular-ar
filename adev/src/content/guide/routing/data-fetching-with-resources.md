# جلب البيانات باستخدام الموارد

IMPORTANT: موارد المسارات في [معاينة للمطورين](reference/releases#developer-preview).

يتكامل الموجِّه (Router) في Angular مع إشارات Angular (signals) عبر إعداد المسار (route) `resources`. ويتيح لك ذلك جلب البيانات بشكل تفاعلي باستخدام واجهات `Resource`.

## لماذا تستخدم موارد المسارات؟ {#why-use-route-resources}

تقدّم موارد المسارات عدة مزايا مقارنةً بـ[محلِّلات البيانات](/guide/routing/data-resolvers) (data resolvers) التقليدية:

- **التنفيذ المتوازي**: تُحمَّل موارد المسارات عبر جميع المسارات المطابقة بالتزامن، لا مسارًا واحدًا في كل مرة.
- **تحميل البيانات دون حجب**: استخدم `nonBlocking()` لتفعيل المسار فورًا وعرض هياكل التحميل (loading skeletons) أو حالات واجهة المستخدم بينما تُحمَّل البيانات في الخلفية.
- **إعادة التحميل دون إعادة التنقل**: استدعِ `.reload()` على موارد منفردة أو حدّث معاملات الإشارات لتحديث البيانات دون إعادة تشغيل الحرّاس (guards) أو إعادة مطابقة المسارات.
- **جلب البيانات التفاعلي**: تتكامل الموارد مباشرةً مع إشارات Angular، فيُعاد تقييمها تلقائيًا عند تغيّر تبعيات الإشارات (dependencies)، وتوفّر إشارات حالة تفاعلية مثل `isLoading()` و`error()`.

## تفعيل موارد المسارات {#enabling-route-resources}

لتفعيل موارد المسارات، مرّر `withRouterResources()` إلى إعداد الموجِّه لديك:

```ts
import {provideRouter, withComponentInputBinding, withRouterResources} from '@angular/router';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideRouter(routes, withComponentInputBinding(), withRouterResources())],
});
```

TIP: فعّل `withComponentInputBinding()` ليتمكن الموجِّه من ربط الموارد المحلولة مباشرةً بمُدخلات المكوّن (component inputs).

## تعريف موارد المسارات {#defining-route-resources}

تعرّف الموارد على المسار باستخدام الدالة `resources`. تعمل هذه الدالة في سياق حقن (injection context)، لذا يمكنك استخدام `inject()` للوصول إلى الخدمات (services) أو عملاء API أو المخازن مباشرةً داخل تعريف المسار.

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

- إشارات المسار: `params` و`queryParams` و`fragment` و`data`.
- `resources`: إشارة تحمل الموارد الموروثة من المسارات الأسلاف. راجع [وراثة الموارد](#resource-inheritance).

### تنفيذات الموارد المدعومة {#supported-resource-implementations}

يمكن للدالة `resources` أن تُرجع أي تنفيذ لـ `Resource` في Angular، مثل `resource()` أو `rxResource()` أو مورد مخصص.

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

NOTE: يستخدم `rxResource` الخاصية `stream` بدلًا من `loader` لقبول دالة تُرجع كائنًا قابلًا للمراقبة (observable).

يمكن أيضًا أن تكون الدالة `resources` من النوع `async` وتُرجع `Promise` إذا كنت تحتاج إلى إجراء إعداد غير متزامن أو استيراد ديناميكي قبل تهيئة الموارد:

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

## تتبّع التغييرات بدقة باستخدام الإشارات {#fine-grained-change-tracking-with-signals}

يتتبّع المورد الإشارات التي تقرأها دالته `params`. اقرأ القيمة التي تحتاجها بالضبط حتى لا يعيد المورد الجلب إلا عند تغيّر تلك القيمة:

```ts
resources: (ctx) => ({
  products: resource({
    // Tracks only the 'category' query parameter
    params: () => ctx.queryParams()['category'],
    loader: ({params: category}) => fetchProducts(category),
  }),
}),
```

إن التنقل الذي يغيّر معامل استعلام (query parameter) غير ذي صلة، مثل `?sort=desc` أو `?page=2`، يترك `category` دون تغيير، ولذلك لا يعيد المورد الجلب.

TIP: اقرأ خصائص محددة، مثل `ctx.params()['id']`، بدلًا من إرجاع كائن المعاملات بأكمله، مثل `ctx.params()`. ينشئ الموجِّه كائنًا جديدًا في كل تنقل، لذا فإن إرجاع الكائن كاملًا يؤدي إلى إعادة جلب المورد حتى عندما تبقى القيم المنفردة دون تغيير.

## التنفيذ المتوازي {#parallel-execution}

تُنفَّذ محلِّلات البيانات بالتتابع من المسار الأب إلى المسار الابن. فإذا استغرق محلِّل المسار الأب 200ms، واستغرق محلِّل المسار الابن 300ms، واستغرق محلِّل المسار الحفيد 200ms، فسيكون التنقل محجوبًا لمدة 700ms.

أما موارد المسارات عبر تسلسل المسارات المطابقة فتعمل بالتزامن، لذا يكتمل التنقل نفسه في 300ms، وهو زمن أبطأ مورد. كما يبدأ فورًا، دون انتظار، إعداد الموارد التي تعتمد على بيانات من مسار سلف؛ راجع [ربط مورد بمورد سلف](#chaining-a-resource-off-an-ancestor-resource).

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

## وراثة الموارد {#resource-inheritance}

يرث كل مسار موارد المسارات الأسلاف. ويتيح Angular تلك الموارد الموروثة بصيغتين:

| API                                                               | يحتوي على                                        | السلوك                                                                                          | استخدمه من أجل                                                     |
| :---------------------------------------------------------------- | :----------------------------------------------- | :---------------------------------------------------------------------------------------------- | :----------------------------------------------------------------- |
| `ctx.resources()` داخل دالة `resources`                           | موارد الأسلاف فقط                                | الموارد الخام التي تُرجعها دوال `resources` الخاصة بالأسلاف. حالتها آنية دائمًا.               | ربط مورد بمورد سلف                                                 |
| `ActivatedRoute.resources` و`ActivatedRouteSnapshot.resources`    | موارد المسار نفسه وموارد الأسلاف                 | موارد للقراءة فقط يديرها الموجِّه. تتجمد حالتها أثناء وجود تنقل معلّق.                          | قراءة البيانات أو استدعاء `reload()` من مكوّن أو موجّه أو حارس      |

إذا عرّف مسار موردًا بالاسم نفسه لمورد سلف، فإن مورد المسار نفسه يحجب المورد الموروث.

### ربط الموارد الموروثة بمُدخلات المكوّن {#binding-inherited-resources-to-component-inputs}

مع `withComponentInputBinding()`، يربط الموجِّه كلًا من الموارد الموروثة وموارد المسار نفسه بمُدخلات المكوّن المطابقة:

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

NOTE: عندما يربط الموجِّه حالة المسار بمُدخلات المكوّن، تكون لأسماء الموارد الأولوية على `data` الخاصة بالمسار (بما في ذلك القيم المحلولة) ومعاملات المسار ومعاملات الاستعلام.

### ربط مورد بمورد سلف {#chaining-a-resource-off-an-ancestor-resource}

كثيرًا ما يحتاج المسار الابن إلى بيانات من مسار سلف قبل أن يتمكن من تحميل بياناته. وبدلًا من انتظار انتهاء تحميل المسار السلف، اربط دالة `params` الخاصة بالابن بالمورد السلف باستخدام [`chain()`](/guide/signals/resource#chaining-resources). يمرّر Angular كائن سياق يحتوي على `chain` إلى كل دالة `params`:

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

IMPORTANT: لا تفكّك `ctx.resources()` أو تستدعِه مباشرةً في جسم الدالة `resources` الخارجية (مثلًا `const {user} = ctx.resources()`). فلأن المسارات الأسلاف تُهيَّأ بالتوازي ويمكنها أن تفعل ذلك بشكل غير متزامن، لا تكون موارد الأسلاف متاحة أثناء إعداد المسار. ويؤدي استدعاء `ctx.resources()` بشكل متزامن خارج سياق تفاعلي (reactive) إلى رمي خطأ وفشل التنقل. اقرأ `ctx.resources()` دائمًا بشكل تفاعلي داخل دالة `params` الخاصة بالمورد.

NOTE: لأن نوع `ctx.resources()` هو سجلّ من `Resource<unknown>`، حوّل نوع المورد الموروث إلى نوع قيمته (مثل `as Resource<User>`) عند قراءته.

تنقل `chain()` أيضًا حالة المورد السلف. فإذا حدث خطأ في السلف، حدث خطأ في المورد المرتبط من النوع `ResourceDependencyError`، ويلغي الموجِّه التنقل إذا كان ذلك المورد المرتبط حاجبًا. وإذا كان السلف في حالة `idle`، أصبح المورد المرتبط `idle`.

## الموارد الحاجبة وغير الحاجبة {#blocking-and-non-blocking-resources}

افتراضيًا، يكون كل مورد تُرجعه `resources` حاجبًا: إذ ينتظر الموجِّه حتى تُحمَّل البيانات بالكامل قبل تفعيل المسار والمكوّن.

بالنسبة إلى المورد الحاجب، يربط الموجِّه القيمة المحلولة بمُدخل المكوّن، لذا يكون نوع المُدخل `T` بدلًا من `Resource<T>`. ولا يرى المكوّن حالة `loading` أبدًا لأن الموجِّه يحجب التنقل حتى يُحمَّل المورد، ولا يرى حالة `error` أبدًا لأن الموجِّه يلغي التنقل عند حدوث خطأ في المورد.

وللتعامل مع حالات التحميل في واجهة المستخدم بدلًا من ذلك، غلّف المورد بـ `nonBlocking()`. يفعّل الموجِّه المكوّن فورًا ويربط كائن `Resource<T>` كاملًا بمُدخل المكوّن، مما يتيح لك الوصول إلى `isLoading()` و`error()` وغيرها من إشارات المورد.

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

NOTE: إذا حدث خطأ في مورد حاجب، يلغي الموجِّه التنقل ويصدر حدث `NavigationError`. أما المورد المغلَّف بـ `nonBlocking()` فيُكمل التنقل ويُظهر الفشل عبر إشارته `error()`.

### إعادة التوجيه من مورد {#redirecting-from-a-resource}

إذا احتاج مورد حاجب إلى إعادة توجيه المستخدم (مثلًا عند عدم العثور على عنصر)، فارمِ `RedirectCommand` داخل محمِّل المورد (loader). يلغي الموجِّه التنقل الحالي ويعيد التوجيه إلى عنوان URL المحدد:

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

## إعادة تحميل الموارد دون إعادة التنقل {#reloading-resources-without-renavigation}

مع محلِّلات البيانات، تتطلب إعادة جلب البيانات تنقلًا بين المسارات (مثلًا التنقل باستخدام `onSameUrlNavigation: 'reload'`)، وهو ما يعيد مطابقة المسارات ويعيد تشغيل الحرّاس والمحلِّلات.

تدعم موارد المسارات طريقتين لتحديث البيانات في مكانها:

1. **إعادة التحميل برمجيًا**: استدعِ `.reload()` على نسخة (instance) `Resource`.
2. **إعادة التحميل التفاعلية**: حدّث إشارة تقرأها دالة `params` الخاصة بالمورد، مثل إشارة مرشّح التطبيق أو حالته، مما يعيد تشغيل المحمِّل.

لأن الموجِّه لا يربط بمُدخل المكوّن سوى قيمة المورد الحاجب، اقرأ نسخة `Resource` من `ActivatedRoute` أو `ActivatedRouteSnapshot` عندما تحتاج إلى استدعاء `.reload()` أو فحص إشارات الحالة:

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

أثناء وجود تنقل معلّق، يجمّد الموجِّه الموارد التي يتيحها على `ActivatedRoute`، مما يخفي حالتي `loading` و`reloading` الوسيطتين.

إذا انتقلت من `/user/1` إلى `/user/2` وأعاد الموجِّه استخدام المكوّن `UserProfile`، فسيستمر المكوّن في عرض البيانات من `/user/1` إلى أن تجهز بيانات `/user/2`. ثم يلغي الموجِّه تجميد الموارد وتنتقل واجهة المستخدم مباشرةً إلى البيانات الجديدة دون وميض تحميل.

يتيح الموجِّه هذه الموارد للقراءة فقط، حتى عندما تُرجع الدالة `resources` موردًا قابلًا للكتابة مثل `resource()`. يمكنك قراءة إشارات المورد واستدعاء `reload()`، لكن لا يمكنك استدعاء `set()` أو `update()`. ويُرجع استدعاء `reload()` أثناء تنقل نشط أو أثناء الاستعادة بالتراجع القيمة `false` حتى لا يقاطع تتبّع الموجِّه للانتقال.

NOTE: لا ينطبق التجميد إلا على الموارد التي يتيحها الموجِّه على `ActivatedRoute`. أما الموارد الخام المتاحة عبر `ctx.resources()` فتعرض دائمًا حالتها الآنية، وهذا ما يتيح للمورد المرتبط أن يتفاعل مع مورد سلف أثناء التنقل.

### الاستعادة بالتراجع عند الإلغاء {#rollback-recovery-on-cancellation}

إذا أُلغي تنقل (مثلًا بواسطة حارس)، يعيد الموجِّه شجرة الحالة إلى حالتها السابقة. وقد يؤدي هذا التراجع إلى عودة تبعيات إشارات المورد، مثل معاملات المسار، إلى قيمها السابقة.

ولأن المعاملات عادت إلى ما كانت عليه، فقد يبدأ المورد تلقائيًا تحميلًا جديدًا لجلب بيانات المعاملات القديمة. ولمنع وميض حالة التحميل لبيانات كانت ظاهرة بالفعل، يحتفظ الموجِّه بلقطة المورد السابقة في واجهة المستخدم إلى أن يستقر المورد في الحالة المتراجَع إليها.

TIP: مرّر `abortSignal` الذي يوفّره محمِّل المورد إلى استدعاءاتك غير المتزامنة (مثل `fetch`). وعندما يتراجع الموجِّه عن المعاملات أو يحلّ تنقل محلّ آخر، يُلغى الطلب المعلّق بشكل نظيف: `loader: ({params: id, abortSignal}) => fetchUser(id, {signal: abortSignal})`.
