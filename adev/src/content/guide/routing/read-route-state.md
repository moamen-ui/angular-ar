# قراءة حالة الـ route

يتيح لك الـ router في Angular قراءة المعلومات المرتبطة بـ route واستخدامها لإنشاء components متجاوبة ومدركة للسياق.

## الحصول على معلومات عن الـ route الحالي باستخدام ActivatedRoute {#get-information-about-the-current-route-with-activatedroute}

يوفر الـ service `ActivatedRoute` من `@angular/router` جميع المعلومات المرتبطة بالـ route الحالي.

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

يمكن لـ `ActivatedRoute` أن يوفر معلومات متنوعة عن الـ route. ومن الخصائص (property) الشائعة:

| الخاصية       | التفاصيل                                                                                                                          |
| :------------ | :-------------------------------------------------------------------------------------------------------------------------------- |
| `url`         | `Observable` للمسارات النصية الخاصة بالـ route، ممثَّلة على شكل مصفوفة (array) من كائنات (object) `UrlSegment` لكل جزء من المسار النصي. |
| `data`        | `Observable` يحتوي على الكائن `data` المقدَّم للـ route. ويحتوي أيضًا على أي قيم محلولة من الـ resolve guard.          |
| `params`      | `Observable` يحتوي على المعاملات المطلوبة والاختيارية الخاصة بالـ route.                                                        |
| `queryParams` | `Observable` يحتوي على الـ query parameters المتاحة لجميع الـ routes.                                                             |
| `resources`   | سجل اختياري من نسخ `Resource` المخصصة للقراءة فقط، المعرَّفة على الـ route أو التي يرثها الـ route (يتطلب `withRouterResources()`). |

اطّلع على [توثيق الـ API الخاص بـ `ActivatedRoute`](/api/router/ActivatedRoute) للحصول على قائمة كاملة بما يمكنك الوصول إليه داخل الـ route.

## فهم لقطات الـ route {#understanding-route-snapshots}

التنقلات بين الصفحات أحداث (event) تقع عبر الزمن، ويمكنك الوصول إلى حالة (state) الـ router في وقت معين بالحصول على لقطة للـ route (route snapshot).

تحتوي لقطات الـ route على معلومات أساسية عن الـ route، تشمل معاملاته (parameter) وبياناته والـ routes الأبناء (child) الخاصة به. كما أن اللقطات ثابتة (static) ولا تعكس التغييرات المستقبلية.

إليك مثالًا على كيفية الوصول إلى لقطة الـ route:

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

اطّلع على [توثيق الـ API الخاص بـ `ActivatedRoute`](/api/router/ActivatedRoute) و[توثيق الـ API الخاص بـ `ActivatedRouteSnapshot`](/api/router/ActivatedRouteSnapshot) للحصول على قائمة كاملة بجميع الخصائص (property) التي يمكنك الوصول إليها.

## قراءة المعاملات في الـ route {#reading-parameters-on-a-route}

يوجد نوعان من المعاملات (parameter) يمكن للمطورين الاستفادة منهما في الـ route: الـ route parameters والـ query parameters.

### الـ route parameters {#route-parameters}

تتيح لك الـ route parameters تمرير البيانات إلى component عبر عنوان URL. ويفيد ذلك عندما تريد عرض محتوى محدد استنادًا إلى معرّف في عنوان URL، مثل معرّف المستخدم أو معرّف المنتج.

يمكنك [تعريف الـ route parameters](/guide/routing/define-routes#define-url-paths-with-route-parameters) بوضع نقطتين رأسيتين (`:`) قبل اسم المعامل (parameter).

```angular-ts
import {Routes} from '@angular/router';
import {Product} from './product';

const routes: Routes = [{path: 'product/:id', component: Product}];
```

يمكنك الوصول إلى المعاملات بعمل subscribe في `route.params`.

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

### الـ query parameters {#query-parameters}

توفر [الـ query parameters](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) طريقة مرنة لتمرير بيانات اختيارية عبر عناوين URL دون التأثير في بنية الـ route. وعلى خلاف الـ route parameters، يمكن للـ query parameters أن تستمر عبر أحداث (event) التنقل، وهي مثالية للتعامل مع التصفية والترتيب وتقسيم الصفحات وعناصر (element) واجهة المستخدم الأخرى التي تحتفظ بحالة (state).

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

يمكنك الوصول إلى الـ query parameters باستخدام `route.queryParams`.

إليك مثالًا على `ProductList` يحدّث الـ query parameters التي تؤثر في طريقة عرضه لقائمة المنتجات:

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

في هذا المثال، يمكن للمستخدمين استخدام عنصر select لترتيب قائمة المنتجات حسب الاسم أو السعر. يحدّث معالج (handler) التغيير المرتبط الـ query parameters في عنوان URL، مما يطلق بدوره حدث تغيير يمكنه قراءة الـ query parameters المحدَّثة وتحديث قائمة المنتجات.

لمزيد من المعلومات، اطّلع على [التوثيق الرسمي الخاص بـ QueryParamsHandling](/api/router/QueryParamsHandling).

### الـ matrix parameters {#matrix-parameters}

تُعد الـ matrix parameters معاملات (parameter) اختيارية تنتمي إلى مقطع محدد من عنوان URL، بدلًا من أن تنطبق على الـ route كله. وعلى خلاف الـ query parameters التي تظهر بعد `?` وتنطبق على نحو عام، تستخدم الـ matrix parameters الفاصلة المنقوطة (`;`) ويقتصر نطاقها على مقاطع المسار الفردية.

تفيد الـ matrix parameters عندما تحتاج إلى تمرير بيانات مساعدة إلى مقطع محدد من الـ route دون التأثير في تعريف الـ route أو سلوك المطابقة. وكالـ query parameters، لا تحتاج إلى تعريفها في إعداد الـ routes.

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

NOTE: بديلًا عن استخدام `ActivatedRoute`، تُربَط الـ matrix parameters أيضًا بالـ component inputs عند استخدام `withComponentInputBinding`.

## اكتشاف الـ route النشط الحالي باستخدام RouterLinkActive {#detect-active-current-route-with-routerlinkactive}

يمكنك استخدام الـ directive `RouterLinkActive` لتنسيق عناصر (element) التنقل ديناميكيًا استنادًا إلى الـ route النشط الحالي. وهذا شائع في عناصر التنقل لإعلام المستخدمين بالـ route النشط.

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

في هذا المثال، سيطبّق الـ router في Angular صنف CSS (CSS class) `active-button` على الرابط الصحيح، ويضبط `ariaCurrentWhenActive` على `page` عندما يطابق عنوان URL قيمة `routerLink` المقابلة.

إذا احتجت إلى إضافة أصناف CSS متعددة إلى العنصر، فيمكنك استخدام سلسلة نصية (string) مفصولة بمسافات أو مصفوفة (array):

```angular-html
<!-- Space-separated string syntax -->
<a routerLink="/user/bob" routerLinkActive="class1 class2">Bob</a>

<!-- Array syntax -->
<a routerLink="/user/bob" [routerLinkActive]="['class1', 'class2']">Bob</a>
```

لا يؤدي ضبط `routerLinkActive` وحده إلى ضبط `aria-current`. اضبط الـ input `ariaCurrentWhenActive`، كما في المثال أعلاه، حتى يتمكن المستخدمون ضعاف البصر (الذين قد لا يدركون التنسيق المختلف المطبَّق) من تمييز الرابط النشط أيضًا.

### استراتيجية مطابقة الـ routes {#route-matching-strategy}

افتراضيًا، يعدّ `RouterLinkActive` أي سلف في الـ route تطابقًا.

```angular-html
<a [routerLink]="['/user/jane']" routerLinkActive="active-link"> User </a>
<a [routerLink]="['/user/jane/role/admin']" routerLinkActive="active-link"> Role </a>
```

عندما يزور المستخدم `/user/jane/role/admin`، سيحمل كلا الرابطين صنف CSS (CSS class) `active-link`.

### تطبيق RouterLinkActive على التطابق التام للـ route فقط {#only-apply-routerlinkactive-on-exact-route-matches}

إذا أردت تطبيق صنف CSS (CSS class) عند التطابق التام فقط، فعليك أن تزوّد الـ directive `routerLinkActiveOptions` بكائن (object) إعداد يحتوي على القيمة `exact: true`.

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

إذا أردت دقة أكبر في كيفية مطابقة الـ route، فمن الجدير بالذكر أن `exact: true` هي في الواقع صياغة مختصرة (syntactic sugar) للمجموعة الكاملة من خيارات المطابقة:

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

يمكن أيضًا تطبيق الـ directive RouterLinkActive على عنصر (element) سلف، ليتمكن المطورون من تنسيق العناصر كما يريدون.

```angular-html
<div routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}">
  <a routerLink="/user/jim">Jim</a>
  <a routerLink="/user/bob">Bob</a>
</div>
```

لمزيد من المعلومات، اطّلع على [توثيق الـ API الخاص بـ RouterLinkActive](/api/router/RouterLinkActive).

## التحقق مما إذا كان عنوان URL نشطًا {#check-if-a-url-is-active}

تُرجع الدالة `isActive` الـ computed signal الذي يتتبّع ما إذا كان عنوان URL معين نشطًا حاليًا في الـ router. ويتحدّث الـ signal تلقائيًا مع تغيّر حالة (state) الـ router.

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
