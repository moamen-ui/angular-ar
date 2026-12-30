# عرض الـ routes باستخدام الـ outlets

الـ directive `RouterOutlet` عنصر نائب يحدد الموقع الذي ينبغي أن يعرض فيه الـ router الـ component الخاص بعنوان URL الحالي.

```html
<app-header />
<!-- Angular inserts your route content here -->
<router-outlet />
<app-footer />
```

```ts
import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

في هذا المثال، إذا كانت الـ routes التالية معرّفة في تطبيق ما:

```ts
import {Routes} from '@angular/router';
import {Home} from './home';
import {Products} from './products';

const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home Page',
  },
  {
    path: 'products',
    component: Products,
    title: 'Our Products',
  },
];
```

عندما يزور المستخدم `/products`، يعرض Angular ما يلي:

```angular-html
<app-header />
<app-products />
<app-footer />
```

وإذا عاد المستخدم إلى الصفحة الرئيسية، فإن Angular يعرض:

```angular-html
<app-header />
<app-home />
<app-footer />
```

عند عرض route، يبقى العنصر `<router-outlet>` موجودًا في الـ DOM بوصفه نقطة مرجعية لعمليات التنقل اللاحقة. ويُدرج Angular المحتوى الذي يعرضه الـ route بعد عنصر (element) الـ outlet مباشرة بوصفه عنصرًا شقيقًا له.

```angular-html
<!-- Contents of the component's template -->
<app-header />
<router-outlet />
<app-footer />
```

```angular-html
<!-- Content rendered on the page when the user visits /admin -->
<app-header />
<router-outlet />
<app-admin-page />
<app-footer />
```

## تداخل الـ routes باستخدام الـ routes الأبناء {#nesting-routes-with-child-routes}

مع ازدياد تعقيد تطبيقك، قد ترغب في إنشاء routes نسبية إلى component غير الـ root component. ويتيح لك ذلك إنشاء تجارب لا يتغير فيها سوى جزء من التطبيق عند تغيّر عنوان URL، بدلًا من أن يشعر المستخدمون بأن الصفحة كلها قد أُعيد تحميلها.

تسمى هذه الأنواع من الـ routes المتداخلة (nested) الـ routes الأبناء (child). وهذا يعني أنك تضيف `<router-outlet>` ثانيًا إلى تطبيقك، لأنه يأتي إضافةً إلى `<router-outlet>` الموجود في AppComponent.

في هذا المثال، سيعرض الـ component `Settings` اللوحة المطلوبة بناءً على ما يختاره المستخدم. ومن الأمور المميزة التي ستلاحظها في الـ routes الأبناء أن الـ component كثيرًا ما يحتوي على `<nav>` و`<router-outlet>` خاصين به.

```angular-html
<h1>Settings</h1>
<nav>
  <ul>
    <li><a routerLink="profile">Profile</a></li>
    <li><a routerLink="security">Security</a></li>
  </ul>
</nav>
<router-outlet />
```

الـ route الابن كأي route آخر، إذ يحتاج إلى `path` و`component` معًا. والفرق الوحيد أنك تضع الـ routes الأبناء في مصفوفة (array) children داخل الـ route الأب (parent).

```ts
const routes: Routes = [
  {
    path: 'settings',
    component: Settings, // this is the component with the <router-outlet> in the template
    children: [
      {
        path: 'profile', // child route path
        component: Profile, // child route component that the router renders
      },
      {
        path: 'security',
        component: Security, // another child route component that the router renders
      },
    ],
  },
];
```

بمجرد إعداد كل من `routes` و`<router-outlet>` إعدادًا صحيحًا، يصبح تطبيقك مستخدمًا للـ routes المتداخلة!

## الـ routes الثانوية باستخدام الـ outlets المسمّاة {#secondary-routes-with-named-outlets}

قد تحتوي الصفحات على عدة outlets، ويمكنك إعطاء اسم لكل outlet لتحديد المحتوى الذي ينتمي إلى كل منها.

```angular-html
<app-header />
<router-outlet />
<router-outlet name="read-more" />
<router-outlet name="additional-actions" />
<app-footer />
```

يجب أن يكون لكل outlet اسم فريد. ويمكنك ربط الاسم بقيمة. وعندما تتغير القيمة، يدمّر الـ outlet الـ component الحالي ويعرض الـ route الخاص بالاسم الجديد، إن وُجد route مطابق. والاسم الافتراضي هو `'primary'`.

يطابق Angular اسم الـ outlet مع خاصية `outlet` المعرّفة في كل route:

```ts
{
  path: 'user/:id',
  component: UserDetails,
  outlet: 'additional-actions'
}
```

## أحداث دورة حياة الـ outlet {#outlet-lifecycle-events}

هناك أربعة أحداث (event) لدورة الحياة (lifecycle) يمكن لـ router outlet أن يُصدرها:

| الحدث        | الوصف                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| `activate`   | عند إنشاء نسخة من component جديد                                  |
| `deactivate` | عند تدمير component                                                          |
| `attach`     | عندما تطلب `RouteReuseStrategy` من الـ outlet إرفاق الشجرة الفرعية           |
| `detach`     | عندما تطلب `RouteReuseStrategy` من الـ outlet فصل الشجرة الفرعية             |

يمكنك إضافة مستمعي الأحداث (event listener) باستخدام صياغة (syntax) الـ event binding القياسية:

```angular-html
<router-outlet
  (activate)="onActivate($event)"
  (deactivate)="onDeactivate($event)"
  (attach)="onAttach($event)"
  (detach)="onDetach($event)"
/>
```

اطّلع على [توثيق الـ API الخاص بـ RouterOutlet](/api/router/RouterOutlet?tab=api) إذا أردت معرفة المزيد.

## تمرير بيانات سياقية إلى الـ components التي تعرضها الـ routes {#passing-contextual-data-to-routed-components}

كثيرًا ما يتطلب تمرير بيانات سياقية إلى الـ components التي تعرضها الـ routes حالة (state) عامة أو إعدادات routes معقدة. ولتسهيل ذلك، يدعم كل `RouterOutlet` الـ input `routerOutletData`. ويمكن للـ components التي تعرضها الـ routes وللـ components الأبناء (child) لها قراءة هذه البيانات على شكل signal باستخدام الـ injection token `ROUTER_OUTLET_DATA`، مما يسمح بإعداد خاص بكل outlet دون تعديل تعريفات الـ routes.

```angular-ts
import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet],
  template: `
    <h2>Dashboard</h2>
    <router-outlet [routerOutletData]="{layout: 'sidebar'}" />
  `,
})
export class Dashboard {}
```

يمكن للـ component الذي يعرضه الـ route حقن بيانات الـ outlet المقدَّمة باستخدام `ROUTER_OUTLET_DATA`:

```angular-ts
import {Component, inject, Signal} from '@angular/core';
import {ROUTER_OUTLET_DATA} from '@angular/router';

@Component({
  selector: 'app-stats',
  template: `<p>Stats view (layout: {{ outletData().layout }})</p>`,
})
export class Stats {
  outletData = inject(ROUTER_OUTLET_DATA) as Signal<{layout: string}>;
}
```

عندما يفعّل Angular الـ component `Stats` في ذلك الـ outlet، فإنه يتلقى `{ layout: 'sidebar' }` بوصفها بيانات محقونة.

NOTE: عندما لا يُضبط الـ input `routerOutletData`، تكون قيمة الـ signal المحقون `undefined` افتراضيًا.

---

## الخطوات التالية {#next-steps}

تعرّف على كيفية [الانتقال إلى الـ routes](/guide/routing/navigate-to-routes) باستخدام الـ router في Angular.
