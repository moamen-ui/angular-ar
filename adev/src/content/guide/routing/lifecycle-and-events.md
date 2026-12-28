# دورة حياة الموجِّه وأحداثه

يوفر موجِّه Angular (Angular Router) مجموعة شاملة من خطّافات (hooks) دورة الحياة والأحداث التي تتيح لك الاستجابة لتغييرات التنقل وتنفيذ منطق مخصص أثناء عملية التوجيه.

## أحداث الموجِّه الشائعة {#common-router-events}

يُصدر موجِّه Angular أحداث تنقل يمكنك الاشتراك (subscribe) فيها لتتبّع دورة حياة التنقل. تتوفر هذه الأحداث عبر الكائن القابل للمراقبة (observable) `Router.events`. يتناول هذا القسم أحداث دورة حياة التوجيه الشائعة الخاصة بالتنقل وتتبّع الأخطاء (بترتيب زمني).

| الأحداث                                             | الوصف                                                                                                     |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`NavigationStart`](api/router/NavigationStart)     | يقع عند بدء التنقل، ويحتوي على عنوان URL المطلوب.                                                          |
| [`RoutesRecognized`](api/router/RoutesRecognized)   | يقع بعد أن يحدد الموجِّه المسار (route) المطابق لعنوان URL، ويحتوي على معلومات حالة المسار.                 |
| [`GuardsCheckStart`](api/router/GuardsCheckStart)   | يبدأ مرحلة حرّاس المسارات. يقيّم الموجِّه حرّاس المسارات مثل `canActivate` و`canDeactivate`.              |
| [`GuardsCheckEnd`](api/router/GuardsCheckEnd)       | يشير إلى اكتمال تقييم الحرّاس. ويحتوي على النتيجة (مسموح/مرفوض).                                            |
| [`ResolveStart`](api/router/ResolveStart)           | يبدأ مرحلة حلّ البيانات. تبدأ محلِّلات المسارات ومواردها بجلب البيانات.                                  |
| [`ResolveEnd`](api/router/ResolveEnd)               | يكتمل حلّ البيانات. تصبح جميع البيانات المطلوبة والموارد الحاجبة متاحة.                                  |
| [`NavigationEnd`](api/router/NavigationEnd)         | الحدث الأخير عند اكتمال التنقل بنجاح. يحدّث الموجِّه عنوان URL.                                            |
| [`NavigationSkipped`](api/router/NavigationSkipped) | يقع عندما يتخطى الموجِّه التنقل (مثل الانتقال إلى عنوان URL نفسه).                                        |

فيما يلي أحداث الأخطاء الشائعة:

| الحدث                                             | الوصف                                                                                                          |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`NavigationCancel`](api/router/NavigationCancel) | يقع عندما يلغي الموجِّه التنقل. وغالبًا ما يكون ذلك بسبب حارس (guard) أرجع false.                             |
| [`NavigationError`](api/router/NavigationError)   | يقع عند فشل التنقل. وقد يكون السبب مسارات غير صالحة، أو أخطاء في المحلِّلات، أو موارد حاجبة مرفوضة.           |

للاطلاع على قائمة بجميع أحداث دورة الحياة، راجع [الجدول الكامل في هذا الدليل](#all-router-events).

## كيفية الاشتراك في أحداث الموجِّه {#how-to-subscribe-to-router-events}

عندما تريد تنفيذ شيفرة أثناء أحداث محددة من دورة حياة التنقل، يمكنك ذلك بالاشتراك في `router.events` والتحقق من نوع نسخة (instance) الحدث:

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

## كيفية تصحيح أخطاء أحداث التوجيه {#how-to-debug-routing-events}

قد يكون تصحيح أخطاء التنقل في الموجِّه صعبًا دون رؤية تسلسل الأحداث. يوفر Angular ميزة تصحيح أخطاء مدمجة تسجّل جميع أحداث الموجِّه في وحدة التحكم (console)، مما يساعدك على فهم تدفق التنقل وتحديد مواضع المشكلات.

عندما تحتاج إلى فحص تسلسل أحداث الموجِّه (Router)، يمكنك تفعيل تسجيل أحداث التنقل الداخلية لأغراض تصحيح الأخطاء. ويمكنك ضبط ذلك بتمرير خيار إعداد (`withDebugTracing()`) يفعّل تسجيلًا مفصلًا في وحدة التحكم لجميع أحداث التوجيه.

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

تتيح أحداث الموجِّه العديد من الميزات العملية في التطبيقات الواقعية. إليك بعض الأنماط الشائعة المستخدمة مع أحداث الموجِّه.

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

## جميع أحداث الموجِّه {#all-router-events}

للرجوع إليها، إليك القائمة الكاملة بجميع أحداث الموجِّه المتاحة في Angular. هذه الأحداث مرتبة حسب الفئة، ومدرجة بالترتيب الذي تقع به عادةً أثناء التنقل.

### أحداث التنقل {#navigation-events}

تتتبّع هذه الأحداث عملية التنقل الأساسية من البداية مرورًا بالتعرف على المسارات، وفحوصات الحرّاس، وحلّ البيانات. وهي توفر رؤية لكل مرحلة من دورة حياة التنقل.

| الحدث                                                     | الوصف                                                        |
| --------------------------------------------------------- | ------------------------------------------------------------ |
| [`NavigationStart`](api/router/NavigationStart)           | يقع عند بدء التنقل                                           |
| [`RouteConfigLoadStart`](api/router/RouteConfigLoadStart) | يقع قبل التحميل الكسول لإعداد مسار                           |
| [`RouteConfigLoadEnd`](api/router/RouteConfigLoadEnd)     | يقع بعد التحميل الكسول لإعداد مسار                          |
| [`RoutesRecognized`](api/router/RoutesRecognized)         | يقع عندما يحلّل الموجِّه عنوان URL ويتعرف على المسارات        |
| [`GuardsCheckStart`](api/router/GuardsCheckStart)         | يقع عند بداية مرحلة الحرّاس                                  |
| [`GuardsCheckEnd`](api/router/GuardsCheckEnd)             | يقع عند نهاية مرحلة الحرّاس                                  |
| [`ResolveStart`](api/router/ResolveStart)                 | يقع عند بداية مرحلة الحل                                     |
| [`ResolveEnd`](api/router/ResolveEnd)                     | يقع عند نهاية مرحلة الحل                                     |

### أحداث التفعيل {#activation-events}

تنطلق هذه الأحداث لكل مسار في شجرة المسارات، بما في ذلك المسارات الأب والمسارات الفرعية. تنطلق أحداث البدء أثناء مرحلة الحرّاس، قبل تشغيل حرّاس المسار. وتنطلق أحداث الانتهاء بعد تفعيل المسار.

| الحدث                                                     | الوصف                                  |
| --------------------------------------------------------- | -------------------------------------- |
| [`ChildActivationStart`](api/router/ChildActivationStart) | يقع عند بداية تفعيل المسار الفرعي      |
| [`ActivationStart`](api/router/ActivationStart)           | يقع عند بداية تفعيل المسار             |
| [`ActivationEnd`](api/router/ActivationEnd)               | يقع عند نهاية تفعيل المسار             |
| [`ChildActivationEnd`](api/router/ChildActivationEnd)     | يقع عند نهاية تفعيل المسار الفرعي      |

### أحداث اكتمال التنقل {#navigation-completion-events}

تمثل هذه الأحداث النتيجة النهائية لمحاولة التنقل. وينتهي كل تنقل بحدث واحد بالضبط من هذه الأحداث، يشير إلى ما إذا كان قد نجح أو أُلغي أو فشل أو تُخطّي.

| الحدث                                               | الوصف                                                              |
| --------------------------------------------------- | ------------------------------------------------------------------ |
| [`NavigationEnd`](api/router/NavigationEnd)         | يقع عند انتهاء التنقل بنجاح                                        |
| [`NavigationCancel`](api/router/NavigationCancel)   | يقع عندما يلغي الموجِّه التنقل                                      |
| [`NavigationError`](api/router/NavigationError)     | يقع عند فشل التنقل بسبب خطأ غير متوقع                              |
| [`NavigationSkipped`](api/router/NavigationSkipped) | يقع عندما يتخطى الموجِّه التنقل (مثل الانتقال إلى عنوان URL نفسه) |

### أحداث أخرى {#other-events}

يوجد حدث إضافي واحد يقع خارج دورة حياة التنقل الرئيسية، لكنه يظل جزءًا من نظام أحداث الموجِّه.

| الحدث                         | الوصف               |
| ----------------------------- | ------------------- |
| [`Scroll`](api/router/Scroll) | يقع أثناء التمرير   |

## الخطوات التالية {#next-steps}

اعرف المزيد عن [حرّاس المسارات](/guide/routing/route-guards)، و[جلب البيانات باستخدام الموارد](/guide/routing/data-fetching-with-resources)، و[مهام الموجِّه الشائعة](/guide/routing/common-router-tasks).
