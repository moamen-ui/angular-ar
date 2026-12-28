# محلِّلات البيانات

تتيح لك محلِّلات البيانات (data resolvers) جلب البيانات قبل الانتقال إلى مسار (route)، مما يضمن حصول مكوّناتك (components) على البيانات التي تحتاجها قبل العرض. ويمكن أن يساعد ذلك على تجنّب الحاجة إلى حالات التحميل، ويحسّن تجربة المستخدم بالتحميل المسبق للبيانات الأساسية.

TIP: إذا كان تطبيقك يستخدم إشارات Angular (Angular Signals)، ففكّر في استخدام [موارد المسارات](/guide/routing/data-fetching-with-resources) لجلب البيانات تفاعليًا عبر واجهات `Resource` مع دعم مدمج لتحميل البيانات دون حجب التنقل.

## ما محلِّلات البيانات؟ {#what-are-data-resolvers}

محلِّل البيانات خدمة (service) تنفّذ الدالة `ResolveFn`. يعمل قبل تفعيل المسار، ويمكنه جلب البيانات من واجهات برمجية أو قواعد البيانات أو مصادر أخرى. وتصبح البيانات المحلولة متاحة للمكوّن عبر `ActivatedRoute`.

تستطيع محلِّلات البيانات الوصول إلى [الخدمات المقدَّمة على مستوى المسار](guide/di/defining-dependency-providers#route-providers)، وكذلك إلى المعلومات الخاصة بالمسار عبر الوسيط `route`.

## لماذا تستخدم محلِّلات البيانات؟ {#why-use-data-resolvers}

تحل محلِّلات البيانات تحديات توجيه شائعة:

- **منع الحالات الفارغة**: تتلقى المكوّنات البيانات فور تحميلها
- **تجربة مستخدم أفضل**: لا مؤشرات تحميل دوّارة للبيانات المهمة
- **معالجة الأخطاء**: عالج أخطاء جلب البيانات قبل التنقل
- **اتساق البيانات**: تأكد من توفر البيانات المطلوبة قبل العرض، وهو أمر مهم للعرض من جهة الخادم (SSR)

## إنشاء محلِّل {#creating-a-resolver}

تنشئ محلِّلًا بكتابة دالة من النوع `ResolveFn`.

وهي تتلقى `ActivatedRouteSnapshot` و`RouterStateSnapshot` معاملَين لها.

إليك محلِّلًا يحصل على معلومات المستخدم قبل عرض المسار باستخدام الدالة [`inject`](api/core/inject):

```ts
import {inject} from '@angular/core';
import {UserStore, SettingsStore} from './user-store';
import type {ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot} from '@angular/router';
import type {User, Settings} from './types';

export const userResolver: ResolveFn<User> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const userStore = inject(UserStore);
  const userId = route.paramMap.get('id')!;
  return userStore.getUser(userId);
};

export const settingsResolver: ResolveFn<Settings> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const settingsStore = inject(SettingsStore);
  const userId = route.paramMap.get('id')!;
  return settingsStore.getUserSettings(userId);
};
```

## إعداد المسارات باستخدام المحلِّلات {#configuring-routes-with-resolvers}

عندما تريد إضافة محلِّل بيانات واحد أو أكثر إلى مسار، يمكنك إضافته تحت المفتاح `resolve` في إعداد المسار. ويعرّف النوع `Routes` بنية إعداد المسارات:

```ts
import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'user/:id',
    component: UserDetail,
    resolve: {
      user: userResolver,
      settings: settingsResolver,
    },
  },
];
```

يمكنك معرفة المزيد عن [إعداد `resolve` في توثيق API](api/router/Route#resolve).

## الوصول إلى البيانات المحلولة في المكوّنات {#accessing-resolved-data-in-components}

### استخدام ActivatedRoute {#using-activatedroute}

يمكنك الوصول إلى البيانات المحلولة في مكوّن بتحويل الكائن القابل للمراقبة (observable) `data` من `ActivatedRoute` إلى إشارة (signal) باستخدام الدالة `toSignal`:

```angular-ts
import {Component, inject, computed} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import type {User, Settings} from './types';

@Component({
  template: `
    <h1>{{ user().name }}</h1>
    <p>{{ user().email }}</p>
    <div>Theme: {{ settings().theme }}</div>
  `,
})
export class UserDetail {
  private route = inject(ActivatedRoute);
  private data = toSignal(this.route.data, {requireSync: true});
  user = computed(() => this.data().user as User);
  settings = computed(() => this.data().settings as Settings);
}
```

### استخدام withComponentInputBinding {#using-withcomponentinputbinding}

ثمة طريقة مختلفة للوصول إلى البيانات المحلولة، وهي استخدام `withComponentInputBinding()` عند إعداد الموجِّه (Router) باستخدام `provideRouter`. ويتيح ذلك تمرير البيانات المحلولة مباشرةً بوصفها مُدخلات للمكوّن:

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter, withComponentInputBinding} from '@angular/router';
import {routes} from './app.routes';

bootstrapApplication(App, {
  providers: [provideRouter(routes, withComponentInputBinding())],
});
```

بهذا الإعداد، يمكنك أن تعرّف في مكوّنك مُدخلات تطابق مفاتيح المحلِّلات باستخدام الدالة `input`، و`input.required` للمُدخلات المطلوبة:

```angular-ts
import {Component, input} from '@angular/core';
import type {User, Settings} from './types';

@Component({
  template: `
    <h1>{{ user().name }}</h1>
    <p>{{ user().email }}</p>
    <div>Theme: {{ settings().theme }}</div>
  `,
})
export class UserDetail {
  user = input.required<User>();
  settings = input.required<Settings>();
}
```

توفر هذه الطريقة أمانًا أفضل للأنواع، وتلغي الحاجة إلى حقن `ActivatedRoute` لمجرد الوصول إلى البيانات المحلولة.

## معالجة الأخطاء في المحلِّلات {#error-handling-in-resolvers}

من المهم، في حال فشل التنقل، أن تعالج الأخطاء معالجة سليمة في محلِّلات البيانات. وإلا فسيقع `NavigationError` ويفشل الانتقال إلى المسار الحالي، مما يؤدي إلى تجربة سيئة لمستخدميك.

توجد ثلاث طرق رئيسية لمعالجة الأخطاء مع محلِّلات البيانات:

1. توحيد معالجة الأخطاء في `withNavigationErrorHandler`
2. إدارة الأخطاء بالاشتراك في أحداث الموجِّه
3. معالجة الأخطاء مباشرةً في المحلِّل

### توحيد معالجة الأخطاء في `withNavigationErrorHandler` {#centralize-error-handling-in-withnavigationerrorhandler}

توفر الميزة [`withNavigationErrorHandler`](api/router/withNavigationErrorHandler) طريقة موحّدة لمعالجة جميع أخطاء التنقل، بما فيها الناتجة عن فشل محلِّلات البيانات. تُبقي هذه الطريقة منطق معالجة الأخطاء في مكان واحد، وتمنع تكرار شيفرة معالجة الأخطاء في المحلِّلات.

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter, Router, withNavigationErrorHandler} from '@angular/router';
import {inject} from '@angular/core';
import {routes} from './app.routes';

bootstrapApplication(App, {
  providers: [
    provideRouter(
      routes,
      withNavigationErrorHandler((error) => {
        const router = inject(Router);

        if (error.error?.message) {
          console.error('Navigation error occurred:', error.error.message);
        }

        router.navigate(['/error']);
      }),
    ),
  ],
});
```

بهذا الإعداد، يمكن لمحلِّلاتك التركيز على جلب البيانات، وترك إدارة حالات الأخطاء للمعالج الموحّد:

```ts
export const userResolver: ResolveFn<User> = (route) => {
  const userStore = inject(UserStore);
  const userId = route.paramMap.get('id')!;
  // No need for explicit error handling - let it bubble up
  return userStore.getUser(userId);
};
```

### إدارة الأخطاء بالاشتراك في أحداث الموجِّه {#managing-errors-through-a-subscription-to-router-events}

يمكنك أيضًا معالجة أخطاء المحلِّلات بالاشتراك (subscribe) في أحداث الموجِّه والاستماع إلى أحداث `NavigationError`. تمنحك هذه الطريقة تحكمًا أدق في معالجة الأخطاء، وتتيح لك تنفيذ منطق مخصص للتعافي منها.

```angular-ts
import {Component, inject, signal} from '@angular/core';
import {Router, NavigationError, RouterOutlet} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    @if (errorMessage()) {
      <div class="error-banner">
        {{ errorMessage() }}
        <button (click)="retryNavigation()">Retry</button>
      </div>
    }
    <router-outlet />
  `,
})
export class App {
  private router = inject(Router);
  private lastFailedUrl = signal('');

  private navigationErrors = toSignal(
    this.router.events.pipe(
      map((event) => {
        if (event instanceof NavigationError) {
          this.lastFailedUrl.set(event.url);

          if (event.error) {
            console.error('Navigation error', event.error);
          }

          return 'Navigation failed. Please try again.';
        }
        return '';
      }),
    ),
    {initialValue: ''},
  );

  errorMessage = this.navigationErrors;

  retryNavigation() {
    if (this.lastFailedUrl()) {
      this.router.navigateByUrl(this.lastFailedUrl());
    }
  }
}
```

تفيد هذه الطريقة بوجه خاص عندما تحتاج إلى:

- تنفيذ منطق مخصص لإعادة المحاولة عند فشل التنقل
- عرض رسائل خطأ محددة بحسب نوع الفشل
- تتبّع حالات فشل التنقل لأغراض التحليلات

### معالجة الأخطاء مباشرةً في المحلِّل {#handling-errors-directly-in-the-resolver}

إليك مثالًا محدَّثًا على `userResolver` يسجّل الخطأ ويعود إلى الصفحة العامة `/users` باستخدام خدمة `Router`:

```ts
import {inject} from '@angular/core';
import {ResolveFn, RedirectCommand, Router} from '@angular/router';
import {catchError, of, EMPTY} from 'rxjs';
import {UserStore} from './user-store';
import type {User} from './types';

export const userResolver: ResolveFn<User | RedirectCommand> = (route) => {
  const userStore = inject(UserStore);
  const router = inject(Router);
  const userId = route.paramMap.get('id')!;

  return userStore.getUser(userId).pipe(
    catchError((error) => {
      console.error('Failed to load user:', error);
      return of(new RedirectCommand(router.parseUrl('/users')));
    }),
  );
};
```

## اعتبارات التحميل أثناء التنقل {#navigation-loading-considerations}

مع أن محلِّلات البيانات تمنع ظهور حالات التحميل داخل المكوّنات، فإنها تطرح اعتبارًا آخر في تجربة المستخدم: التنقل محجوب ما دامت المحلِّلات تعمل. وقد يلاحظ المستخدمون تأخرًا بين النقر على رابط ورؤية المسار الجديد، خصوصًا مع طلبات الشبكة البطيئة.

TIP: لتجنّب حجب التنقل وعرض المكوّنات فورًا مع هياكل تحميل (skeleton) أو مؤشرات تحميل، استخدم [موارد المسارات غير الحاجبة](/guide/routing/data-fetching-with-resources#blocking-and-non-blocking-resources).

### تقديم إشعار بحالة التنقل {#providing-navigation-feedback}

لتحسين تجربة المستخدم أثناء تنفيذ المحلِّلات، يمكنك الاستماع إلى أحداث الموجِّه وعرض مؤشرات تحميل:

```angular-ts
import {Component, computed, inject} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    @if (isNavigating()) {
      <div class="loading-bar">Loading...</div>
    }
    <router-outlet />
  `,
})
export class App {
  private router = inject(Router);
  isNavigating = computed(() => !!this.router.currentNavigation());
}
```

تضمن هذه الطريقة أن يتلقى المستخدمون إشعارًا مرئيًا بأن التنقل جارٍ بينما تجلب المحلِّلات البيانات.

## أفضل الممارسات {#best-practices}

- **أبقِ المحلِّلات خفيفة**: يجب أن تجلب المحلِّلات البيانات الأساسية فقط، لا كل ما قد تحتاجه الصفحة
- **عالج الأخطاء**: تذكّر دائمًا معالجة الأخطاء معالجة سليمة لتقديم أفضل تجربة ممكنة للمستخدمين
- **استخدم التخزين المؤقت**: فكّر في تخزين البيانات المحلولة مؤقتًا لتحسين الأداء
- **راعِ تجربة التنقل**: أضف مؤشرات تحميل لتنفيذ المحلِّلات، لأن التنقل محجوب أثناء جلب البيانات
- **ضع مهلًا زمنية معقولة**: تجنّب المحلِّلات التي قد تبقى معلّقة بلا نهاية وتحجب التنقل
- **أمان الأنواع**: استخدم واجهات TypeScript للبيانات المحلولة

## قراءة البيانات المحلولة في المسار الأب داخل محلِّلات الأبناء {#reading-parent-resolved-data-in-child-resolvers}

تُنفَّذ المحلِّلات بالتتابع من الأب إلى الابن. فعندما يعرّف المسار الأب محلِّلًا، تكون بياناته المحلولة متاحة لمحلِّلات الأبناء التي تعمل بعده.

NOTE: لأن المحلِّلات تُنفَّذ بالتتابع من الأب إلى الابن، يضيف كل مستوى متداخل إلى إجمالي وقت انتظار التنقل (تعاقب طلبات الشبكة، network waterfall). إذا كانت مساراتك الفرعية لا تعتمد على بيانات الأب، ففكّر في [موارد المسارات](/guide/routing/data-fetching-with-resources)، التي تُنفَّذ بالتزامن عبر جميع المسارات.

```ts
import {inject} from '@angular/core';
import {provideRouter, ActivatedRouteSnapshot} from '@angular/router';
import {userResolver} from './resolvers';
import {UserPosts} from './pages';
import {PostService} from './services';
import type {User} from './types';

provideRouter([
  {
    path: 'users/:id',
    resolve: {user: userResolver}, // user resolver in the parent route
    children: [
      {
        path: 'posts',
        component: UserPosts,
        // route.data.user is available here while this resolver runs
        resolve: {
          posts: (route: ActivatedRouteSnapshot) => {
            const postService = inject(PostService);
            const user = route.parent?.data['user'] as User; // parent data
            const userId = user.id;
            return postService.getPostByUser(userId);
          },
        },
      },
    ],
  },
]);
```

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill href="/guide/routing/data-fetching-with-resources" title="جلب البيانات باستخدام الموارد"/>
  <docs-pill href="/guide/routing/route-guards" title="التحكم في الوصول إلى المسارات باستخدام الحرّاس"/>
</docs-pill-row>
