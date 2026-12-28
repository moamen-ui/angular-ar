# عرض المسارات باستخدام المنافذ

الموجّه (directive) `RouterOutlet` عنصر نائب يحدد الموقع الذي ينبغي أن يعرض فيه الموجِّه (Router) المكوّن (component) الخاص بعنوان URL الحالي.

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

في هذا المثال، إذا كانت المسارات التالية معرّفة في تطبيق ما:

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

عند عرض مسار، يبقى العنصر `<router-outlet>` موجودًا في DOM بوصفه نقطة مرجعية لعمليات التنقل اللاحقة. ويُدرج Angular المحتوى الموجَّه بعد عنصر المنفذ مباشرة بوصفه عنصرًا شقيقًا له.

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

## تداخل المسارات باستخدام المسارات الفرعية {#nesting-routes-with-child-routes}

مع ازدياد تعقيد تطبيقك، قد ترغب في إنشاء مسارات نسبية إلى مكوّن غير مكوّنك الجذري. ويتيح لك ذلك إنشاء تجارب لا يتغير فيها سوى جزء من التطبيق عند تغيّر عنوان URL، بدلًا من أن يشعر المستخدمون بأن الصفحة كلها قد أُعيد تحميلها.

تسمى هذه الأنواع من المسارات المتداخلة المسارات الفرعية. وهذا يعني أنك تضيف `<router-outlet>` ثانيًا إلى تطبيقك، لأنه يأتي إضافةً إلى `<router-outlet>` الموجود في AppComponent.

في هذا المثال، سيعرض المكوّن `Settings` اللوحة المطلوبة بناءً على ما يختاره المستخدم. ومن الأمور المميزة التي ستلاحظها في المسارات الفرعية أن المكوّن كثيرًا ما يحتوي على `<nav>` و`<router-outlet>` خاصين به.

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

المسار الفرعي كأي مسار آخر، إذ يحتاج إلى `path` و`component` معًا. والفرق الوحيد أنك تضع المسارات الفرعية في مصفوفة children داخل المسار الأب.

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

بمجرد إعداد كل من `routes` و`<router-outlet>` إعدادًا صحيحًا، يصبح تطبيقك مستخدمًا للمسارات المتداخلة!

## المسارات الثانوية باستخدام المنافذ المسمّاة {#secondary-routes-with-named-outlets}

قد تحتوي الصفحات على عدة منافذ (outlets)، ويمكنك إعطاء اسم لكل منفذ لتحديد المحتوى الذي ينتمي إلى كل منها.

```angular-html
<app-header />
<router-outlet />
<router-outlet name="read-more" />
<router-outlet name="additional-actions" />
<app-footer />
```

يجب أن يكون لكل منفذ اسم فريد. ويمكنك ربط الاسم بقيمة. وعندما تتغير القيمة، يدمّر المنفذ مكوّنه الحالي ويعرض المسار الخاص بالاسم الجديد، إن وُجد مسار مطابق. والاسم الافتراضي هو `'primary'`.

يطابق Angular اسم المنفذ مع خاصية `outlet` المعرّفة في كل مسار:

```ts
{
  path: 'user/:id',
  component: UserDetails,
  outlet: 'additional-actions'
}
```

## أحداث دورة حياة المنفذ {#outlet-lifecycle-events}

هناك أربعة أحداث لدورة الحياة يمكن لمنفذ الموجِّه أن يُصدرها:

| الحدث        | الوصف                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| `activate`   | عند إنشاء نسخة (instance) من مكوّن جديد                                  |
| `deactivate` | عند تدمير مكوّن                                                          |
| `attach`     | عندما تطلب `RouteReuseStrategy` من المنفذ إرفاق الشجرة الفرعية           |
| `detach`     | عندما تطلب `RouteReuseStrategy` من المنفذ فصل الشجرة الفرعية             |

يمكنك إضافة مستمعي الأحداث باستخدام صياغة ربط الأحداث القياسية:

```angular-html
<router-outlet
  (activate)="onActivate($event)"
  (deactivate)="onDeactivate($event)"
  (attach)="onAttach($event)"
  (detach)="onDetach($event)"
/>
```

اطّلع على [توثيق API الخاص بـ RouterOutlet](/api/router/RouterOutlet?tab=api) إذا أردت معرفة المزيد.

## تمرير بيانات سياقية إلى المكوّنات الموجَّهة {#passing-contextual-data-to-routed-components}

كثيرًا ما يتطلب تمرير بيانات سياقية إلى المكوّنات الموجَّهة حالة عامة أو إعدادات مسارات معقدة. ولتسهيل ذلك، يدعم كل `RouterOutlet` المُدخل (input) `routerOutletData`. ويمكن للمكوّنات الموجَّهة وأبنائها قراءة هذه البيانات على شكل إشارة (signal) باستخدام رمز الحقن `ROUTER_OUTLET_DATA`، مما يسمح بإعداد خاص بكل منفذ دون تعديل تعريفات المسارات.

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

يمكن للمكوّن الموجَّه حقن بيانات المنفذ المقدَّمة باستخدام `ROUTER_OUTLET_DATA`:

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

عندما يفعّل Angular المكوّن `Stats` في ذلك المنفذ، فإنه يتلقى `{ layout: 'sidebar' }` بوصفها بيانات محقونة.

NOTE: عندما لا يُضبط المُدخل `routerOutletData`، تكون قيمة الإشارة المحقونة `undefined` افتراضيًا.

---

## الخطوات التالية {#next-steps}

تعرّف على كيفية [الانتقال إلى المسارات](/guide/routing/navigate-to-routes) باستخدام موجِّه Angular.
