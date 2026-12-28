# إعادة توجيه المسارات

تتيح لك إعادة توجيه المسارات نقل المستخدمين تلقائيًا من مسار إلى آخر. ويمكنك تشبيهها بإعادة توجيه البريد، حيث يُرسَل البريد الموجَّه إلى عنوان ما إلى عنوان آخر. ويفيد هذا في التعامل مع عناوين URL القديمة، أو تنفيذ المسارات الافتراضية، أو إدارة التحكم في الوصول.

## كيفية إعداد إعادة التوجيه {#how-to-configure-redirects}

يمكنك تعريف عمليات إعادة التوجيه في إعداد المسارات باستخدام الخاصية `redirectTo`. وتقبل هذه الخاصية سلسلة نصية.

```ts
import {Routes} from '@angular/router';

const routes: Routes = [
  // Simple redirect
  {path: 'marketing', redirectTo: 'newsletter'},

  // Redirect with path parameters
  {path: 'legacy-user/:id', redirectTo: 'users/:id'},

  // Redirect any other URLs that don’t match
  // (also known as a "wildcard" redirect)
  {path: '**', redirectTo: '/login'},
];
```

في هذا المثال، توجد ثلاث عمليات إعادة توجيه:

1. عندما يزور المستخدم المسار `/marketing`، يُعاد توجيهه إلى `/newsletter`.
2. عندما يزور المستخدم أي مسار من الصورة `/legacy-user/:id`، يُوجَّه إلى المسار المقابل `/users/:id`.
3. عندما يزور المستخدم أي مسار غير معرّف في الموجِّه (Router)، يُعاد توجيهه إلى صفحة تسجيل الدخول بسبب تعريف مسار محرف البدل `**`.

## فهم `pathMatch` {#understanding-pathmatch}

تمكّن الخاصية `pathMatch` في المسارات المطورين من التحكم في كيفية مطابقة Angular لعنوان URL مع المسارات.

تقبل `pathMatch` قيمتين:

| القيمة     | الوصف                                        |
| ---------- | -------------------------------------------- |
| `'full'`   | يجب أن يتطابق مسار URL كاملًا تمامًا         |
| `'prefix'` | يكفي أن تتطابق بداية عنوان URL فقط           |

تستخدم جميع عمليات إعادة التوجيه استراتيجية `prefix` افتراضيًا.

### `pathMatch: 'prefix'`

`pathMatch: 'prefix'` هي الاستراتيجية الافتراضية، وهي مثالية عندما تريد من موجِّه Angular أن يطابق جميع المسارات اللاحقة عند تشغيل إعادة التوجيه.

```ts
export const routes: Routes = [
  // This redirect route is equivalent to…
  {path: 'news', redirectTo: 'blog'},

  // This explicitly defined route redirect pathMatch
  {path: 'news', redirectTo: 'blog', pathMatch: 'prefix'},
];
```

في هذا المثال، يُعاد توجيه جميع المسارات المسبوقة بـ `news` إلى ما يقابلها تحت `/blog`. وإليك بعض الأمثلة التي يُعاد فيها توجيه المستخدمين عند زيارة البادئة القديمة `news`:

- يُعاد توجيه `/news` إلى `/blog`
- يُعاد توجيه `/news/article` إلى `/blog/article`
- يُعاد توجيه `/news/article/:id` إلى `/blog/article/:id`

### `pathMatch: 'full'`

وعلى الجانب الآخر، تفيد `pathMatch: 'full'` عندما تريد من موجِّه Angular ألا يعيد التوجيه إلا من مسار محدد.

```ts
export const routes: Routes = [{path: '', redirectTo: '/dashboard', pathMatch: 'full'}];
```

في هذا المثال، كلما زار المستخدم عنوان URL الجذري (أي `''`)، يعيد الموجِّه توجيه ذلك المستخدم إلى الصفحة `'/dashboard'`.

أما الصفحات اللاحقة (مثل `/login` و`/about` و`/product/id` وغيرها) فتُتجاهَل ولا تشغّل إعادة التوجيه.

TIP: انتبه عند إعداد إعادة توجيه في الصفحة الجذرية (أي `"/"` أو `""`). فإذا لم تضبط `pathMatch: 'full'`، فسيعيد الموجِّه توجيه جميع عناوين URL.

لتوضيح ذلك أكثر، لو استخدم مثال `news` من القسم السابق `pathMatch: 'full'` بدلًا من ذلك:

```ts
export const routes: Routes = [{path: 'news', redirectTo: '/blog', pathMatch: 'full'}];
```

فهذا يعني أن:

1. المسار `/news` وحده سيُعاد توجيهه إلى `/blog`.
2. أي مقاطع لاحقة مثل `/news/articles` أو `/news/articles/1` لن يُعاد توجيهها إلى البادئة الجديدة `/blog`.

## إعادة التوجيه المشروطة {#conditional-redirects}

يمكن للخاصية `redirectTo` أيضًا أن تقبل دالة، وذلك لإضافة منطق إلى كيفية إعادة توجيه المستخدمين.

لا تملك [الدالة](api/router/RedirectFunction) وصولًا إلا إلى جزء من بيانات [`ActivatedRouteSnapshot`](api/router/ActivatedRouteSnapshot)، لأن بعض البيانات لا تكون معروفة بدقة في مرحلة مطابقة المسار. ومن أمثلتها: عناوين الصفحات المحلولة، والمكوّنات (components) المحمّلة تحميلًا كسولًا، وغيرها.

تُرجع الدالة عادةً سلسلة نصية أو [`URLTree`](api/router/UrlTree)، لكن يمكنها أيضًا أن تُرجع كائنًا قابلًا للمراقبة (observable) أو Promise.

إليك مثالًا يُعاد فيه توجيه المستخدم إلى قوائم طعام مختلفة بحسب الوقت من اليوم:

```ts
import {Routes} from '@angular/router';
import {Menu} from './menu';

export const routes: Routes = [
  {
    path: 'restaurant/:location/menu',
    pathMatch: 'full',
    redirectTo: (activatedRouteSnapshot) => {
      const location = activatedRouteSnapshot.params['location'];
      const currentHour = new Date().getHours();

      // Check if user requested a specific meal via query parameter
      if (activatedRouteSnapshot.queryParams['meal']) {
        return `/restaurant/${location}/menu/${activatedRouteSnapshot.queryParams['meal']}`;
      }

      // Auto-redirect based on time of day
      if (currentHour >= 5 && currentHour < 11) {
        return `/restaurant/${location}/menu/breakfast`;
      } else if (currentHour >= 11 && currentHour < 17) {
        return `/restaurant/${location}/menu/lunch`;
      } else {
        return `/restaurant/${location}/menu/dinner`;
      }
    },
  },

  // Destination routes
  {path: 'restaurant/:location/menu/breakfast', component: Menu},
  {path: 'restaurant/:location/menu/lunch', component: Menu},
  {path: 'restaurant/:location/menu/dinner', component: Menu},

  // Default redirect
  {path: '', redirectTo: '/restaurant/downtown/menu', pathMatch: 'full'},
];
```

لمعرفة المزيد، اطّلع على [توثيق API الخاص بـ RedirectFunction](api/router/RedirectFunction).

## إعادة التوجيه من المكوّنات والموارد باستخدام `RedirectCommand` {#redirecting-from-components-and-resources-with-redirectcommand}

بالإضافة إلى عمليات إعادة التوجيه الثابتة والمعتمدة على الدوال في المسارات، يمكن للمكوّنات وموارد المسار تشغيل إعادة التوجيه بأسلوب أمري (imperatively) برمي `RedirectCommand`. ويفيد هذا خصوصًا في إعادة توجيه المستخدمين غير المصادَق عليهم أو في معالجة فحوصات التخويل الديناميكية أثناء جلب البيانات:

```angular-ts
import {Component, inject, resource} from '@angular/core';
import {Router, RedirectCommand} from '@angular/router';

@Component({
  selector: 'app-account',
  template: `<p>Account: {{ accountData.value()?.name }}</p>`,
})
export class AccountPage {
  private router = inject(Router);

  accountData = resource({
    loader: async () => {
      const response = await fetch('/api/account');
      if (response.status === 401) {
        // Redirects to /login once the template reads `accountData.value()`
        throw new RedirectCommand(this.router.parseUrl('/login'));
      }
      return response.json();
    },
  });
}
```

عند رمي `RedirectCommand` داخل الدالة البانية (constructor) لمكوّن موجَّه، أو خطّاف دورة حياة، أو محمِّل (loader) مورد مسار، يعترض موجِّه Angular الأمر ويبدأ التنقل إلى عنوان URL المستهدف تلقائيًا.

IMPORTANT: يخزّن `resource()` الخاص بالمكوّن الخطأ الصادر من محمِّله ويرميه عند قراءة `value()`، لذا لا تحدث إعادة التوجيه إلا إذا قرأ القالب (template) القيمة. وفحص `hasValue()` أولًا يمنع إعادة التوجيه، لأنه يُرجع `false` للمورد الفاشل. كما تتطلب عمليات إعادة التوجيه التي تُشغَّل أثناء عرض المكوّن [`withErrorBoundaries()`](/guide/routing/error-boundaries#global-error-boundary-configuration).

## الخطوات التالية {#next-steps}

لمزيد من المعلومات حول الخاصية `redirectTo`، اطّلع على [توثيق API](api/router/Route#redirectTo).
لمعرفة المزيد عن حدود الأخطاء (error boundaries) والتقاط إخفاقات المكوّنات، راجع [دليل حدود الأخطاء](/guide/routing/error-boundaries).
