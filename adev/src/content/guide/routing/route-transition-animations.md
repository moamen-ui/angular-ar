# حركات الانتقال بين المسارات

تحسّن حركات الانتقال بين المسارات (route transition animations) تجربة المستخدم بتوفير انتقالات بصرية سلسة عند التنقل بين العروض (views) المختلفة في تطبيق Angular. ويتضمن [موجِّه Angular (Router)](/guide/routing) دعمًا مضمنًا لواجهة View Transitions API الخاصة بالمتصفح، مما يتيح حركات سلسة بين تغيرات المسارات في المتصفحات التي تدعمها.

## كيف تعمل View Transitions {#how-view-transitions-work}

تستخدم انتقالات العرض (view transitions) واجهة [`document.startViewTransition` API](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) الأصلية في المتصفح لإنشاء حركات سلسة بين الحالات المختلفة لتطبيقك. وتعمل الواجهة على النحو التالي:

1. **التقاط الحالة الحالية** - يأخذ المتصفح لقطة شاشة للصفحة الحالية
2. **تنفيذ تحديث DOM** - تعمل دالة رد النداء (callback) الخاصة بك لتحديث DOM
3. **التقاط الحالة الجديدة** - يلتقط المتصفح حالة الصفحة بعد التحديث
4. **تشغيل الانتقال** - يحرّك المتصفح الانتقال بين الحالتين القديمة والجديدة

فيما يلي البنية الأساسية لواجهة `startViewTransition`:

```ts
document.startViewTransition(async () => {
  await updateTheDOMSomehow();
});
```

لمزيد من التفاصيل حول واجهة المتصفح، اطّلع على [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions).

## كيف يستخدم الموجِّه انتقالات العرض {#how-the-router-uses-view-transitions}

يدمج موجِّه Angular انتقالات العرض في دورة حياة التنقل لإنشاء تغيرات سلسة بين المسارات. وأثناء التنقل يقوم الموجِّه بما يلي:

1. **يُتم التحضير للتنقل** - تُنفَّذ مطابقة المسارات و[التحميل الكسول](guide/routing/loading-strategies#lazily-loaded-components-and-routes) و[الحرّاس](/guide/routing/route-guards) و[الموارد](/guide/routing/data-fetching-with-resources) و[المحلِّلات](/guide/routing/data-resolvers)
2. **يبدأ انتقال العرض** - يستدعي الموجِّه `startViewTransition` عندما تصبح المسارات جاهزة للتفعيل
3. **يحدّث DOM** - يفعّل الموجِّه المسارات الجديدة ويلغي تفعيل القديمة داخل دالة رد النداء الخاصة بالانتقال
4. **يُنهي الانتقال** - يُحَل الكائن `Promise` الخاص بالانتقال عندما يُتم Angular العرض

يعمل دمج انتقالات العرض في الموجِّه بوصفه [تحسينًا تدريجيًا](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement) (progressive enhancement). فعندما لا تدعم المتصفحات واجهة View Transitions API، يجري الموجِّه تحديثات DOM المعتادة دون حركة، مما يضمن عمل تطبيقك في جميع المتصفحات.

## تفعيل View Transitions في الموجِّه {#enabling-view-transitions-in-the-router}

فعّل انتقالات العرض بإضافة الميزة `withViewTransitions` إلى [إعداد الموجِّه](/guide/routing/define-routes#adding-the-router-to-your-application). ويدعم Angular طريقتي الإقلاع المستقلة (standalone) والمعتمدة على NgModule:

### الإقلاع المستقل {#standalone-bootstrap}

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter, withViewTransitions} from '@angular/router';
import {routes} from './app.routes';

bootstrapApplication(MyApp, {
  providers: [provideRouter(routes, withViewTransitions())],
});
```

### الإقلاع باستخدام NgModule {#ngmodule-bootstrap}

```ts
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';

@NgModule({
  imports: [RouterModule.forRoot(routes, {enableViewTransitions: true})],
})
export class AppRouting {}
```

[جرّب مثال "count" على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-2dnvtm?file=src%2Fmain.ts)

يوضح هذا المثال كيف يمكن لتنقل الموجِّه أن يحل محل الاستدعاءات المباشرة لـ `startViewTransition` عند تحديث العدّاد.

## تخصيص الانتقالات باستخدام CSS {#customizing-transitions-with-css}

يمكنك تخصيص انتقالات العرض باستخدام CSS لإنشاء تأثيرات حركية فريدة. ينشئ المتصفح عناصر انتقال منفصلة يمكنك استهدافها بمحدِّدات CSS.

لإنشاء انتقالات مخصصة:

1. **أضف view-transition-name** - أعطِ أسماء فريدة للعناصر التي تريد تحريكها
2. **عرّف الحركات العامة** - أنشئ حركات CSS في الأنماط العامة (global styles)
3. **استهدف العناصر الزائفة للانتقال** - استخدم المحدِّدين `::view-transition-old()` و`::view-transition-new()`

فيما يلي مثال يضيف تأثير دوران إلى عنصر عدّاد:

```css
/* Define keyframe animations */
@keyframes rotate-out {
  to {
    transform: rotate(90deg);
  }
}

@keyframes rotate-in {
  from {
    transform: rotate(-90deg);
  }
}

/* Target view transition pseudo-elements */
::view-transition-old(count),
::view-transition-new(count) {
  animation-duration: 200ms;
  animation-name: -ua-view-transition-fade-in, rotate-in;
}

::view-transition-old(count) {
  animation-name: -ua-view-transition-fade-out, rotate-out;
}
```

IMPORTANT: عرّف حركات انتقال العرض في ملف الأنماط العامة، لا في أنماط المكوّنات. فـ[تغليف العرض](/guide/components/styling#style-scoping) (view encapsulation) في Angular يحصر أنماط المكوّنات ضمن نطاقها، مما يمنعها من استهداف العناصر الزائفة للانتقال بشكل صحيح.

[جرّب مثال “count” المحدَّث على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-fwn4i7?file=src%2Fmain.ts)

## التحكم المتقدم في الانتقالات باستخدام onViewTransitionCreated {#advanced-transition-control-with-onviewtransitioncreated}

تقبل الميزة `withViewTransitions` كائن خيارات يتضمن دالة رد النداء `onViewTransitionCreated` للتحكم المتقدم في انتقالات العرض. ودالة رد النداء هذه:

- تعمل في [سياق حقن](/guide/di/dependency-injection-context#run-within-an-injection-context)
- تستقبل كائن [`ViewTransitionInfo`](/api/router/ViewTransitionInfo) الذي يحتوي على:
  - نسخة (instance) `ViewTransition` الصادرة عن `startViewTransition`
  - [`ActivatedRouteSnapshot`](/api/router/ActivatedRouteSnapshot) للمسار الذي يجري الانتقال منه
  - [`ActivatedRouteSnapshot`](/api/router/ActivatedRouteSnapshot) للمسار الذي يجري الانتقال إليه

استخدم دالة رد النداء هذه لتخصيص سلوك الانتقال بناءً على سياق التنقل. فيمكنك مثلًا تخطي الانتقالات لأنواع معينة من التنقل:

```ts
import {inject} from '@angular/core';
import {Router, withViewTransitions, isActive, IsActiveMatchOptions} from '@angular/router';

withViewTransitions({
  onViewTransitionCreated: ({transition}) => {
    const router = inject(Router);
    const targetUrl = router.currentNavigation()!.finalUrl!;

    // Skip transition if only fragment or query params change
    const config: Partial<IsActiveMatchOptions> = {
      paths: 'exact',
      matrixParams: 'exact',
      fragment: 'ignored',
      queryParams: 'ignored',
    };

    const isTargetRouteCurrent = isActive(targetUrl, router, config);

    if (isTargetRouteCurrent()) {
      transition.skipTransition();
    }
  },
});
```

يتخطى هذا المثال انتقال العرض عندما لا يغيّر التنقل سوى [الجزء (fragment) أو معاملات الاستعلام في عنوان URL](/guide/routing/read-route-state#query-parameters) (مثل روابط المرساة داخل الصفحة نفسها). وتمنع الدالة `skipTransition()` الحركة مع السماح باكتمال التنقل.

## احترام تفضيلات الحركة لدى المستخدم {#respecting-the-users-motion-preferences}

يشغّل الموجِّه انتقالات العرض بصرف النظر عن إعداد [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) لدى المستخدم. فتفضيل تقليل الحركة لا يعني بالضرورة أن المستخدم لا يريد أي حركة إطلاقًا، ولذلك يترك إطار العمل الاختيار للتطبيق: يمكنك [توفير حركات أهدأ](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#react_to_the_reduced_motion_preference) لهؤلاء المستخدمين، أو تخطي الانتقال بالكامل باستخدام دالة رد النداء `onViewTransitionCreated`:

```ts
withViewTransitions({
  onViewTransitionCreated: ({transition}) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition.skipTransition();
    }
  },
});
```

## أمثلة من شرح Chrome مكيّفة مع Angular {#examples-from-the-chrome-explainer-adapted-to-angular}

توضح الأمثلة التالية تقنيات متنوعة لانتقالات العرض، مأخوذة من توثيق فريق Chrome ومكيّفة للاستخدام مع موجِّه Angular:

### العناصر المنتقلة لا يلزم أن تكون عنصر DOM نفسه {#transitioning-elements-dont-need-to-be-the-same-dom-element}

يمكن للعناصر أن تنتقل بسلاسة بين عناصر DOM مختلفة ما دامت تشترك في `view-transition-name` نفسه.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#transitioning_elements_dont_need_to_be_the_same_dom_element)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-dh8npr?file=src%2Fmain.ts)

### حركات دخول وخروج مخصصة {#custom-entry-and-exit-animations}

أنشئ حركات فريدة للعناصر التي تدخل منطقة العرض (viewport) أو تغادرها أثناء الانتقال بين المسارات.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#custom_entry_and_exit_transitions)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-8kly3o)

### تحديثات DOM غير المتزامنة وانتظار المحتوى {#async-dom-updates-and-waiting-for-content}

يقدّم موجِّه Angular الانتقال الفوري على انتظار تحميل محتوى إضافي.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#async_dom_updates_and_waiting_for_content)

NOTE: لا يوفر موجِّه Angular طريقة لتأخير انتقالات العرض. ويمنع هذا الخيار التصميمي أن تصبح الصفحات غير تفاعلية أثناء انتظار محتوى إضافي. وكما يذكر توثيق Chrome: «خلال هذا الوقت تكون الصفحة مجمَّدة، لذا ينبغي إبقاء التأخير هنا في حده الأدنى… وفي بعض الحالات يكون من الأفضل تجنّب التأخير تمامًا واستخدام المحتوى المتوفر لديك بالفعل.»

### التعامل مع عدة أنماط لانتقال العرض باستخدام أنواع انتقال العرض {#handle-multiple-view-transition-styles-with-view-transition-types}

استخدم أنواع انتقال العرض (view transition types) لتطبيق أساليب حركة مختلفة بناءً على سياق التنقل.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#view-transition-types)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-vxzcam)

### التعامل مع عدة أنماط لانتقال العرض باستخدام اسم صنف CSS على العنصر الجذر للانتقال (مهمل) {#handle-multiple-view-transition-styles-with-a-class-name-on-the-view-transition-root-deprecated}

تستخدم هذه الطريقة أصناف CSS على العنصر الجذر للانتقال للتحكم في أساليب الحركة.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#changing-on-navigation-type)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-nmnzzg?file=src%2Fmain.ts)

### الانتقال دون تجميد الحركات الأخرى {#transitioning-without-freezing-other-animations}

حافظ على استمرار حركات الصفحة الأخرى أثناء انتقالات العرض لإنشاء تجارب استخدام أكثر حيوية.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#transitioning-without-freezing)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-76kgww)

### التحريك باستخدام JavaScript {#animating-with-javascript}

تحكّم في انتقالات العرض برمجيًا باستخدام واجهات JavaScript في سيناريوهات الحركة المعقدة.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#animating-with-javascript)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-cklnkm)
