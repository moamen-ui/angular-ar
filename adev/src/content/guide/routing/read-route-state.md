# قراءة حالة المسار

يتيح لك موجِّه Angular (Angular Router) قراءة المعلومات المرتبطة بمسار (route) واستخدامها لإنشاء مكوّنات (components) متجاوبة ومدركة للسياق.

## الحصول على معلومات عن المسار الحالي باستخدام ActivatedRoute {#get-information-about-the-current-route-with-activatedroute}

`ActivatedRoute` خدمة (service) من `@angular/router` توفر جميع المعلومات المرتبطة بالمسار الحالي.

```angular-ts
import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-product',
})
export class Product {
  private activatedRoute = inject(ActivatedRoute);

  constructor() {
    console.log(this.activatedRoute);
  }
}
```

يمكن لـ `ActivatedRoute` أن يوفر معلومات متنوعة عن المسار. ومن الخصائص الشائعة:

| الخاصية       | التفاصيل                                                                                                                          |
| :------------ | :-------------------------------------------------------------------------------------------------------------------------------- |
| `url`         | كائن قابل للمراقبة (observable) من النوع `Observable` للمسارات النصية الخاصة بالمسار، ممثَّلة على شكل مصفوفة من كائنات `UrlSegment` لكل جزء من المسار النصي. |
| `data`        | كائن `Observable` يحتوي على الكائن `data` المقدَّم للمسار. ويحتوي أيضًا على أي قيم محلولة من حارس حلّ البيانات (resolve guard).          |
| `params`      | كائن `Observable` يحتوي على المعاملات المطلوبة والاختيارية الخاصة بالمسار.                                                        |
| `queryParams` | كائن `Observable` يحتوي على معاملات الاستعلام المتاحة لجميع المسارات.                                                             |
| `resources`   | سجل اختياري من نسخ (instances) `Resource` المخصصة للقراءة فقط، المعرَّفة على المسار أو التي يرثها المسار (يتطلب `withRouterResources()`). |

اطّلع على [توثيق API الخاص بـ `ActivatedRoute`](/api/router/ActivatedRoute) للحصول على قائمة كاملة بما يمكنك الوصول إليه داخل المسار.

## فهم لقطات المسار {#understanding-route-snapshots}

التنقلات بين الصفحات أحداث تقع عبر الزمن، ويمكنك الوصول إلى حالة الموجِّه (Router) في وقت معين بالحصول على لقطة للمسار (route snapshot).

تحتوي لقطات المسار على معلومات أساسية عن المسار، تشمل معاملاته وبياناته ومساراته الفرعية. كما أن اللقطات ثابتة ولا تعكس التغييرات المستقبلية.

إليك مثالًا على كيفية الوصول إلى لقطة المسار:

```angular-ts
import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component(/* ... */)
export class UserProfile {
  readonly userId: string | null;
  private route = inject(ActivatedRoute);

  constructor() {
    // Example URL: https://www.angular.dev/users/123?role=admin&status=active#contact

    // Access route parameters from snapshot
    this.userId = this.route.snapshot.paramMap.get('id');

    // Access multiple route elements
    const snapshot = this.route.snapshot;
    console.log({
      url: snapshot.url, // Array of UrlSegments matched by this route
      // Route parameters object: {id: '123'}
      params: snapshot.params,
      // Query parameters object: {role: 'admin', status: 'active'}
      queryParams: snapshot.queryParams, // Query parameters
    });
  }
}
```

اطّلع على [توثيق API الخاص بـ `ActivatedRoute`](/api/router/ActivatedRoute) و[توثيق API الخاص بـ `ActivatedRouteSnapshot`](/api/router/ActivatedRouteSnapshot) للحصول على قائمة كاملة بجميع الخصائص التي يمكنك الوصول إليها.

## قراءة المعاملات في المسار {#reading-parameters-on-a-route}

يوجد نوعان من المعاملات يمكن للمطورين الاستفادة منهما في المسار: معاملات المسار ومعاملات الاستعلام.

### معاملات المسار {#route-parameters}

تتيح لك معاملات المسار (route parameters) تمرير البيانات إلى مكوّن عبر عنوان URL. ويفيد ذلك عندما تريد عرض محتوى محدد استنادًا إلى معرّف في عنوان URL، مثل معرّف المستخدم أو معرّف المنتج.

يمكنك [تعريف معاملات المسار](/guide/routing/define-routes#define-url-paths-with-route-parameters) بوضع نقطتين رأسيتين (`:`) قبل اسم المعامل.

```angular-ts
import {Routes} from '@angular/router';
import {Product} from './product';

const routes: Routes = [{path: 'product/:id', component: Product}];
```

يمكنك الوصول إلى المعاملات بالاشتراك (subscribe) في `route.params`.

```angular-ts
import {Component, inject, signal} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-product-detail',
  template: `<h1>Product Details: {{ productId() }}</h1>`,
})
export class ProductDetail {
  productId = signal('');
  private activatedRoute = inject(ActivatedRoute);

  constructor() {
    // Access route parameters
    this.activatedRoute.params.subscribe((params) => {
      this.productId.set(params['id']);
    });
  }
}
```

### معاملات الاستعلام {#query-parameters}

توفر [معاملات الاستعلام](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) (query parameters) طريقة مرنة لتمرير بيانات اختيارية عبر عناوين URL دون التأثير في بنية المسار. وعلى خلاف معاملات المسار، يمكن لمعاملات الاستعلام أن تستمر عبر أحداث التنقل، وهي مثالية للتعامل مع التصفية والترتيب وتقسيم الصفحات وعناصر واجهة المستخدم الأخرى التي تحتفظ بحالة.

```angular-ts
// Single parameter structure
// /products?category=electronics
router.navigate(['/products'], {
  queryParams: {category: 'electronics'},
});

// Multiple parameters
// /products?category=electronics&sort=price&page=1
router.navigate(['/products'], {
  queryParams: {
    category: 'electronics',
    sort: 'price',
    page: 1,
  },
});
```

يمكنك الوصول إلى معاملات الاستعلام باستخدام `route.queryParams`.

إليك مثالًا على `ProductList` يحدّث معاملات الاستعلام التي تؤثر في طريقة عرضه لقائمة المنتجات:

```angular-ts
import {Component, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-product-list',
  template: `
    <div>
      <select (change)="updateSort($event)">
        <option value="price">Price</option>
        <option value="name">Name</option>
      </select>
      <!-- Products list -->
    </div>
  `,
})
export class ProductList {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  constructor() {
    // Access query parameters reactively
    this.route.queryParams.subscribe((params) => {
      const sort = params['sort'] || 'price';
      const page = Number(params['page']) || 1;
      this.loadProducts(sort, page);
    });
  }

  updateSort(event: Event) {
    const sort = (event.target as HTMLSelectElement).value;
    // Update URL with new query parameter
    this.router.navigate([], {
      queryParams: {sort},
      queryParamsHandling: 'merge', // Preserve other query parameters
    });
  }
}
```

في هذا المثال، يمكن للمستخدمين استخدام عنصر select لترتيب قائمة المنتجات حسب الاسم أو السعر. يحدّث معالج التغيير المرتبط معاملات الاستعلام في عنوان URL، مما يطلق بدوره حدث تغيير يمكنه قراءة معاملات الاستعلام المحدَّثة وتحديث قائمة المنتجات.

لمزيد من المعلومات، اطّلع على [التوثيق الرسمي الخاص بـ QueryParamsHandling](/api/router/QueryParamsHandling).

### معاملات المصفوفة {#matrix-parameters}

معاملات المصفوفة (matrix parameters) معاملات اختيارية تنتمي إلى مقطع محدد من عنوان URL، بدلًا من أن تنطبق على المسار كله. وعلى خلاف معاملات الاستعلام التي تظهر بعد `?` وتنطبق على نحو عام، تستخدم معاملات المصفوفة الفاصلة المنقوطة (`;`) ويقتصر نطاقها على مقاطع المسار الفردية.

تفيد معاملات المصفوفة عندما تحتاج إلى تمرير بيانات مساعدة إلى مقطع محدد من المسار دون التأثير في تعريف المسار أو سلوك المطابقة. وكمعاملات الاستعلام، لا تحتاج إلى تعريفها في إعداد المسارات.

```ts
// URL format: /path;key=value
// Multiple parameters: /path;key1=value1;key2=value2

// Navigate with matrix parameters
this.router.navigate(['/awesome-products', {view: 'grid', filter: 'new'}]);
// Results in URL: /awesome-products;view=grid;filter=new
```

**استخدام ActivatedRoute**

```ts
import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component(/* ... */)
export class AwesomeProducts {
  private route = inject(ActivatedRoute);

  constructor() {
    // Access matrix parameters via params
    this.route.params.subscribe((params) => {
      const view = params['view']; // e.g., 'grid'
      const filter = params['filter']; // e.g., 'new'
    });
  }
}
```

NOTE: بديلًا عن استخدام `ActivatedRoute`، تُربَط معاملات المصفوفة أيضًا بمُدخلات المكوّن (component inputs) عند استخدام `withComponentInputBinding`.

## اكتشاف المسار النشط الحالي باستخدام RouterLinkActive {#detect-active-current-route-with-routerlinkactive}

يمكنك استخدام الموجّه (directive) `RouterLinkActive` لتنسيق عناصر التنقل ديناميكيًا استنادًا إلى المسار النشط الحالي. وهذا شائع في عناصر التنقل لإعلام المستخدمين بالمسار النشط.

```angular-html
<nav>
  <a
    class="button"
    routerLink="/about"
    routerLinkActive="active-button"
    ariaCurrentWhenActive="page"
  >
    About
  </a>
  |
  <a
    class="button"
    routerLink="/settings"
    routerLinkActive="active-button"
    ariaCurrentWhenActive="page"
  >
    Settings
  </a>
</nav>
```

في هذا المثال، سيطبّق موجِّه Angular صنف CSS `active-button` على الرابط الصحيح، ويضبط `ariaCurrentWhenActive` على `page` عندما يطابق عنوان URL قيمة `routerLink` المقابلة.

إذا احتجت إلى إضافة أصناف CSS متعددة إلى العنصر، فيمكنك استخدام سلسلة نصية مفصولة بمسافات أو مصفوفة:

```angular-html
<!-- Space-separated string syntax -->
<a routerLink="/user/bob" routerLinkActive="class1 class2">Bob</a>

<!-- Array syntax -->
<a routerLink="/user/bob" [routerLinkActive]="['class1', 'class2']">Bob</a>
```

لا يؤدي ضبط `routerLinkActive` وحده إلى ضبط `aria-current`. اضبط المُدخل `ariaCurrentWhenActive`، كما في المثال أعلاه، حتى يتمكن المستخدمون ضعاف البصر (الذين قد لا يدركون التنسيق المختلف المطبَّق) من تمييز الرابط النشط أيضًا.

### استراتيجية مطابقة المسارات {#route-matching-strategy}

افتراضيًا، يعدّ `RouterLinkActive` أي سلف في المسار تطابقًا.

```angular-html
<a [routerLink]="['/user/jane']" routerLinkActive="active-link"> User </a>
<a [routerLink]="['/user/jane/role/admin']" routerLinkActive="active-link"> Role </a>
```

عندما يزور المستخدم `/user/jane/role/admin`، سيحمل كلا الرابطين صنف CSS `active-link`.

### تطبيق RouterLinkActive على التطابق التام للمسار فقط {#only-apply-routerlinkactive-on-exact-route-matches}

إذا أردت تطبيق صنف CSS عند التطابق التام فقط، فعليك أن تزوّد الموجّه `routerLinkActiveOptions` بكائن إعداد يحتوي على القيمة `exact: true`.

```angular-html
<a
  [routerLink]="['/user/jane']"
  routerLinkActive="active-link"
  [routerLinkActiveOptions]="{exact: true}"
>
  User
</a>
<a
  [routerLink]="['/user/jane/role/admin']"
  routerLinkActive="active-link"
  [routerLinkActiveOptions]="{exact: true}"
>
  Role
</a>
```

إذا أردت دقة أكبر في كيفية مطابقة المسار، فمن الجدير بالذكر أن `exact: true` هي في الواقع صياغة مختصرة (syntactic sugar) للمجموعة الكاملة من خيارات المطابقة:

```angular-ts
// `exact: true` is equivalent to
{
  paths: 'exact',
  fragment: 'ignored',
  matrixParams: 'ignored',
  queryParams: 'exact',
}

// `exact: false` is equivalent
{
  paths: 'subset',
  fragment: 'ignored',
  matrixParams: 'ignored',
  queryParams: 'subset',
}
```

لمزيد من المعلومات، اطّلع على التوثيق الرسمي لـ [isActiveMatchOptions](/api/router/IsActiveMatchOptions).

### تطبيق RouterLinkActive على عنصر سلف {#apply-routerlinkactive-to-an-ancestor}

يمكن أيضًا تطبيق الموجّه RouterLinkActive على عنصر سلف، ليتمكن المطورون من تنسيق العناصر كما يريدون.

```angular-html
<div routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}">
  <a routerLink="/user/jim">Jim</a>
  <a routerLink="/user/bob">Bob</a>
</div>
```

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ RouterLinkActive](/api/router/RouterLinkActive).

## التحقق مما إذا كان عنوان URL نشطًا {#check-if-a-url-is-active}

تُرجع الدالة `isActive` إشارة محسوبة (computed signal) تتتبّع ما إذا كان عنوان URL معين نشطًا حاليًا في الموجِّه. وتتحدّث الإشارة تلقائيًا مع تغيّر حالة الموجِّه.

```angular-ts
import {Component, inject} from '@angular/core';
import {isActive, Router} from '@angular/router';

@Component({
  template: `
    <div [class.active]="isSettingsActive()">
      <h2>Settings</h2>
    </div>
  `,
})
export class Panel {
  private router = inject(Router);

  isSettingsActive = isActive('/settings', this.router, {
    paths: 'subset',
    queryParams: 'ignored',
    fragment: 'ignored',
    matrixParams: 'ignored',
  });
}
```
