# دورة حياة الـ router وأحداثه

يوفر الـ router في Angular مجموعة شاملة من الـ lifecycle hooks والأحداث (event) التي تتيح لك الاستجابة لتغييرات التنقل وتنفيذ منطق مخصص أثناء عملية الـ routing.

## أحداث الـ router الشائعة {#common-router-events}

يُصدر الـ router في Angular أحداث (event) تنقل يمكنك عمل subscribe فيها لتتبّع دورة حياة (lifecycle) التنقل. تتوفر هذه الأحداث عبر الـ observable `Router.events`. يتناول هذا القسم أحداث دورة حياة الـ routing الشائعة الخاصة بالتنقل وتتبّع الأخطاء (بترتيب زمني).

| الأحداث                                             | الوصف                                                                                                     |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`NavigationStart`](api/router/NavigationStart)     | يقع عند بدء التنقل، ويحتوي على عنوان URL المطلوب.                                                          |
| [`RoutesRecognized`](api/router/RoutesRecognized)   | يقع بعد أن يحدد الـ router الـ route المطابق لعنوان URL، ويحتوي على معلومات حالة (state) الـ route.        |
| [`GuardsCheckStart`](api/router/GuardsCheckStart)   | يبدأ مرحلة الـ route guards. يقيّم الـ router الـ route guards مثل `canActivate` و`canDeactivate`.        |
| [`GuardsCheckEnd`](api/router/GuardsCheckEnd)       | يشير إلى اكتمال تقييم الـ guards. ويحتوي على النتيجة (مسموح/مرفوض).                                         |
| [`ResolveStart`](api/router/ResolveStart)           | يبدأ مرحلة حلّ البيانات. تبدأ الـ resolvers والـ resources الخاصة بالـ route بجلب البيانات.                |
| [`ResolveEnd`](api/router/ResolveEnd)               | يكتمل حلّ البيانات. تصبح جميع البيانات المطلوبة والـ resources الحاجبة متاحة.                              |
| [`NavigationEnd`](api/router/NavigationEnd)         | الحدث الأخير عند اكتمال التنقل بنجاح. يحدّث الـ router عنوان URL.                                          |
| [`NavigationSkipped`](api/router/NavigationSkipped) | يقع عندما يتخطى الـ router التنقل (مثل الانتقال إلى عنوان URL نفسه).                                       |

فيما يلي أحداث الأخطاء الشائعة:

| الحدث                                             | الوصف                                                                                                          |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`NavigationCancel`](api/router/NavigationCancel) | يقع عندما يلغي الـ router التنقل. وغالبًا ما يكون ذلك بسبب guard أرجع false.                                  |
| [`NavigationError`](api/router/NavigationError)   | يقع عند فشل التنقل. وقد يكون السبب routes غير صالحة، أو أخطاء في الـ resolvers، أو الـ resources الحاجبة المرفوضة. |

للاطلاع على قائمة بجميع أحداث دورة الحياة، راجع [الجدول الكامل في هذا الدليل](#all-router-events).

## كيفية عمل subscribe في أحداث الـ router {#how-to-subscribe-to-router-events}

عندما تريد تنفيذ شيفرة أثناء أحداث (event) محددة من دورة حياة (lifecycle) التنقل، يمكنك ذلك بعمل subscribe في `router.events` والتحقق من نوع نسخة الحدث:

```ts
// Example of subscribing to router events
import {Component, inject, signal, effect} from '@angular/core';
import {Event, Router, NavigationStart, NavigationEnd} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component(/* ... */)
export class RouterEvents {
  private readonly router = inject(Router);

  constructor() {
    // Subscribe to router events and react to events
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event: Event) => {
      if (event instanceof NavigationStart) {
        // Navigation starting
        console.log('Navigation starting:', event.url);
      }
      if (event instanceof NavigationEnd) {
        // Navigation completed
        console.log('Navigation completed:', event.url);
      }
    });
  }
}
```

NOTE: يحمل النوع [`Event`](api/router/Event) من `@angular/router` الاسم نفسه للنوع العام المعتاد [`Event`](https://developer.mozilla.org/en-US/docs/Web/API/Event)، لكنه مختلف عن النوع [`RouterEvent`](api/router/RouterEvent).

## كيفية تصحيح أخطاء أحداث الـ routing {#how-to-debug-routing-events}

قد يكون تصحيح أخطاء التنقل في الـ router صعبًا دون رؤية تسلسل الأحداث (event). يوفر Angular ميزة تصحيح أخطاء مدمجة تسجّل جميع أحداث الـ router في وحدة التحكم (console)، مما يساعدك على فهم تدفق التنقل وتحديد مواضع المشكلات.

عندما تحتاج إلى فحص تسلسل أحداث الـ router، يمكنك تفعيل تسجيل أحداث التنقل الداخلية لأغراض تصحيح الأخطاء. ويمكنك ضبط ذلك بتمرير خيار إعداد (`withDebugTracing()`) يفعّل تسجيلًا مفصلًا في وحدة التحكم لجميع أحداث الـ routing.

```ts
import {provideRouter, Routes, withDebugTracing} from '@angular/router';
import {bootstrapApplication} from '@angular/platform-browser';

const appRoutes: Routes = [];
bootstrapApplication(App, {
  providers: [provideRouter(appRoutes, withDebugTracing())],
});
```

لمزيد من المعلومات، اطّلع على التوثيق الرسمي الخاص بـ [`withDebugTracing`](api/router/withDebugTracing).

## حالات الاستخدام الشائعة {#common-use-cases}

تتيح أحداث (event) الـ router العديد من الميزات العملية في التطبيقات الواقعية. إليك بعض الأنماط الشائعة المستخدمة مع أحداث الـ router.

### مؤشرات التحميل {#loading-indicators}

اعرض مؤشرات تحميل أثناء التنقل:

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

### تتبّع التحليلات {#analytics-tracking}

تتبّع مشاهدات الصفحات لأغراض التحليلات:

```ts
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {inject, DestroyRef, Service} from '@angular/core';
import {Router, NavigationEnd} from '@angular/router';

@Service()
export class AnalyticsService {
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  startTracking() {
    this.router.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((event) => {
      // Track page views when URL changes
      if (event instanceof NavigationEnd) {
        // Send page view to analytics
        this.analytics.trackPageView(event.url);
      }
    });
  }

  private analytics = {
    trackPageView: (url: string) => {
      console.log('Page view tracked:', url);
    },
  };
}
```

### معالجة الأخطاء {#error-handling}

عالج أخطاء التنقل معالجة سليمة وقدّم إشعارًا للمستخدم:

```angular-ts
import {Component, inject, signal} from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationError,
  NavigationCancel,
  NavigationCancellationCode,
} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-error-handler',
  template: `
    @if (errorMessage()) {
      <div class="error-banner">
        {{ errorMessage() }}
        <button (click)="dismissError()">Dismiss</button>
      </div>
    }
  `,
})
export class ErrorHandler {
  private router = inject(Router);
  readonly errorMessage = signal('');

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.errorMessage.set('');
      } else if (event instanceof NavigationError) {
        console.error('Navigation error:', event.error);
        this.errorMessage.set('Failed to load page. Please try again.');
      } else if (event instanceof NavigationCancel) {
        console.warn('Navigation cancelled:', event.reason);
        if (event.code === NavigationCancellationCode.GuardRejected) {
          this.errorMessage.set('Access denied. Please check your permissions.');
        }
      }
    });
  }

  dismissError() {
    this.errorMessage.set('');
  }
}
```

## جميع أحداث الـ router {#all-router-events}

للرجوع إليها، إليك القائمة الكاملة بجميع أحداث (event) الـ router المتاحة في Angular. هذه الأحداث مرتبة حسب الفئة، ومدرجة بالترتيب الذي تقع به عادةً أثناء التنقل.

### أحداث التنقل {#navigation-events}

تتتبّع هذه الأحداث (event) عملية التنقل الأساسية من البداية مرورًا بالتعرف على الـ routes، وفحوصات الـ guards، وحلّ البيانات. وهي توفر رؤية لكل مرحلة من دورة حياة (lifecycle) التنقل.

| الحدث                                                     | الوصف                                                        |
| --------------------------------------------------------- | ------------------------------------------------------------ |
| [`NavigationStart`](api/router/NavigationStart)           | يقع عند بدء التنقل                                           |
| [`RouteConfigLoadStart`](api/router/RouteConfigLoadStart) | يقع قبل الـ lazy loading لإعداد route                        |
| [`RouteConfigLoadEnd`](api/router/RouteConfigLoadEnd)     | يقع بعد تحميل إعداد route بأسلوب lazy                        |
| [`RoutesRecognized`](api/router/RoutesRecognized)         | يقع عندما يحلّل الـ router عنوان URL ويتعرف على الـ routes    |
| [`GuardsCheckStart`](api/router/GuardsCheckStart)         | يقع عند بداية مرحلة الـ guards                               |
| [`GuardsCheckEnd`](api/router/GuardsCheckEnd)             | يقع عند نهاية مرحلة الـ guards                               |
| [`ResolveStart`](api/router/ResolveStart)                 | يقع عند بداية مرحلة الحل                                     |
| [`ResolveEnd`](api/router/ResolveEnd)                     | يقع عند نهاية مرحلة الحل                                     |

### أحداث التفعيل {#activation-events}

تنطلق هذه الأحداث (event) لكل route في شجرة الـ routes، بما في ذلك الـ routes الأب (parent) والـ routes الأبناء (child). تنطلق أحداث البدء أثناء مرحلة الـ guards، قبل تشغيل الـ guards الخاصة بالـ route. وتنطلق أحداث الانتهاء بعد تفعيل الـ route.

| الحدث                                                     | الوصف                                       |
| --------------------------------------------------------- | ------------------------------------------- |
| [`ChildActivationStart`](api/router/ChildActivationStart) | يقع عند بداية تفعيل الـ route الابن |
| [`ActivationStart`](api/router/ActivationStart)           | يقع عند بداية تفعيل الـ route               |
| [`ActivationEnd`](api/router/ActivationEnd)               | يقع عند نهاية تفعيل الـ route               |
| [`ChildActivationEnd`](api/router/ChildActivationEnd)     | يقع عند نهاية تفعيل الـ route الابن         |

### أحداث اكتمال التنقل {#navigation-completion-events}

تمثل هذه الأحداث (event) النتيجة النهائية لمحاولة التنقل. وينتهي كل تنقل بحدث واحد بالضبط من هذه الأحداث، يشير إلى ما إذا كان قد نجح أو أُلغي أو فشل أو تُخطّي.

| الحدث                                               | الوصف                                                              |
| --------------------------------------------------- | ------------------------------------------------------------------ |
| [`NavigationEnd`](api/router/NavigationEnd)         | يقع عند انتهاء التنقل بنجاح                                        |
| [`NavigationCancel`](api/router/NavigationCancel)   | يقع عندما يلغي الـ router التنقل                                    |
| [`NavigationError`](api/router/NavigationError)     | يقع عند فشل التنقل بسبب خطأ غير متوقع                              |
| [`NavigationSkipped`](api/router/NavigationSkipped) | يقع عندما يتخطى الـ router التنقل (مثل الانتقال إلى عنوان URL نفسه) |

### أحداث أخرى {#other-events}

يوجد حدث (event) إضافي واحد يقع خارج دورة حياة (lifecycle) التنقل الرئيسية، لكنه يظل جزءًا من نظام أحداث الـ router.

| الحدث                         | الوصف               |
| ----------------------------- | ------------------- |
| [`Scroll`](api/router/Scroll) | يقع أثناء التمرير   |

## الخطوات التالية {#next-steps}

اعرف المزيد عن [الـ route guards](/guide/routing/route-guards)، و[جلب البيانات باستخدام الـ resources](/guide/routing/data-fetching-with-resources)، و[مهام الـ router الشائعة](/guide/routing/common-router-tasks).
