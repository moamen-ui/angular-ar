# تعريف الـ routes

تُعد الـ routes اللبنات الأساسية للتنقل داخل تطبيق Angular.

## ما الـ routes؟ {#what-are-routes}

في Angular، **الـ route** كائن (object) يحدد الـ component الذي ينبغي عرضه لمسار URL أو نمط معين، بالإضافة إلى خيارات إعداد أخرى تتعلق بما يحدث عندما ينتقل المستخدم إلى ذلك العنوان.

إليك مثالًا أساسيًا على route:

```ts
import {AdminPage} from './app-admin';

const adminPage = {
  path: 'admin',
  component: AdminPage,
};
```

في هذا الـ route، عندما يزور المستخدم المسار `/admin`، سيعرض التطبيق الـ component `AdminPage`.

### إدارة الـ routes في تطبيقك {#managing-routes-in-your-application}

تعرّف معظم المشاريع الـ routes في ملف منفصل يتضمن اسمه `routes`.

تبدو مجموعة (collection) من الـ routes هكذا:

```ts
import {Routes} from '@angular/router';
import {HomePage} from './home-page';
import {AdminPage} from './admin-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'admin',
    component: AdminPage,
  },
];
```

TIP: إذا أنشأت مشروعًا باستخدام Angular CLI، فإن الـ routes معرّفة في `src/app/app.routes.ts`.

### إضافة الـ router إلى تطبيقك {#adding-the-router-to-your-application}

عند عمل bootstrap لتطبيق Angular دون استخدام Angular CLI، يمكنك تمرير كائن (object) إعداد يتضمن مصفوفة `providers`.

داخل مصفوفة `providers`، يمكنك إضافة الـ router في Angular إلى تطبيقك بإضافة استدعاء للدالة `provideRouter` مع الـ routes.

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // ...
  ],
};
```

## مسارات URL في الـ routes {#route-url-paths}

### مسارات URL الثابتة {#static-url-paths}

تشير مسارات URL الثابتة (static) إلى الـ routes ذات العناوين المحددة مسبقًا التي لا تتغير بناءً على معاملات (parameter) ديناميكية. وهي routes تطابق سلسلة `path` النصية تمامًا ولها نتيجة ثابتة.

من الأمثلة على ذلك:

- "/admin"
- "/blog"
- "/settings/account"

### تعريف مسارات URL ذات الـ route parameters {#define-url-paths-with-route-parameters}

تتيح لك عناوين URL ذات المعاملات (parameter) تعريف مسارات ديناميكية تسمح بأن تشير عدة عناوين URL إلى الـ component نفسه، مع عرض البيانات ديناميكيًا بناءً على المعاملات الواردة في العنوان.

يمكنك تعريف هذا النوع من الأنماط بإضافة معاملات إلى سلسلة `path` النصية الخاصة بالـ route، مع بدء كل معامل بمحرف النقطتين (`:`).

IMPORTANT: المعاملات تختلف عن المعلومات الموجودة في [سلسلة الاستعلام](https://en.wikipedia.org/wiki/Query_string) في عنوان URL.
تعرّف على المزيد حول [الـ query parameters في Angular في هذا الدليل](/guide/routing/read-route-state#query-parameters).

يعرض المثال التالي component ملف المستخدم الشخصي بناءً على معرّف المستخدم المُمرَّر عبر عنوان URL.

```ts
import {Routes} from '@angular/router';
import {UserProfile} from './user-profile/user-profile';

const routes: Routes = [{path: 'user/:id', component: UserProfile}];
```

في هذا المثال، تعرض عناوين URL مثل `/user/leeroy` و`/user/jenkins` الـ component `UserProfile`. ويمكن لهذا الـ component بعد ذلك قراءة المعامل `id` واستخدامه في تنفيذ عمل إضافي، مثل جلب البيانات. راجع [دليل قراءة حالة (state) الـ route](/guide/routing/read-route-state) للاطلاع على تفاصيل قراءة الـ route parameters.

يجب أن تبدأ أسماء الـ route parameters الصالحة بحرف (a-z, A-Z)، ولا يمكن أن تحتوي إلا على:

- الأحرف (a-z, A-Z)
- الأرقام (0-9)
- الشرطة السفلية (\_)
- الواصلة (-)

يمكنك أيضًا تعريف مسارات ذات معاملات متعددة:

```ts
import {Routes} from '@angular/router';
import {UserProfile} from './user-profile';
import {SocialMediaFeed} from './social-media-feed';

const routes: Routes = [
  {path: 'user/:id/:social-media', component: SocialMediaFeed},
  {path: 'user/:id', component: UserProfile},
];
```

بهذا المسار الجديد، يستطيع المستخدمون زيارة `/user/leeroy/youtube` و`/user/leeroy/bluesky` ورؤية خلاصات وسائل التواصل الاجتماعي المقابلة للمستخدم leeroy بناءً على المعامل.

راجع [قراءة حالة الـ route](/guide/routing/read-route-state) للاطلاع على تفاصيل قراءة الـ route parameters.

### محارف البدل {#wildcards}

عندما تحتاج إلى التقاط جميع الـ routes ضمن مسار معين، يكون الحل هو الـ route الخاص بمحرف البدل (wildcard) الذي يُعرَّف بالنجمتين (`**`).

من الأمثلة الشائعة تعريف component «الصفحة غير موجودة».

```ts
import {Routes} from '@angular/router';
import {Home} from './home/home';
import {UserProfile} from './user-profile';
import {NotFound} from './not-found';

const routes: Routes = [
  {path: 'home', component: Home},
  {path: 'user/:id', component: UserProfile},
  {path: '**', component: NotFound},
];
```

في مصفوفة (array) الـ routes هذه، يعرض التطبيق الـ component `NotFound` عندما يزور المستخدم أي مسار غير `home` و`user/:id`.

TIP: توضع الـ routes الخاصة بمحرف البدل عادةً في نهاية مصفوفة الـ routes.

## كيف يطابق Angular عناوين URL {#how-angular-matches-urls}

عند تعريف الـ routes، يكون الترتيب مهمًا لأن Angular يتبع استراتيجية «أول تطابق يفوز». وهذا يعني أنه بمجرد أن يطابق Angular عنوان URL مع `path` لـ route ما، يتوقف عن فحص أي routes أخرى. ولذلك، ضع دائمًا الـ routes الأكثر تحديدًا قبل الـ routes الأقل تحديدًا.

يوضح المثال التالي routes معرّفة من الأكثر تحديدًا إلى الأقل تحديدًا:

```ts
const routes: Routes = [
  {path: '', component: Home}, // Empty path
  {path: 'users/new', component: NewUser}, // Static, most specific
  {path: 'users/:id', component: UserDetail}, // Dynamic
  {path: 'users', component: Users}, // Static, less specific
  {path: '**', component: NotFound}, // Wildcard - always last
];
```

إذا زار المستخدم `/users/new`، فسيمر الـ router في Angular بالخطوات التالية:

1. يفحص `''` - لا يتطابق
1. يفحص `users/new` - يتطابق! يتوقف هنا
1. لا يصل أبدًا إلى `users/:id` رغم أنه قد يتطابق
1. لا يصل أبدًا إلى `users`
1. لا يصل أبدًا إلى `**`

## الـ redirects {#redirects}

يمكنك تعريف route يعمل redirect إلى route آخر بدلًا من عرض component:

```ts
import {Routes} from '@angular/router';
import {Blog} from './home/blog';

const routes: Routes = [
  {
    path: 'articles',
    redirectTo: '/blog',
  },
  {
    path: 'blog',
    component: Blog,
  },
];
```

إذا عدّلت route أو أزلته، فقد يستمر بعض المستخدمين في النقر على روابط أو علامات مرجعية قديمة لذلك الـ route. يمكنك إضافة redirect يرسل أولئك المستخدمين إلى route بديل مناسب بدلًا من صفحة «غير موجود».

## عناوين الصفحات {#page-titles}

يمكنك ربط **عنوان** (title) بكل route. يحدّث Angular [عنوان الصفحة](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/title) تلقائيًا عند تفعيل الـ route. احرص دائمًا على تعريف عناوين صفحات مناسبة لتطبيقك، لأن هذه العناوين ضرورية لتوفير تجربة تراعي إمكانية الوصول (accessibility).

```ts
import {Routes} from '@angular/router';
import {Home} from './home';
import {About} from './about';
import {Products} from './products';

const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home Page',
  },
  {
    path: 'about',
    component: About,
    title: 'About Us',
  },
];
```

يمكن ضبط الخاصية `title` للصفحة ديناميكيًا على دالة (function) resolver باستخدام [`ResolveFn`](/api/router/ResolveFn).

```ts
const titleResolver: ResolveFn<string> = (route) => route.queryParams['id'];
const routes: Routes = [
  // ...
  {
    path: 'products',
    component: Products,
    title: titleResolver,
  },
];
```

يمكن أيضًا ضبط عناوين الـ routes عبر service يرث الصنف (class) المجرد [`TitleStrategy`](/api/router/TitleStrategy). ويستخدم Angular افتراضيًا [`DefaultTitleStrategy`](/api/router/DefaultTitleStrategy).

### استخدام TitleStrategy لعناوين الصفحات {#using-titlestrategy-for-page-titles}

للسيناريوهات المتقدمة التي تحتاج فيها إلى تحكم مركزي في كيفية تكوين عنوان المستند، نفّذ `TitleStrategy`.

`TitleStrategy` هو token يمكنك توفيره لتجاوز استراتيجية العناوين الافتراضية التي يستخدمها Angular. ويمكنك توفير `TitleStrategy` مخصصة لتطبيق اصطلاحات مثل إضافة لاحقة باسم التطبيق، أو تنسيق العناوين من مسار التنقل (breadcrumbs)، أو توليد العناوين ديناميكيًا من بيانات الـ route.

```ts
import {inject, Injectable} from '@angular/core';
import {Title} from '@angular/platform-browser';
import {TitleStrategy, RouterStateSnapshot} from '@angular/router';

@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  // Read once: getTitle() returns the prefixed title after the first update
  private readonly defaultTitle = this.title.getTitle();

  updateTitle(snapshot: RouterStateSnapshot): void {
    // PageTitle is equal to the "Title" of a route if it's set
    // If it's not set, it uses the "title" given in index.html
    const pageTitle = this.buildTitle(snapshot) || this.defaultTitle;
    this.title.setTitle(`MyAwesomeApp - ${pageTitle}`);
  }
}
```

لاستخدام الاستراتيجية المخصصة، وفّرها مع الـ token `TitleStrategy` على مستوى التطبيق:

```ts
import {provideRouter, TitleStrategy} from '@angular/router';
import {AppTitleStrategy} from './app-title.strategy';

export const appConfig = {
  providers: [provideRouter(routes), {provide: TitleStrategy, useClass: AppTitleStrategy}],
};
```

## الـ providers على مستوى الـ route لـ dependency injection {#route-level-providers-for-dependency-injection}

لكل route خاصية `providers` تتيح لك توفير الـ dependencies لمحتوى ذلك الـ route عبر [الـ dependency injection](/guide/di).

من السيناريوهات الشائعة التي يفيد فيها ذلك التطبيقاتُ التي تملك services مختلفة بحسب ما إذا كان المستخدم مسؤولًا أم لا.

```ts
export const ROUTES: Route[] = [
  {
    path: 'admin',
    providers: [AdminService, {provide: ADMIN_API_KEY, useValue: '12345'}],
    children: [
      {path: 'users', component: AdminUsers},
      {path: 'teams', component: AdminTeams},
    ],
  },
  // ... other application routes that don't
  //     have access to ADMIN_API_KEY or AdminService.
];
```

في عينة الشيفرة هذه، يحتوي المسار `admin` على خاصية (property) بيانات محمية هي `ADMIN_API_KEY` لا تتاح إلا للـ routes الأبناء (child) ضمن قسمه. ونتيجة لذلك، لن يتمكن أي route آخر من الوصول إلى البيانات الموفَّرة عبر `ADMIN_API_KEY`.

راجع [دليل الـ dependency injection](/guide/di) لمزيد من المعلومات حول الـ providers والحقن في Angular.

## ربط البيانات بالـ routes {#associating-data-with-routes}

تتيح لك بيانات الـ route إرفاق معلومات إضافية بالـ routes. ويمكنك إعداد سلوك الـ components بناءً على هذه البيانات.

توجد طريقتان للتعامل مع بيانات الـ route: البيانات الثابتة (static) التي تبقى ثابتة، والبيانات الديناميكية التي يمكن أن تتغير بحسب ظروف وقت التشغيل (runtime).

### البيانات الثابتة {#static-data}

يمكنك ربط أي بيانات ثابتة (static) تريدها بـ route عبر خاصية `data`، وذلك لتجميع أشياء مثل الـ metadata الخاص بالـ route (مثل تتبع التحليلات والأذونات وغيرها) في مكان واحد:

```ts
import {Routes} from '@angular/router';
import {Home} from './home';
import {About} from './about';
import {Products} from './products';

const routes: Routes = [
  {
    path: 'about',
    component: About,
    data: {analyticsId: '456'},
  },
  {
    path: '',
    component: Home,
    data: {analyticsId: '123'},
  },
];
```

في عينة الشيفرة هذه، هُيئت الصفحة الرئيسية وصفحة «حول» بقيمة `analyticsId` محددة لكل منهما، تُستخدم بعد ذلك في الـ component الخاص بكل صفحة لتتبع تحليلاتها.

يمكنك قراءة هذه البيانات الثابتة بحقن `ActivatedRoute`. راجع [قراءة حالة (state) الـ route](/guide/routing/read-route-state) للتفاصيل.

### البيانات الديناميكية باستخدام الـ resources والـ resolvers {#dynamic-data-with-resources-and-resolvers}

عندما تحتاج إلى جلب بيانات لـ route ما، يدعم الـ router في Angular الـ route resources التفاعلية (reactive) وكذلك الـ data resolvers:

- [جلب البيانات باستخدام الـ resources](/guide/routing/data-fetching-with-resources): اجلب البيانات تفاعليًا باستخدام الـ APIs الخاصة بـ `Resource` المبنية على الـ signals في Angular.
- [الـ data resolvers الخاصة بالـ route](/guide/routing/data-resolvers): اجلب البيانات قبل تفعيل الـ route باستخدام الـ resolvers.

### الـ components البديلة للأخطاء {#error-fallback-components}

يمكنك تحديد `errorComponent` في route لعرض component بديل مخصص إذا رمى الـ component الخاص بالـ route خطأً أثناء التهيئة أو العرض:

```ts
import {Routes} from '@angular/router';
import {ProductDetails} from './product-details';
import {ProductErrorFallback} from './product-error-fallback';

export const routes: Routes = [
  {
    path: 'product/:id',
    component: ProductDetails,
    errorComponent: ProductErrorFallback,
  },
];
```

لا يسري مفعول `errorComponent` إلا بعد إضافة `withErrorBoundaries()` إلى `provideRouter`. لمعرفة المزيد عن إعداد بدائل الأخطاء، راجع [دليل حدود الأخطاء](/guide/routing/error-boundaries).

## الـ routes المتداخلة {#nested-routes}

الـ routes المتداخلة (nested)، المعروفة أيضًا بالـ routes الأبناء (child)، أسلوب شائع لإدارة routes تنقل أكثر تعقيدًا يحتوي فيها الـ component على view فرعي يتغير بحسب عنوان URL.

<img alt="مخطط يوضح الـ routes المتداخلة" src="assets/images/guide/router/nested-routing-diagram.svg">

يمكنك إضافة routes أبناء إلى أي تعريف route باستخدام خاصية `children`:

```ts
const routes: Routes = [
  {
    path: 'product/:id',
    component: Product,
    children: [
      {
        path: 'info',
        component: ProductInfo,
      },
      {
        path: 'reviews',
        component: ProductReviews,
      },
    ],
  },
];
```

يعرّف المثال أعلاه route لصفحة منتج يتيح للمستخدم تغيير ما يُعرض، معلومات المنتج أم المراجعات، بناءً على عنوان URL.

تقبل خاصية `children` مصفوفة (array) من كائنات `Route`.

لعرض الـ routes الأبناء، يتضمن الـ component الأب (parent)، وهو `Product` في المثال أعلاه، عنصر `<router-outlet>` خاصًا به.

```angular-html
<!-- Product -->
<article>
  <h1>Product {{ id }}</h1>
  <router-outlet />
</article>
```

بعد إضافة الـ routes الأبناء إلى الإعداد وإضافة `<router-outlet>` إلى الـ component، لا يحدّث التنقلُ بين عناوين URL المطابقة للـ routes الأبناء سوى الـ outlet المتداخل.

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill href="/guide/routing/loading-strategies" title="استراتيجيات تحميل الـ routes"/>
  <docs-pill href="/guide/routing/show-routes-with-outlets" title="عرض محتويات الـ routes باستخدام الـ outlets"/>
</docs-pill-row>
