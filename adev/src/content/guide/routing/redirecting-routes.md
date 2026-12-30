# عمل redirect للـ routes

تتيح لك الـ redirects الخاصة بالـ routes نقل المستخدمين تلقائيًا من route إلى آخر. ويمكنك تشبيهها بإعادة توجيه البريد، حيث يُرسَل البريد المخصص لعنوان ما إلى عنوان آخر. ويفيد هذا في التعامل مع عناوين URL القديمة، أو تنفيذ الـ routes الافتراضية، أو إدارة التحكم في الوصول.

## كيفية إعداد الـ redirects {#how-to-configure-redirects}

يمكنك تعريف الـ redirects في إعداد الـ routes باستخدام الخاصية `redirectTo`. وتقبل هذه الخاصية (property) سلسلة نصية (string).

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

في هذا المثال، توجد ثلاث redirects:

1. عندما يزور المستخدم المسار `/marketing`، يُجرى له redirect إلى `/newsletter`.
2. عندما يزور المستخدم أي مسار من الصورة `/legacy-user/:id`، يُوجَّه إلى المسار المقابل `/users/:id`.
3. عندما يزور المستخدم أي مسار غير معرّف في الـ router، يُجرى له redirect إلى صفحة تسجيل الدخول بسبب تعريف مسار محرف البدل `**`.

## فهم `pathMatch` {#understanding-pathmatch}

تمكّن الخاصية `pathMatch` في الـ routes المطورين من التحكم في كيفية مطابقة Angular لعنوان URL مع الـ routes.

تقبل `pathMatch` قيمتين:

| القيمة     | الوصف                                        |
| ---------- | -------------------------------------------- |
| `'full'`   | يجب أن يتطابق مسار URL كاملًا تمامًا         |
| `'prefix'` | يكفي أن تتطابق بداية عنوان URL فقط           |

تستخدم جميع الـ redirects استراتيجية `prefix` افتراضيًا.

### `pathMatch: 'prefix'`

`pathMatch: 'prefix'` هي الاستراتيجية الافتراضية، وهي مثالية عندما تريد من الـ router في Angular أن يطابق جميع الـ routes اللاحقة عند إطلاق الـ redirect.

```ts
export const routes: Routes = [
  // This redirect route is equivalent to…
  {path: 'news', redirectTo: 'blog'},

  // This explicitly defined route redirect pathMatch
  {path: 'news', redirectTo: 'blog', pathMatch: 'prefix'},
];
```

في هذا المثال، يُجرى redirect لجميع الـ routes المسبوقة بـ `news` إلى ما يقابلها تحت `/blog`. وإليك بعض الأمثلة التي يُجرى فيها redirect للمستخدمين عند زيارة البادئة القديمة `news`:

- يُجرى redirect من `/news` إلى `/blog`
- يُجرى redirect من `/news/article` إلى `/blog/article`
- يُجرى redirect من `/news/article/:id` إلى `/blog/article/:id`

### `pathMatch: 'full'`

وعلى الجانب الآخر، تفيد `pathMatch: 'full'` عندما تريد من الـ router في Angular ألا يُجري redirect إلا من مسار محدد.

```ts
export const routes: Routes = [{path: '', redirectTo: '/dashboard', pathMatch: 'full'}];
```

في هذا المثال، كلما زار المستخدم عنوان URL الجذري (أي `''`)، يُجري الـ router redirect لذلك المستخدم إلى الصفحة `'/dashboard'`.

أما الصفحات اللاحقة (مثل `/login` و`/about` و`/product/id` وغيرها) فتُتجاهَل ولا تُطلق redirect.

TIP: انتبه عند إعداد redirect في الصفحة الجذرية (أي `"/"` أو `""`). فإذا لم تضبط `pathMatch: 'full'`، فسيُجري الـ router redirect لجميع عناوين URL.

لتوضيح ذلك أكثر، لو استخدم مثال `news` من القسم السابق `pathMatch: 'full'` بدلًا من ذلك:

```ts
export const routes: Routes = [{path: 'news', redirectTo: '/blog', pathMatch: 'full'}];
```

فهذا يعني أن:

1. المسار `/news` وحده سيُجرى له redirect إلى `/blog`.
2. أي مقاطع لاحقة مثل `/news/articles` أو `/news/articles/1` لن يُجرى لها redirect إلى البادئة الجديدة `/blog`.

## الـ redirects المشروطة {#conditional-redirects}

يمكن للخاصية `redirectTo` أيضًا أن تقبل دالة (function)، وذلك لإضافة منطق إلى كيفية عمل redirect للمستخدمين.

لا تملك [الدالة](api/router/RedirectFunction) وصولًا إلا إلى جزء من بيانات [`ActivatedRouteSnapshot`](api/router/ActivatedRouteSnapshot)، لأن بعض البيانات لا تكون معروفة بدقة في مرحلة مطابقة الـ route. ومن أمثلتها: عناوين الصفحات المحلولة، والـ components المحمّلة بأسلوب lazy، وغيرها.

تُرجع الدالة عادةً سلسلة نصية (string) أو [`URLTree`](api/router/UrlTree)، لكن يمكنها أيضًا أن تُرجع observable أو promise.

إليك مثالًا يُجرى فيه redirect للمستخدم إلى قوائم طعام مختلفة بحسب الوقت من اليوم:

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

لمعرفة المزيد، اطّلع على [توثيق الـ API الخاص بـ RedirectFunction](api/router/RedirectFunction).

## عمل redirect من الـ components والـ resources باستخدام `RedirectCommand` {#redirecting-from-components-and-resources-with-redirectcommand}

بالإضافة إلى الـ redirects الثابتة والمعتمدة على الدوال (function) في الـ routes، يمكن للـ components والـ route resources إطلاق redirect بأسلوب أمري (imperative) برمي `RedirectCommand`. ويفيد هذا خصوصًا في عمل redirect للمستخدمين غير المصادَق عليهم أو في معالجة فحوصات التخويل الديناميكية أثناء جلب البيانات:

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

عند رمي `RedirectCommand` داخل الـ constructor الخاص بـ component مرتبط بـ route، أو الـ lifecycle hook، أو محمِّل (loader) الـ route resource، يعترض الـ router في Angular الأمر ويبدأ التنقل إلى عنوان URL المستهدف تلقائيًا.

IMPORTANT: يخزّن `resource()` الخاص بالـ component الخطأ الصادر من محمِّله ويرميه عند قراءة `value()`، لذا لا يحدث الـ redirect إلا إذا قرأ الـ template القيمة. وفحص `hasValue()` أولًا يمنع الـ redirect، لأنه يُرجع `false` للـ resource الفاشل. كما تتطلب الـ redirects التي تُطلق أثناء عرض الـ component [`withErrorBoundaries()`](/guide/routing/error-boundaries#global-error-boundary-configuration).

## الخطوات التالية {#next-steps}

لمزيد من المعلومات حول الخاصية `redirectTo`، اطّلع على [توثيق الـ API](api/router/Route#redirectTo).
لمعرفة المزيد عن حدود الأخطاء (error boundaries) والتقاط إخفاقات الـ components، راجع [دليل حدود الأخطاء](/guide/routing/error-boundaries).
