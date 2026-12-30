# الرسوم المتحركة للانتقال بين الـ routes

تحسّن الرسوم المتحركة للانتقال بين الـ routes تجربة المستخدم بتوفير انتقالات بصرية سلسة عند التنقل بين الـ views المختلفة في تطبيق Angular. ويتضمن [Angular Router](/guide/routing) دعمًا مضمنًا لـ View Transitions API الخاص بالمتصفح، مما يتيح رسومًا متحركة سلسة بين تغيرات الـ routes في المتصفحات التي تدعمها.

## كيف تعمل الـ view transitions {#how-view-transitions-work}

تستخدم الـ view transitions [`document.startViewTransition` API](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) الأصلي في المتصفح لإنشاء رسوم متحركة سلسة بين الحالات (state) المختلفة لتطبيقك. ويعمل الـ API على النحو التالي:

1. **التقاط الحالة الحالية** - يأخذ المتصفح لقطة شاشة للصفحة الحالية
2. **تنفيذ تحديث DOM** - يعمل الـ callback لتحديث الـ DOM
3. **التقاط الحالة الجديدة** - يلتقط المتصفح حالة الصفحة بعد التحديث
4. **تشغيل الانتقال** - يحرّك المتصفح الانتقال بين الحالتين القديمة والجديدة

فيما يلي البنية الأساسية للـ API `startViewTransition`:

```ts
document.startViewTransition(async () => {
  await updateTheDOMSomehow();
});
```

لمزيد من التفاصيل حول الـ API الخاص بالمتصفح، اطّلع على [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions).

## كيف يستخدم الـ Router الـ view transitions {#how-the-router-uses-view-transitions}

يدمج Angular Router الـ view transitions في دورة الحياة (lifecycle) الخاصة بالتنقل لإنشاء تغيرات سلسة بين الـ routes. وأثناء التنقل يقوم الـ Router بما يلي:

1. **يُتم التحضير للتنقل** - تُنفَّذ مطابقة الـ routes و[الـ lazy loading](guide/routing/loading-strategies#lazily-loaded-components-and-routes) و[الـ guards](/guide/routing/route-guards) و[الـ resources](/guide/routing/data-fetching-with-resources) و[الـ resolvers](/guide/routing/data-resolvers)
2. **يبدأ الـ view transition** - يستدعي الـ Router `startViewTransition` عندما تصبح الـ routes جاهزة للتفعيل
3. **يحدّث الـ DOM** - يفعّل الـ Router الـ routes الجديدة ويلغي تفعيل القديمة داخل الـ callback الخاص بالانتقال
4. **يُنهي الانتقال** - يُحَل الكائن `Promise` الخاص بالانتقال عندما يُتم Angular العرض

يعمل دمج الـ view transitions في الـ Router بوصفه [تحسينًا تدريجيًا](https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement) (progressive enhancement). فعندما لا تدعم المتصفحات View Transitions API، يجري الـ Router تحديثات DOM المعتادة دون رسوم متحركة، مما يضمن عمل تطبيقك في جميع المتصفحات.

## تفعيل الـ view transitions في الـ Router {#enabling-view-transitions-in-the-router}

فعّل الـ view transitions بإضافة الميزة `withViewTransitions` إلى [إعداد الـ Router](/guide/routing/define-routes#adding-the-router-to-your-application). ويدعم Angular طريقتي الـ bootstrap من نوع standalone ومن نوع NgModule:

### الـ standalone bootstrap {#standalone-bootstrap}

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter, withViewTransitions} from '@angular/router';
import {routes} from './app.routes';

bootstrapApplication(MyApp, {
  providers: [provideRouter(routes, withViewTransitions())],
});
```

### الـ bootstrap باستخدام NgModule {#ngmodule-bootstrap}

```ts
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';

@NgModule({
  imports: [RouterModule.forRoot(routes, {enableViewTransitions: true})],
})
export class AppRouting {}
```

[جرّب مثال "count" على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-2dnvtm?file=src%2Fmain.ts)

يوضح هذا المثال كيف يمكن لتنقل الـ Router أن يحل محل الاستدعاءات المباشرة لـ `startViewTransition` عند تحديث العدّاد.

## تخصيص الانتقالات باستخدام CSS {#customizing-transitions-with-css}

يمكنك تخصيص الـ view transitions باستخدام CSS لإنشاء تأثيرات حركية فريدة. ينشئ المتصفح عناصر (element) انتقال منفصلة يمكنك استهدافها بـ CSS selectors.

لإنشاء انتقالات مخصصة:

1. **أضف view-transition-name** - أعطِ أسماء فريدة للعناصر التي تريد تحريكها
2. **عرّف الرسوم المتحركة العامة** - أنشئ رسوم CSS المتحركة في الأنماط العامة (global styles)
3. **استهدف العناصر الزائفة للانتقال** - استخدم الـ selectors `::view-transition-old()` و`::view-transition-new()`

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

IMPORTANT: عرّف الرسوم المتحركة للـ view transition في ملف الأنماط العامة، لا في أنماط الـ components. فإن [الـ view encapsulation](/guide/components/styling#style-scoping) في Angular يحصر أنماط الـ components ضمن نطاقها، مما يمنعها من استهداف العناصر الزائفة للانتقال بشكل صحيح.

[جرّب مثال “count” المحدَّث على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-fwn4i7?file=src%2Fmain.ts)

## التحكم المتقدم في الانتقالات باستخدام onViewTransitionCreated {#advanced-transition-control-with-onviewtransitioncreated}

تقبل الميزة `withViewTransitions` كائن خيارات (object) يتضمن الـ callback `onViewTransitionCreated` للتحكم المتقدم في الـ view transitions. وهذا الـ callback:

- يعمل في [الـ injection context](/guide/di/dependency-injection-context#run-within-an-injection-context)
- يستقبل كائن [`ViewTransitionInfo`](/api/router/ViewTransitionInfo) الذي يحتوي على:
  - نسخة `ViewTransition` الصادرة عن `startViewTransition`
  - [`ActivatedRouteSnapshot`](/api/router/ActivatedRouteSnapshot) للـ route الذي يجري الانتقال منه
  - [`ActivatedRouteSnapshot`](/api/router/ActivatedRouteSnapshot) للـ route الذي يجري الانتقال إليه

استخدم هذا الـ callback لتخصيص سلوك الانتقال بناءً على سياق التنقل. فيمكنك مثلًا تخطي الانتقالات لأنواع معينة من التنقل:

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

يتخطى هذا المثال الـ view transition عندما لا يغيّر التنقل سوى [الجزء (fragment) أو الـ query parameters في عنوان URL](/guide/routing/read-route-state#query-parameters) (مثل روابط المرساة داخل الصفحة نفسها). وتمنع الدالة `skipTransition()` الرسوم المتحركة مع السماح باكتمال التنقل.

## احترام تفضيلات الحركة لدى المستخدم {#respecting-the-users-motion-preferences}

يشغّل الـ Router الـ view transitions بصرف النظر عن إعداد [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) لدى المستخدم. فتفضيل تقليل الحركة لا يعني بالضرورة أن المستخدم لا يريد أي حركة إطلاقًا، ولذلك يترك إطار العمل (framework) الاختيار للتطبيق: يمكنك [توفير رسوم متحركة أهدأ](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#react_to_the_reduced_motion_preference) لهؤلاء المستخدمين، أو تخطي الانتقال بالكامل باستخدام الـ callback `onViewTransitionCreated`:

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

توضح الأمثلة التالية تقنيات متنوعة للـ view transitions، مأخوذة من توثيق فريق Chrome ومكيّفة للاستخدام مع Angular Router:

### العناصر المنتقلة لا يلزم أن تكون عنصر DOM نفسه {#transitioning-elements-dont-need-to-be-the-same-dom-element}

يمكن للعناصر (element) أن تنتقل بسلاسة بين عناصر DOM مختلفة ما دامت تشترك في `view-transition-name` نفسه.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#transitioning_elements_dont_need_to_be_the_same_dom_element)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-dh8npr?file=src%2Fmain.ts)

### رسوم متحركة مخصصة للدخول والخروج {#custom-entry-and-exit-animations}

أنشئ رسومًا متحركة فريدة للعناصر (element) التي تدخل الـ viewport أو تغادرها أثناء الانتقال بين الـ routes.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#custom_entry_and_exit_transitions)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-8kly3o)

### تحديثات DOM غير المتزامنة وانتظار المحتوى {#async-dom-updates-and-waiting-for-content}

يقدّم Angular Router الانتقال الفوري على انتظار تحميل محتوى إضافي.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#async_dom_updates_and_waiting_for_content)

NOTE: لا يوفر Angular Router طريقة لتأخير الـ view transitions. ويمنع هذا الخيار التصميمي أن تصبح الصفحات غير تفاعلية أثناء انتظار محتوى إضافي. وكما يذكر توثيق Chrome: «خلال هذا الوقت تكون الصفحة مجمَّدة، لذا ينبغي إبقاء التأخير هنا في حده الأدنى… وفي بعض الحالات يكون من الأفضل تجنّب التأخير تمامًا واستخدام المحتوى المتوفر لديك بالفعل.»

### التعامل مع عدة أنماط للـ view transition باستخدام أنواع الـ view transition {#handle-multiple-view-transition-styles-with-view-transition-types}

استخدم أنواع الـ view transition لتطبيق أساليب رسوم متحركة مختلفة بناءً على سياق التنقل.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#view-transition-types)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-vxzcam)

### التعامل مع عدة أنماط للـ view transition باستخدام اسم صنف CSS على الـ root للـ view transition (مهمل) {#handle-multiple-view-transition-styles-with-a-class-name-on-the-view-transition-root-deprecated}

تستخدم هذه الطريقة أصناف CSS (CSS class) على عنصر (element) الـ root الخاص بالانتقال للتحكم في أساليب الرسوم المتحركة.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#changing-on-navigation-type)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-nmnzzg?file=src%2Fmain.ts)

### الانتقال دون تجميد الرسوم المتحركة الأخرى {#transitioning-without-freezing-other-animations}

حافظ على استمرار الرسوم المتحركة الأخرى للصفحة أثناء الـ view transitions لإنشاء تجارب استخدام أكثر حيوية.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#transitioning-without-freezing)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-76kgww)

### التحريك باستخدام JavaScript {#animating-with-javascript}

تحكّم في الـ view transitions برمجيًا باستخدام JavaScript APIs في سيناريوهات الرسوم المتحركة المعقدة.

- [الشرح من Chrome](https://developer.chrome.com/docs/web-platform/view-transitions/same-document#animating-with-javascript)
- [مثال Angular على StackBlitz](https://stackblitz.com/edit/stackblitz-starters-cklnkm)
