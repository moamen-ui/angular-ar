# اختبار التوجيه والتنقل

اختبار التوجيه (routing) والتنقل (navigation) أمر أساسي لضمان أن يعمل تطبيقك بشكل صحيح عندما ينتقل المستخدمون بين المسارات المختلفة. يتناول هذا الدليل استراتيجيات متعددة لاختبار وظائف التوجيه في تطبيقات Angular.

## المتطلبات المسبقة {#prerequisites}

يفترض هذا الدليل أنك على دراية بالأدوات والمكتبات التالية:

- **[Vitest](https://vitest.dev/)** - إطار عمل لاختبار JavaScript يوفر صياغة الاختبارات (`describe` و`it` و`expect`)
- **[Angular Testing Utilities](guide/testing)** - أدوات الاختبار المضمنة في Angular ([`TestBed`](api/core/testing/TestBed) و[`ComponentFixture`](api/core/testing/ComponentFixture))
- **[`RouterTestingHarness`](api/router/testing/RouterTestingHarness)** - أداة تسخير الاختبار (test harness) لاختبار المكوّنات الموجَّهة، وتتضمن إمكانيات للتنقل واختبار المكوّنات

## سيناريوهات الاختبار {#testing-scenarios}

### معاملات المسار {#route-parameters}

تعتمد المكوّنات كثيرًا على معاملات المسار (route parameters) المأخوذة من عنوان URL لجلب البيانات، مثل معرّف المستخدم في صفحة الملف الشخصي.

يوضح المثال التالي كيفية اختبار مكوّن `UserProfile` الذي يعرض معرّف المستخدم المأخوذ من المسار.

```ts { header: 'user-profile.spec.ts'}
import {TestBed} from '@angular/core/testing';
import {provideRouter, Router} from '@angular/router';
import {RouterTestingHarness} from '@angular/router/testing';
import {UserProfile} from './user-profile';

describe('UserProfile', () => {
  it('should display user ID from route parameters', async () => {
    TestBed.configureTestingModule({
      imports: [UserProfile],
      providers: [provideRouter([{path: 'user/:id', component: UserProfile}])],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/user/123', UserProfile);

    expect(harness.routeNativeElement?.textContent).toContain('User Profile: 123');
  });
});
```

```angular-ts {header: 'user-profile.ts'}
import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
  template: '<h1>User Profile: {{userId}}</h1>',
})
export class UserProfile {
  private route = inject(ActivatedRoute);
  userId: string | null = this.route.snapshot.paramMap.get('id');
}
```

### حرّاس المسارات {#route-guards}

تتحكم حرّاس المسارات (route guards) في الوصول إلى المسارات بناءً على شروط مثل المصادقة أو الأذونات. عند اختبار الحرّاس، ركّز على محاكاة (mocking) التبعيات والتحقق من نتائج التنقل.

يختبر المثال التالي حارسًا باسم `authGuard` يسمح بالتنقل للمستخدمين المصادَق عليهم، ويعيد توجيه المستخدمين غير المصادَق عليهم إلى صفحة تسجيل الدخول.

```ts {header: 'auth.guard.spec.ts'}
import {describe, expect, it, vi, type Mocked} from 'vitest';
import {RouterTestingHarness} from '@angular/router/testing';
import {provideRouter, Router} from '@angular/router';
import {authGuard} from './auth.guard';
import {AuthStore} from './auth-store';
import {Component} from '@angular/core';
import {TestBed} from '@angular/core/testing';

@Component({template: '<h1>Protected Page</h1>'})
class Protected {}

@Component({template: '<h1>Login Page</h1>'})
class Login {}

describe('authGuard', () => {
  let authStore: Mocked<AuthStore>;
  let harness: RouterTestingHarness;

  async function setup(isAuthenticated: boolean) {
    authStore = {isAuthenticated: vi.fn().mockReturnValue(isAuthenticated)} as Mocked<AuthStore>;

    TestBed.configureTestingModule({
      providers: [
        {provide: AuthStore, useValue: authStore},
        provideRouter([
          {path: 'protected', component: Protected, canActivate: [authGuard]},
          {path: 'login', component: Login},
        ]),
      ],
    });

    harness = await RouterTestingHarness.create();
  }

  it('allows navigation when user is authenticated', async () => {
    await setup(true);
    await harness.navigateByUrl('/protected', Protected);
    // The protected component should render when authenticated
    expect(harness.routeNativeElement?.textContent).toContain('Protected Page');
  });

  it('redirects to login when user is not authenticated', async () => {
    await setup(false);
    await harness.navigateByUrl('/protected', Login);
    // The login component should render after redirect
    expect(harness.routeNativeElement?.textContent).toContain('Login Page');
  });
});
```

```ts {header: 'auth.guard.ts'}
import {inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {AuthStore} from './auth-store';

export const authGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);
  return authStore.isAuthenticated() ? true : router.parseUrl('/login');
};
```

### منافذ الموجِّه {#router-outlets}

اختبارات منافذ الموجِّه (router outlets) أقرب إلى اختبارات التكامل، لأنك في الأساس تختبر التكامل بين [`Router`](api/router/Router) والمنفذ والمكوّنات المعروضة.

فيما يلي مثال على كيفية إعداد اختبار يتحقق من عرض مكوّنات مختلفة لمسارات مختلفة:

```ts {header: 'app.spec.ts'}
import {TestBed} from '@angular/core/testing';
import {RouterTestingHarness} from '@angular/router/testing';
import {provideRouter} from '@angular/router';
import {Component} from '@angular/core';
import {App} from './app';

@Component({
  template: '<h1>Home Page</h1>',
})
class MockHome {}

@Component({
  template: '<h1>About Page</h1>',
})
class MockAbout {}

describe('App Router Outlet', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([
          {path: '', component: MockHome},
          {path: 'about', component: MockAbout},
        ]),
      ],
    });

    harness = await RouterTestingHarness.create();
  });

  it('should display home component for default route', async () => {
    await harness.navigateByUrl('');

    expect(harness.routeNativeElement?.textContent).toContain('Home Page');
  });

  it('should display about component for about route', async () => {
    await harness.navigateByUrl('/about');

    expect(harness.routeNativeElement?.textContent).toContain('About Page');
  });
});
```

```angular-ts {header: 'app.ts'}
import {Component} from '@angular/core';
import {RouterOutlet, RouterLink} from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/">Home</a>
      <a routerLink="/about">About</a>
    </nav>
    <router-outlet />
  `,
})
export class App {}
```

### المسارات المتداخلة {#nested-routes}

يضمن اختبار المسارات المتداخلة (nested routes) أن يُعرض كل من المكوّن الأب والمكوّن الفرعي بشكل صحيح عند الانتقال إلى عناوين URL متداخلة. وهذا مهم لأن المسارات المتداخلة تتكون من عدة طبقات.

عليك التحقق مما يلي:

1. أن المكوّن الأب يُعرض بشكل سليم.
2. أن المكوّن الفرعي يُعرض داخله.
3. أن كلا المكوّنين يستطيع الوصول إلى بيانات المسار الخاصة به.

فيما يلي مثال على اختبار بنية تتكون من مسار أب ومسار فرعي:

```ts {header: 'nested-routes.spec.ts'}
import {TestBed} from '@angular/core/testing';
import {RouterTestingHarness} from '@angular/router/testing';
import {provideRouter} from '@angular/router';
import {Parent, Child} from './nested-components';

describe('Nested Routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [Parent, Child],
      providers: [
        provideRouter([
          {
            path: 'parent',
            component: Parent,
            children: [{path: 'child', component: Child}],
          },
        ]),
      ],
    });

    harness = await RouterTestingHarness.create();
  });

  it('should render parent and child components for nested route', async () => {
    await harness.navigateByUrl('/parent/child');

    expect(harness.routeNativeElement?.textContent).toContain('Parent Component');
    expect(harness.routeNativeElement?.textContent).toContain('Child Component');
  });
});
```

```angular-ts {header: 'nested.ts'}
import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  imports: [RouterOutlet],
  template: `
    <h1>Parent Component</h1>
    <router-outlet />
  `,
})
export class Parent {}

@Component({
  template: '<h2>Child Component</h2>',
})
export class Child {}
```

### معاملات الاستعلام والأجزاء {#query-parameters-and-fragments}

توفر معاملات الاستعلام (query parameters) (مثل `?search=angular&category=web`) وأجزاء عنوان URL (fragments) (مثل `#section1`) بيانات إضافية عبر العنوان، وهي لا تؤثر في المكوّن الذي يُحمَّل، لكنها تؤثر في سلوكه. ويجب اختبار المكوّنات التي تقرأ معاملات الاستعلام عبر [`ActivatedRoute.queryParams`](api/router/ActivatedRoute#queryParams) للتأكد من أنها تتعامل مع سيناريوهات المعاملات المختلفة بشكل صحيح.

بخلاف معاملات المسار التي تُعد جزءًا من تعريف المسار، فإن معاملات الاستعلام اختيارية، ويمكن أن تتغير دون أن تؤدي إلى تنقل بين المسارات. وهذا يعني أنك تحتاج إلى اختبار التحميل الأولي والتحديثات التفاعلية عند تغير معاملات الاستعلام معًا.

فيما يلي مثال على كيفية اختبار معاملات الاستعلام والأجزاء:

```ts {header: 'search.spec.ts'}
import {TestBed} from '@angular/core/testing';
import {Router, provideRouter} from '@angular/router';
import {RouterTestingHarness} from '@angular/router/testing';
import {Search} from './search';

describe('Search', () => {
  let component: Search;
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [Search],
      providers: [provideRouter([{path: 'search', component: Search}])],
    });

    harness = await RouterTestingHarness.create();
  });

  it('should read search term from query parameters', async () => {
    component = await harness.navigateByUrl('/search?q=angular', Search);

    expect(component.searchTerm()).toBe('angular');
  });

  it('should read search term and fragment passed as navigation extras', async () => {
    component = await harness.navigate(
      ['/search'],
      {queryParams: {q: 'angular'}, fragment: 'results'},
      Search,
    );

    expect(component.searchTerm()).toBe('angular');
    expect(component.fragment()).toBe('results');
    expect(TestBed.inject(Router).url).toBe('/search?q=angular#results');
  });
});
```

```angular-ts {header: 'search.ts'}
import {Component, inject, computed} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  template: `
    <div>Search term: {{ searchTerm() }}</div>
    <div>Fragment: {{ fragment() }}</div>
  `,
})
export class Search {
  private route = inject(ActivatedRoute);
  private queryParams = toSignal(this.route.queryParams, {initialValue: {}});

  searchTerm = computed(() => this.queryParams()['q'] || null);
  fragment = toSignal(this.route.fragment, {initialValue: null});
}
```

## أفضل الممارسات لاختبار الموجِّه {#best-practices-for-router-testing}

1. **استخدم RouterTestingHarness** - لاختبار المكوّنات الموجَّهة، استخدم [`RouterTestingHarness`](api/router/testing/RouterTestingHarness) الذي يوفر واجهة برمجية أوضح ويغنيك عن مكوّنات مضيفة خاصة بالاختبار. فهو يتيح الوصول المباشر إلى المكوّن، وإمكانيات تنقل مضمنة، وأمانًا أفضل للأنواع. غير أنه لا يناسب بعض السيناريوهات بالقدر نفسه، مثل اختبار المنافذ المسمّاة، حيث قد تحتاج إلى إنشاء مكوّنات مضيفة مخصصة.
2. **تعامل مع التبعيات الخارجية بعناية** - فضّل استخدام التنفيذات الحقيقية كلما أمكن للحصول على اختبارات أقرب إلى الواقع. وإذا تعذّر استخدام التنفيذات الحقيقية (كما في واجهات API الخارجية)، فاستخدم بدائل مزيفة (fakes) تقارب السلوك الحقيقي. ولا تلجأ إلى المحاكاة (mocks) أو البدائل الصورية (stubs) إلا حلًا أخيرًا، لأنها قد تجعل الاختبارات هشة وأقل موثوقية.
3. **اختبر حالة التنقل** - تحقق من إجراء التنقل ومن حالة التطبيق الناتجة عنه، بما يشمل تغيرات عنوان URL وعرض المكوّنات.
4. **تعامل مع العمليات غير المتزامنة** - تنقل الموجِّه غير متزامن. استخدم `async/await` لضبط التوقيت في اختباراتك بشكل صحيح.
5. **اختبر سيناريوهات الأخطاء** - ضمّن اختبارات للمسارات غير الصالحة، وفشل التنقل، ورفض الحرّاس، لضمان أن يتعامل تطبيقك مع الحالات الحدية بسلاسة.
6. **لا تحاكِ موجِّه Angular** - بدلًا من ذلك، وفّر إعدادات مسارات حقيقية واستخدم أداة تسخير الاختبار للتنقل. يجعل هذا اختباراتك أمتن وأقل عرضة للتعطل عند التحديثات الداخلية في Angular، ويضمن في الوقت نفسه أن تكتشف المشكلات الحقيقية عند تحديث الموجِّه، لأن المحاكاة قد تخفي التغييرات الكاسرة.
