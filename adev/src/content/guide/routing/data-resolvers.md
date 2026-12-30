# الـ data resolvers

تتيح لك الـ data resolvers جلب البيانات قبل الانتقال إلى الـ route، مما يضمن حصول الـ components على البيانات التي تحتاجها قبل العرض. ويمكن أن يساعد ذلك على تجنّب الحاجة إلى حالات التحميل (loading state)، ويحسّن تجربة المستخدم بالتحميل المسبق للبيانات الأساسية.

TIP: إذا كان تطبيقك يستخدم الـ signals في Angular، ففكّر في استخدام [الـ route resources](/guide/routing/data-fetching-with-resources) لجلب البيانات تفاعليًا (reactive) عبر الـ APIs الخاصة بـ `Resource` مع دعم مدمج لتحميل البيانات دون حجب التنقل.

## ما الـ data resolvers؟ {#what-are-data-resolvers}

الـ data resolver هو service ينفّذ الدالة `ResolveFn`. يعمل قبل تفعيل الـ route، ويمكنه جلب البيانات من الـ APIs أو قواعد البيانات أو مصادر أخرى. وتصبح البيانات المحلولة متاحة للـ component عبر `ActivatedRoute`.

تستطيع الـ data resolvers الوصول إلى [الـ services المتوفّرة على مستوى الـ route](guide/di/defining-dependency-providers#route-providers)، وكذلك إلى المعلومات الخاصة بالـ route عبر الوسيط `route`.

## لماذا تستخدم الـ data resolvers؟ {#why-use-data-resolvers}

تحل الـ data resolvers تحديات الـ routing الشائعة:

- **منع الحالات الفارغة (empty state)**: تتلقى الـ components البيانات فور تحميلها
- **تجربة مستخدم أفضل**: لا مؤشرات تحميل دوّارة للبيانات المهمة
- **معالجة الأخطاء**: عالج أخطاء جلب البيانات قبل التنقل
- **اتساق البيانات**: تأكد من توفر البيانات المطلوبة قبل العرض، وهو أمر مهم للـ SSR

## إنشاء resolver {#creating-a-resolver}

تنشئ resolver بكتابة دالة (function) من النوع `ResolveFn`.

وهي تتلقى `ActivatedRouteSnapshot` و`RouterStateSnapshot` معاملَين (parameters) لها.

إليك resolver يحصل على معلومات المستخدم قبل عرض الـ route باستخدام الدالة [`inject`](api/core/inject):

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

## إعداد الـ routes باستخدام الـ resolvers {#configuring-routes-with-resolvers}

عندما تريد إضافة data resolver واحد أو أكثر إلى route، يمكنك إضافته تحت المفتاح `resolve` في إعداد الـ route. ويعرّف النوع `Routes` بنية إعداد الـ routes:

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

## الوصول إلى البيانات المحلولة في الـ components {#accessing-resolved-data-in-components}

### استخدام ActivatedRoute {#using-activatedroute}

يمكنك الوصول إلى البيانات المحلولة في component بتحويل الـ observable `data` من `ActivatedRoute` إلى signal باستخدام الدالة `toSignal`:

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

ثمة طريقة مختلفة للوصول إلى البيانات المحلولة، وهي استخدام `withComponentInputBinding()` عند إعداد الـ router باستخدام `provideRouter`. ويتيح ذلك تمرير البيانات المحلولة مباشرةً بوصفها inputs للـ component:

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter, withComponentInputBinding} from '@angular/router';
import {routes} from './app.routes';

bootstrapApplication(App, {
  providers: [provideRouter(routes, withComponentInputBinding())],
});
```

بهذا الإعداد، يمكنك أن تعرّف في الـ component الـ inputs التي تطابق مفاتيح الـ resolvers باستخدام الدالة `input`، و`input.required` للـ inputs المطلوبة:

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

توفر هذه الطريقة أمانًا أفضل للأنواع (type safety)، وتلغي الحاجة إلى حقن `ActivatedRoute` لمجرد الوصول إلى البيانات المحلولة.

## معالجة الأخطاء في الـ resolvers {#error-handling-in-resolvers}

من المهم، في حال فشل التنقل، أن تعالج الأخطاء معالجة سليمة في الـ data resolvers. وإلا فسيقع `NavigationError` ويفشل الانتقال إلى الـ route الحالي، مما يؤدي إلى تجربة سيئة لمستخدميك.

توجد ثلاث طرق رئيسية لمعالجة الأخطاء مع الـ data resolvers:

1. توحيد معالجة الأخطاء في `withNavigationErrorHandler`
2. إدارة الأخطاء بالـ subscription في أحداث (event) الـ router
3. معالجة الأخطاء مباشرةً في الـ resolver

### توحيد معالجة الأخطاء في `withNavigationErrorHandler` {#centralize-error-handling-in-withnavigationerrorhandler}

توفر الميزة [`withNavigationErrorHandler`](api/router/withNavigationErrorHandler) طريقة موحّدة لمعالجة جميع أخطاء التنقل، بما فيها الناتجة عن فشل الـ data resolvers. تُبقي هذه الطريقة منطق معالجة الأخطاء في مكان واحد، وتمنع تكرار شيفرة معالجة الأخطاء في الـ resolvers.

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

بهذا الإعداد، يمكن للـ resolvers التركيز على جلب البيانات، وترك إدارة حالات الأخطاء للمعالج (handler) الموحّد:

```ts
export const userResolver: ResolveFn<User> = (route) => {
  const userStore = inject(UserStore);
  const userId = route.paramMap.get('id')!;
  // No need for explicit error handling - let it bubble up
  return userStore.getUser(userId);
};
```

### إدارة الأخطاء بالـ subscription في أحداث الـ router {#managing-errors-through-a-subscription-to-router-events}

يمكنك أيضًا معالجة أخطاء الـ resolvers بعمل subscribe في أحداث (event) الـ router والاستماع إلى أحداث `NavigationError`. تمنحك هذه الطريقة تحكمًا أدق في معالجة الأخطاء، وتتيح لك تنفيذ منطق مخصص للتعافي منها.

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

### معالجة الأخطاء مباشرةً في الـ resolver {#handling-errors-directly-in-the-resolver}

إليك مثالًا محدَّثًا على `userResolver` يسجّل الخطأ ويعود إلى الصفحة العامة `/users` باستخدام الـ service `Router`:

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

مع أن الـ data resolvers تمنع ظهور حالات التحميل (state) داخل الـ components، فإنها تطرح اعتبارًا آخر في تجربة المستخدم: التنقل محجوب ما دامت الـ resolvers تعمل. وقد يلاحظ المستخدمون تأخرًا بين النقر على رابط ورؤية الـ route الجديد، خصوصًا مع طلبات (request) الشبكة البطيئة.

TIP: لتجنّب حجب التنقل وعرض الـ components فورًا مع هياكل تحميل (skeleton) أو مؤشرات تحميل، استخدم [الـ route resources غير الحاجبة](/guide/routing/data-fetching-with-resources#blocking-and-non-blocking-resources).

### تقديم إشعار بحالة التنقل {#providing-navigation-feedback}

لتحسين تجربة المستخدم أثناء تنفيذ الـ resolvers، يمكنك الاستماع إلى أحداث (event) الـ router وعرض مؤشرات تحميل:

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

تضمن هذه الطريقة أن يتلقى المستخدمون إشعارًا مرئيًا بأن التنقل جارٍ بينما تجلب الـ resolvers البيانات.

## أفضل الممارسات {#best-practices}

- **أبقِ الـ resolvers خفيفة**: يجب أن تجلب الـ resolvers البيانات الأساسية فقط، لا كل ما قد تحتاجه الصفحة
- **عالج الأخطاء**: تذكّر دائمًا معالجة الأخطاء معالجة سليمة لتقديم أفضل تجربة ممكنة للمستخدمين
- **استخدم الـ caching**: فكّر في حفظ البيانات المحلولة في الـ cache لتحسين الأداء
- **راعِ تجربة التنقل**: أضف مؤشرات تحميل لتنفيذ الـ resolvers، لأن التنقل محجوب أثناء جلب البيانات
- **ضع مهلًا زمنية معقولة**: تجنّب الـ resolvers التي قد تبقى معلّقة بلا نهاية وتحجب التنقل
- **أمان الأنواع (type safety)**: استخدم واجهات (interface) TypeScript للبيانات المحلولة

## قراءة البيانات المحلولة في الـ route الأب داخل الـ resolvers الأبناء {#reading-parent-resolved-data-in-child-resolvers}

تُنفَّذ الـ resolvers بالتتابع من الأب (parent) إلى الابن (child). فعندما يعرّف الـ route الأب resolver، تكون بياناته المحلولة متاحة للـ resolvers الأبناء التي تعمل بعده.

NOTE: لأن الـ resolvers تُنفَّذ بالتتابع من الأب إلى الابن، يضيف كل مستوى متداخل (nested) إلى إجمالي وقت انتظار التنقل (الـ network waterfall). إذا كانت الـ routes الأبناء لا تعتمد على بيانات الأب، ففكّر في [الـ route resources](/guide/routing/data-fetching-with-resources)، التي تُنفَّذ في الوقت نفسه (concurrent) عبر جميع الـ routes.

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
  <docs-pill href="/guide/routing/data-fetching-with-resources" title="جلب البيانات باستخدام الـ resources"/>
  <docs-pill href="/guide/routing/route-guards" title="التحكم في الوصول إلى الـ routes باستخدام الـ guards"/>
</docs-pill-row>
