# تعريف المسارات

تُعد المسارات (routes) اللبنات الأساسية للتنقل داخل تطبيق Angular.

## ما المسارات؟ {#what-are-routes}

في Angular، **المسار** كائن يحدد المكوّن (component) الذي ينبغي عرضه لمسار URL أو نمط معين، بالإضافة إلى خيارات إعداد أخرى تتعلق بما يحدث عندما ينتقل المستخدم إلى ذلك العنوان.

إليك مثالًا أساسيًا على مسار:

```ts
import {AdminPage} from './app-admin';

const adminPage = {
  path: 'admin',
  component: AdminPage,
};
```

في هذا المسار، عندما يزور المستخدم المسار `/admin`، سيعرض التطبيق المكوّن `AdminPage`.

### إدارة المسارات في تطبيقك {#managing-routes-in-your-application}

تعرّف معظم المشاريع المسارات في ملف منفصل يتضمن اسمه `routes`.

تبدو مجموعة المسارات هكذا:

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

TIP: إذا أنشأت مشروعًا باستخدام Angular CLI، فإن مساراتك معرّفة في `src/app/app.routes.ts`.

### إضافة الموجِّه إلى تطبيقك {#adding-the-router-to-your-application}

عند إقلاع تطبيق Angular دون استخدام Angular CLI، يمكنك تمرير كائن إعداد يتضمن مصفوفة `providers`.

داخل مصفوفة `providers`، يمكنك إضافة موجِّه Angular (Router) إلى تطبيقك بإضافة استدعاء للدالة `provideRouter` مع مساراتك.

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

## مسارات URL في المسارات {#route-url-paths}

### مسارات URL الثابتة {#static-url-paths}

تشير مسارات URL الثابتة إلى المسارات ذات العناوين المحددة مسبقًا التي لا تتغير بناءً على معاملات ديناميكية. وهي مسارات تطابق سلسلة `path` تمامًا ولها نتيجة ثابتة.

من الأمثلة على ذلك:

- "/admin"
- "/blog"
- "/settings/account"

### تعريف مسارات URL ذات معاملات المسار {#define-url-paths-with-route-parameters}

تتيح لك عناوين URL ذات المعاملات تعريف مسارات ديناميكية تسمح بأن تشير عدة عناوين URL إلى المكوّن نفسه، مع عرض البيانات ديناميكيًا بناءً على المعاملات الواردة في العنوان.

يمكنك تعريف هذا النوع من الأنماط بإضافة معاملات إلى سلسلة `path` الخاصة بمسارك، مع بدء كل معامل بمحرف النقطتين (`:`).

IMPORTANT: المعاملات تختلف عن المعلومات الموجودة في [سلسلة الاستعلام](https://en.wikipedia.org/wiki/Query_string) في عنوان URL.
تعرّف على المزيد حول [معاملات الاستعلام في Angular في هذا الدليل](/guide/routing/read-route-state#query-parameters).

يعرض المثال التالي مكوّن ملف المستخدم الشخصي بناءً على معرّف المستخدم المُمرَّر عبر عنوان URL.

```ts
import {Routes} from '@angular/router';
import {UserProfile} from './user-profile/user-profile';

const routes: Routes = [{path: 'user/:id', component: UserProfile}];
```

في هذا المثال، تعرض عناوين URL مثل `/user/leeroy` و`/user/jenkins` المكوّن `UserProfile`. ويمكن لهذا المكوّن بعد ذلك قراءة المعامل `id` واستخدامه في تنفيذ عمل إضافي، مثل جلب البيانات. راجع [دليل قراءة حالة المسار](/guide/routing/read-route-state) للاطلاع على تفاصيل قراءة معاملات المسار.

يجب أن تبدأ أسماء معاملات المسار الصالحة بحرف (a-z, A-Z)، ولا يمكن أن تحتوي إلا على:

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

راجع [قراءة حالة المسار](/guide/routing/read-route-state) للاطلاع على تفاصيل قراءة معاملات المسار.

### محارف البدل {#wildcards}

عندما تحتاج إلى التقاط جميع المسارات ضمن مسار معين، يكون الحل هو مسار محرف البدل (wildcard) الذي يُعرَّف بالنجمتين (`**`).

من الأمثلة الشائعة تعريف مكوّن «الصفحة غير موجودة».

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

في مصفوفة المسارات هذه، يعرض التطبيق المكوّن `NotFound` عندما يزور المستخدم أي مسار غير `home` و`user/:id`.

TIP: توضع مسارات محرف البدل عادةً في نهاية مصفوفة المسارات.

## كيف يطابق Angular عناوين URL {#how-angular-matches-urls}

عند تعريف المسارات، يكون الترتيب مهمًا لأن Angular يتبع استراتيجية «أول تطابق يفوز». وهذا يعني أنه بمجرد أن يطابق Angular عنوان URL مع `path` لمسار ما، يتوقف عن فحص أي مسارات أخرى. ولذلك، ضع دائمًا المسارات الأكثر تحديدًا قبل المسارات الأقل تحديدًا.

يوضح المثال التالي مسارات معرّفة من الأكثر تحديدًا إلى الأقل تحديدًا:

```ts
const routes: Routes = [
  {path: '', component: Home}, // Empty path
  {path: 'users/new', component: NewUser}, // Static, most specific
  {path: 'users/:id', component: UserDetail}, // Dynamic
  {path: 'users', component: Users}, // Static, less specific
  {path: '**', component: NotFound}, // Wildcard - always last
];
```

إذا زار المستخدم `/users/new`، فسيمر موجِّه Angular بالخطوات التالية:

1. يفحص `''` - لا يتطابق
1. يفحص `users/new` - يتطابق! يتوقف هنا
1. لا يصل أبدًا إلى `users/:id` رغم أنه قد يتطابق
1. لا يصل أبدًا إلى `users`
1. لا يصل أبدًا إلى `**`

## إعادة التوجيه {#redirects}

يمكنك تعريف مسار يعيد التوجيه إلى مسار آخر بدلًا من عرض مكوّن:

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

إذا عدّلت مسارًا أو أزلته، فقد يستمر بعض المستخدمين في النقر على روابط أو إشارات مرجعية قديمة لذلك المسار. يمكنك إضافة إعادة توجيه ترسل أولئك المستخدمين إلى مسار بديل مناسب بدلًا من صفحة «غير موجود».

## عناوين الصفحات {#page-titles}

يمكنك ربط **عنوان** (title) بكل مسار. يحدّث Angular [عنوان الصفحة](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/title) تلقائيًا عند تفعيل المسار. احرص دائمًا على تعريف عناوين صفحات مناسبة لتطبيقك، لأن هذه العناوين ضرورية لتوفير تجربة تراعي إمكانية الوصول.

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

يمكن ضبط خاصية `title` للصفحة ديناميكيًا على دالة محلِّل باستخدام [`ResolveFn`](/api/router/ResolveFn).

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

يمكن أيضًا ضبط عناوين المسارات عبر خدمة (service) ترث الصنف المجرد [`TitleStrategy`](/api/router/TitleStrategy). ويستخدم Angular افتراضيًا [`DefaultTitleStrategy`](/api/router/DefaultTitleStrategy).

### استخدام TitleStrategy لعناوين الصفحات {#using-titlestrategy-for-page-titles}

للسيناريوهات المتقدمة التي تحتاج فيها إلى تحكم مركزي في كيفية تكوين عنوان المستند، نفّذ `TitleStrategy`.

`TitleStrategy` رمز يمكنك تقديم مزوّد (provider) له لتجاوز استراتيجية العناوين الافتراضية التي يستخدمها Angular. ويمكنك توفير `TitleStrategy` مخصصة لتطبيق اصطلاحات مثل إضافة لاحقة باسم التطبيق، أو تنسيق العناوين من مسار التنقل (breadcrumbs)، أو توليد العناوين ديناميكيًا من بيانات المسار.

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

لاستخدام الاستراتيجية المخصصة، قدّمها مع رمز `TitleStrategy` على مستوى التطبيق:

```ts
import {provideRouter, TitleStrategy} from '@angular/router';
import {AppTitleStrategy} from './app-title.strategy';

export const appConfig = {
  providers: [provideRouter(routes), {provide: TitleStrategy, useClass: AppTitleStrategy}],
};
```

## المزوّدون على مستوى المسار لحقن التبعيات {#route-level-providers-for-dependency-injection}

لكل مسار خاصية `providers` تتيح لك توفير التبعيات لمحتوى ذلك المسار عبر [حقن التبعيات](/guide/di) (dependency injection).

من السيناريوهات الشائعة التي يفيد فيها ذلك التطبيقاتُ التي تملك خدمات مختلفة بحسب ما إذا كان المستخدم مسؤولًا أم لا.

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

في عينة الشيفرة هذه، يحتوي المسار `admin` على خاصية بيانات محمية هي `ADMIN_API_KEY` لا تتاح إلا للمسارات الفرعية ضمن قسمه. ونتيجة لذلك، لن يتمكن أي مسار آخر من الوصول إلى البيانات المقدَّمة عبر `ADMIN_API_KEY`.

راجع [دليل حقن التبعيات](/guide/di) لمزيد من المعلومات حول المزوّدات والحقن في Angular.

## ربط البيانات بالمسارات {#associating-data-with-routes}

تتيح لك بيانات المسار إرفاق معلومات إضافية بالمسارات. ويمكنك إعداد سلوك المكوّنات بناءً على هذه البيانات.

توجد طريقتان للتعامل مع بيانات المسار: البيانات الثابتة التي تبقى ثابتة، والبيانات الديناميكية التي يمكن أن تتغير بحسب ظروف وقت التشغيل.

### البيانات الثابتة {#static-data}

يمكنك ربط أي بيانات ثابتة تريدها بمسار عبر خاصية `data`، وذلك لتجميع أشياء مثل البيانات الوصفية الخاصة بالمسار (مثل تتبع التحليلات والأذونات وغيرها) في مكان واحد:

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

في عينة الشيفرة هذه، هُيئت الصفحة الرئيسية وصفحة «حول» بقيمة `analyticsId` محددة لكل منهما، تُستخدم بعد ذلك في المكوّن الخاص بكل صفحة لتتبع تحليلاتها.

يمكنك قراءة هذه البيانات الثابتة بحقن `ActivatedRoute`. راجع [قراءة حالة المسار](/guide/routing/read-route-state) للتفاصيل.

### البيانات الديناميكية باستخدام الموارد والمحلِّلات {#dynamic-data-with-resources-and-resolvers}

عندما تحتاج إلى جلب بيانات لمسار ما، يدعم موجِّه Angular موارد المسار التفاعلية وكذلك محلِّلات البيانات (resolvers):

- [جلب البيانات باستخدام الموارد](/guide/routing/data-fetching-with-resources): اجلب البيانات تفاعليًا باستخدام واجهات `Resource` البرمجية المبنية على إشارات Angular.
- [محلِّلات بيانات المسار](/guide/routing/data-resolvers): اجلب البيانات قبل تفعيل المسار باستخدام دوال المحلِّل.

### مكوّنات الخطأ البديلة {#error-fallback-components}

يمكنك تحديد `errorComponent` في مسار لعرض مكوّن بديل مخصص إذا رمى مكوّن المسار خطأً أثناء التهيئة أو العرض:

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

## المسارات المتداخلة {#nested-routes}

المسارات المتداخلة، المعروفة أيضًا بالمسارات الفرعية، أسلوب شائع لإدارة مسارات تنقل أكثر تعقيدًا يحتوي فيها المكوّن على عرض (view) فرعي يتغير بحسب عنوان URL.

<img alt="مخطط يوضح المسارات المتداخلة" src="assets/images/guide/router/nested-routing-diagram.svg">

يمكنك إضافة مسارات فرعية إلى أي تعريف مسار باستخدام خاصية `children`:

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

يعرّف المثال أعلاه مسارًا لصفحة منتج يتيح للمستخدم تغيير ما يُعرض، معلومات المنتج أم المراجعات، بناءً على عنوان URL.

تقبل خاصية `children` مصفوفة من كائنات `Route`.

لعرض المسارات الفرعية، يتضمن المكوّن الأب (`Product` في المثال أعلاه) عنصر `<router-outlet>` خاصًا به.

```angular-html
<!-- Product -->
<article>
  <h1>Product {{ id }}</h1>
  <router-outlet />
</article>
```

بعد إضافة المسارات الفرعية إلى الإعداد وإضافة `<router-outlet>` إلى المكوّن، لا يحدّث التنقلُ بين عناوين URL المطابقة للمسارات الفرعية سوى المنفذ المتداخل.

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill href="/guide/routing/loading-strategies" title="استراتيجيات تحميل المسارات"/>
  <docs-pill href="/guide/routing/show-routes-with-outlets" title="عرض محتويات مساراتك باستخدام المنافذ"/>
</docs-pill-row>
