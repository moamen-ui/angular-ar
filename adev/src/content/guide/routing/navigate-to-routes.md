# الانتقال إلى الـ routes

الـ directive RouterLink هو أسلوب Angular التصريحي (declarative) للتنقل. ويتيح لك استخدام عناصر (element) الروابط القياسية (`<a>`) التي تتكامل بسلاسة مع نظام الـ routing في Angular.

## كيفية استخدام RouterLink {#how-to-use-routerlink}

بدلًا من استخدام عناصر (element) الروابط العادية `<a>` مع السمة `href`، تضيف الـ directive RouterLink مع المسار المناسب للاستفادة من الـ routing في Angular.

```angular-ts
import {RouterLink} from '@angular/router';
import {Component} from '@angular/core';

@Component({
  template: `
    <nav>
      <a routerLink="/user-profile">User profile</a>
      <a routerLink="/settings">Settings</a>
    </nav>
  `,
  imports: [RouterLink],
  ...
})
export class App {}
```

### استخدام الروابط المطلقة أو النسبية {#using-absolute-or-relative-links}

تتيح لك **عناوين URL النسبية** في الـ routing في Angular تعريف مسارات تنقل نسبة إلى موقع الـ route الحالي. وهذا على النقيض من **عناوين URL المطلقة** التي تحتوي على المسار الكامل مع البروتوكول (مثل `http://`) و**النطاق الجذري** (مثل `google.com`).

```angular-html
<!-- Absolute URL -->
<a href="https://www.angular.dev/essentials">Angular Essentials Guide</a>

<!-- Relative URL -->
<a href="/essentials">Angular Essentials Guide</a>
```

في هذا المثال، يحتوي المثال الأول على المسار الكامل مع تعريف البروتوكول (أي `https://`) والنطاق الجذري (أي `angular.dev`) صراحةً لصفحة الأساسيات. أما المثال الثاني فيفترض أن المستخدم موجود أصلًا على النطاق الجذري الصحيح للمسار `/essentials`.

بوجه عام، تُفضَّل عناوين URL النسبية لأنها أسهل في الصيانة عبر التطبيقات، إذ لا تحتاج إلى معرفة موقعها المطلق ضمن التسلسل الهرمي للـ routing.

### كيف تعمل عناوين URL النسبية {#how-relative-urls-work}

للـ routing في Angular صياغتان (syntax) لتعريف عناوين URL النسبية: السلاسل النصية (string) والمصفوفات (array).

```angular-html
<!-- Navigates user to /dashboard -->
<a routerLink="dashboard">Dashboard</a>
<a [routerLink]="['dashboard']">Dashboard</a>
```

HELPFUL: تمرير سلسلة نصية هو الطريقة الأكثر شيوعًا لتعريف عناوين URL النسبية.

عندما تحتاج إلى تعريف معاملات (parameter) ديناميكية في عنوان URL نسبي، استخدم صياغة المصفوفة:

```angular-html
<a [routerLink]="['user', currentUserId]">Current User</a>
```

بالإضافة إلى ذلك، يتيح لك الـ routing في Angular تحديد ما إذا كنت تريد أن يكون المسار نسبيًا إلى عنوان URL الحالي أو إلى النطاق الجذري، بناءً على ما إذا كان المسار النسبي مسبوقًا بشرطة مائلة (`/`) أم لا.

على سبيل المثال، إذا كان المستخدم في `example.com/settings`، فإليك كيف يمكن تعريف مسارات نسبية مختلفة لسيناريوهات متنوعة:

```angular-html
<!-- Navigates to /settings/notifications -->
<a routerLink="notifications">Notifications</a>
<a routerLink="/settings/notifications">Notifications</a>

<!-- Navigates to /team/:teamId/user/:userId -->
<a routerLink="/team/123/user/456">User 456</a>
<a [routerLink]="['/team', teamId, 'user', userId]">Current User</a>
```

## التنقل البرمجي إلى الـ routes {#programmatic-navigation-to-routes}

بينما يتولى `RouterLink` التنقل التصريحي (declarative) في الـ templates، يوفر Angular التنقل البرمجي للسيناريوهات التي تحتاج فيها إلى التنقل بناءً على منطق أو إجراءات المستخدم أو حالة (state) التطبيق. وبحقن `Router`، يمكنك الانتقال ديناميكيًا إلى الـ routes وتمرير المعاملات (parameter) والتحكم في سلوك التنقل من شيفرة TypeScript.

### `router.navigate()`

يمكنك استخدام الدالة `router.navigate()` للتنقل برمجيًا بين الـ routes بتحديد مصفوفة (array) مسار URL.

```angular-ts
import {Router} from '@angular/router';
import {Component, inject} from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: ` <button (click)="navigateToProfile()">View Profile</button> `,
})
export class AppDashboard {
  private router = inject(Router);

  navigateToProfile() {
    // Standard navigation
    this.router.navigate(['/profile']);

    // With route parameters
    this.router.navigate(['/users', userId]);

    // With query parameters
    this.router.navigate(['/search'], {
      queryParams: {category: 'books', sort: 'price'},
    });

    // With matrix parameters
    this.router.navigate(['/products', {featured: true, onSale: true}]);
  }
}
```

تدعم `router.navigate()` سيناريوهات الـ routing البسيطة والمعقدة على السواء، مما يتيح لك تمرير الـ route parameters والـ [query parameters](/guide/routing/read-route-state#query-parameters) والتحكم في سلوك التنقل.

يمكنك أيضًا بناء مسارات تنقل ديناميكية نسبة إلى موقع الـ component في شجرة الـ routing باستخدام الخيار `relativeTo`.

```angular-ts
import {Router, ActivatedRoute} from '@angular/router';
import {Component, inject} from '@angular/core';

@Component({
  selector: 'app-user-detail',
  template: `
    <button (click)="navigateToEdit()">Edit User</button>
    <button (click)="navigateToParent()">Back to List</button>
  `,
})
export class UserDetail {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Navigate to a sibling route
  navigateToEdit() {
    // From: /users/123
    // To:   /users/123/edit
    this.router.navigate(['edit'], {relativeTo: this.route});
  }

  // Navigate to parent
  navigateToParent() {
    // From: /users/123
    // To:   /users
    this.router.navigate(['..'], {relativeTo: this.route});
  }

  navigateToList() {
    // Angular resolves the commands array as a single navigation path relative to the current route.
    // From: /users/123
    // Result: /users/list
    this.router.navigate(['..', 'list'], {relativeTo: this.route});
  }
}
```

عند الصعود عدة مستويات، يجب أن تكون جميع مقاطع `..` في **العنصر (element) الأول** من مصفوفة الأوامر. فالـ router لا يحلل `..` إلا من سلسلة الأمر الأولى، أما عناصر المصفوفة اللاحقة فتُعامَل على أنها مقاطع مسار حرفية.

```angular-ts {prefer}
// From: /team/123/users/456
// Result: /team/123/settings
this.router.navigate(['../../settings'], {relativeTo: this.route});
```

عند استخدام `relativeTo`، لا تضع `/` قبل الأمر الأول أبدًا. فوجود `/` في البداية يجعل التنقل مطلقًا ويتجاهل `relativeTo` تمامًا.

```angular-ts {prefer}
// From: /team/123/users/456
// Result: /team/123/users/456/edit
this.router.navigate(['edit'], {relativeTo: this.route});
```

```angular-ts {avoid}
// From: /team/123/users/456
// Leading '/' causes absolute navigation — relativeTo is ignored
// Result: /edit
this.router.navigate(['/edit'], {relativeTo: this.route});
```

### `router.navigateByUrl()`

توفر الدالة `router.navigateByUrl()` طريقة مباشرة للتنقل برمجيًا باستخدام سلاسل مسارات URL بدلًا من مقاطع المصفوفة (array). وهذه الدالة مثالية عندما يكون لديك مسار URL كامل وتحتاج إلى تنقل مطلق، خاصةً عند التعامل مع عناوين URL مقدَّمة من الخارج أو مع سيناريوهات الروابط العميقة (deep linking).

```ts
// Standard route navigation
router.navigateByUrl('/products');

// Navigate to nested route
router.navigateByUrl('/products/featured');

// Complete URL with parameters and fragment
router.navigateByUrl('/products/123?view=details#reviews');

// Navigate with query parameters
router.navigateByUrl('/search?category=books&sortBy=price');

// With matrix parameters
router.navigateByUrl('/sales-awesome;isOffer=true;showModal=false');
```

إذا احتجت إلى استبدال عنوان URL الحالي في سجل التصفح، فإن `navigateByUrl` تقبل أيضًا كائن (object) إعداد يحتوي على الخيار `replaceUrl`.

```ts
// Replace current URL in history
router.navigateByUrl('/checkout', {
  replaceUrl: true,
});
```

### عرض عنوان URL مختلف في شريط العنوان {#display-a-different-url-in-the-address-bar}

يمكنك تمرير الخيار browserUrl إلى navigateByUrl لعرض عنوان URL في شريط عنوان المتصفح مختلف عن العنوان المستخدم في مطابقة الـ route.

يفيد هذا عندما تريد عمل redirect للمستخدم إلى route مختلف، كصفحة خطأ، دون تغيير عنوان URL الذي حاول المستخدم زيارته في الأصل.

```ts
router.navigateByUrl('/not-found', {browserUrl: '/products/missing-item'});
```

ينتقل Angular إلى الـ route `/not-found` ويعرضه، لكن شريط عنوان المتصفح يُظهر `/products/missing-item`.

NOTE: لا يؤثر `browserUrl` إلا على ما يظهر في شريط عنوان المتصفح.

## تخصيص عنوان URL في المتصفح باستخدام RouterLink {#customizing-the-browser-url-with-routerlink}

يدعم الـ directive `RouterLink` أيضًا الـ input `browserUrl`، الذي يتيح لك التحكم في عنوان URL المعروض في شريط عنوان المتصفح عند النقر على رابط، بصرف النظر عن الـ route الذي ينتقل إليه Angular.

```angular-html
<!-- Navigates to /dashboard, but the address bar shows /home -->
<a [routerLink]="['/dashboard']" [browserUrl]="'/home'">Go to Dashboard</a>
```

يمكنك أيضًا ربط `UrlTree` لحالات استخدام أكثر ديناميكية:

```angular-ts
import {Component, inject} from '@angular/core';
import {Router, RouterLink, UrlTree} from '@angular/router';

@Component({
  template: `
    <a [routerLink]="['/products', product.id]" [browserUrl]="displayUrl">
      {{ product.name }}
    </a>
  `,
  imports: [RouterLink],
})
export class ProductList {
  private router = inject(Router);

  product = {id: 42, name: 'Widget'};

  // Create a UrlTree to display in the address bar
  displayUrl: UrlTree = this.router.createUrlTree(['/products', 'widget']);
}
```

## التحكم في التمرير باستخدام RouterLink {#controlling-scrolling-with-routerlink}

عند تفعيل التمرير داخل الذاكرة (in-memory scrolling) باستخدام `withInMemoryScrolling({scrollPositionRestoration: 'enabled'})` (أو `'top'`)، يمرّر الـ router الصفحة إلى أعلاها بعد النقر على رابط، حتى عندما لا يغيّر الرابط سوى query parameter. ويدعم الـ directive `RouterLink` الـ input `scroll` الذي يتيح استثناء رابط بعينه من هذا السلوك:

```angular-html
<!-- Switches tabs without scrolling back to the top of the page -->
<a routerLink="/products/42" [queryParams]="{tab: 'reviews'}" scroll="manual">Reviews</a>
```

مع `scroll="manual"`، لا يمرّر الـ router الصفحة في عملية التنقل تلك. أما القيمة الافتراضية `'after-transition'` فتمرّر وفقًا لإعداد التمرير في الـ router.

الخيار نفسه متاح للتنقل البرمجي:

```ts
router.navigateByUrl('/products/42?tab=reviews', {scroll: 'manual'});
```

## الخطوات التالية {#next-steps}

تعرّف على كيفية [قراءة حالة (state) الـ route](/guide/routing/read-route-state) لإنشاء components متجاوبة ومدركة للسياق.
