# ادمج صفحة التفاصيل في التطبيق

يوضح هذا الدرس التعليمي كيفية ربط صفحة التفاصيل بتطبيقك.

<docs-video src="https://www.youtube.com/embed/-jRxG84AzCI?si=CbqIpmRpwp5ZZDnu&amp;start=345"/>

IMPORTANT: نوصي باستخدام بيئتك المحلية لتعلم الـ routing.

## ما ستتعلمه {#what-youll-learn}

في نهاية هذا الدرس سيكون تطبيقك داعمًا للـ routing إلى صفحة التفاصيل.

## نظرة مفاهيمية على الـ routing باستخدام الـ route parameters {#conceptual-preview-of-routing-with-route-parameters}

لكل موقع سكني تفاصيل محددة يجب عرضها عندما ينتقل المستخدم إلى صفحة التفاصيل الخاصة بذلك العنصر. ولتحقيق هذا الهدف، ستحتاج إلى استخدام الـ route parameters.

تتيح لك الـ route parameters تضمين معلومات ديناميكية ضمن عنوان URL للـ route. ولتحديد الموقع السكني الذي نقر عليه المستخدم ستستخدم الخاصية `id` من النوع `HousingLocation`.

<docs-workflow>

<docs-step title="استخدام `routerLink` للتنقل الديناميكي {#using-routerlink-for-dynamic-navigation}">
في الدرس 10، أضفت route ثانيًا إلى `src/app/routes.ts` يتضمن مقطعًا خاصًا يحدد الـ route parameter، `id`:

```
'details/:id'
```

في هذه الحالة، `:id` ديناميكي ويتغير حسب الطريقة التي تطلب بها الشيفرة الـ route.

1.  في `src/app/housing-location/housing-location.ts`، أضف وسم رابط إلى العنصر `section` وضمّن الـ directive `routerLink`:

    <docs-code language="angular-ts" header="إضافة رابط مع الـ directive routerLink إلى housing-location.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/housing-location/housing-location.ts" visibleLines="[18]"/>

    يتيح الـ directive `routerLink` للـ router في Angular إنشاء روابط ديناميكية في التطبيق. القيمة المُسندة إلى `routerLink` هي مصفوفة (array) من إدخالين: الجزء الثابت (static) من المسار والبيانات الديناميكية.

    ولكي يعمل `routerLink` في الـ template، أضف استيرادًا على مستوى الملف لـ `RouterLink` من '@angular/router'، ثم حدّث مصفوفة `imports` في الـ component لتتضمن `RouterLink`.

1.  يمكنك الآن التأكد من أن الـ routing يعمل في تطبيقك. في المتصفح، حدّث الصفحة الرئيسية وانقر على الزر "Learn More" لأحد المواقع السكنية.

      <img alt="صفحة التفاصيل تعرض النص 'details works!'" src="assets/images/tutorials/first-app/homes-app-lesson-11-step-1.png">

</docs-step>

<docs-step title="احصل على الـ route parameters {#get-route-parameters}">
في هذه الخطوة، ستحصل على الـ route parameter في `Details`. يعرض التطبيق حاليًا `details works!`. بعد ذلك ستحدّث الشيفرة لعرض قيمة `id` المُمررة عبر الـ route parameters.

1.  في `src/app/details/details.ts` حدّث الـ template لاستيراد الدوال (function) والأصناف (class) والـ services التي ستحتاج إلى استخدامها في `Details`:

      <docs-code header="تحديث الاستيرادات على مستوى الملف" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.ts" visibleLines="[1,4]"/>

1.  حدّث الخاصية `template` للـ decorator `@Component` لعرض القيمة `housingLocationId`:

         ```angular-ts
         template: `<p>details works! {{ housingLocationId }}</p>`,
         ```

1.  حدّث متن الصنف `Details` بالشيفرة التالية:

         ```ts
         export class Details {
           route: ActivatedRoute = inject(ActivatedRoute);
           housingLocationId = -1;
           constructor() {
             this.housingLocationId = Number(this.route.snapshot.params['id']);
           }
         }
         ```

    تمنح هذه الشيفرة `Details` إمكانية الوصول إلى ميزة `ActivatedRoute` في الـ router التي تتيح لك الوصول إلى البيانات المتعلقة بالـ route الحالي. في `constructor`، تحوّل الشيفرة المعامل `id` المأخوذ من الـ route من سلسلة نصية (string) إلى رقم.

1.  احفظ جميع التغييرات.

1.  في المتصفح، انقر على أحد روابط "Learn More" لأحد المواقع السكنية وتأكد من أن القيمة الرقمية المعروضة في الصفحة تطابق الخاصية `id` لذلك الموقع في البيانات.
    </docs-step>

<docs-step title="خصّص `Details` {#customize-the-details}">
بما أن الـ routing يعمل الآن بشكل صحيح في التطبيق، فهذا وقت مناسب لتحديث الـ template في `Details` لعرض البيانات المحددة التي يمثلها الموقع السكني الموافق للـ route parameter.

للوصول إلى البيانات ستضيف استدعاءً إلى `HousingService`.

1. حدّث شيفرة الـ template لتطابق الشيفرة التالية:

   <docs-code language="angular-ts" header="تحديث الـ template Details في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.ts" visibleLines="[8,29]"/>

   لاحظ أنه يتم الوصول إلى خصائص `housingLocation` باستخدام عامل التسلسل الاختياري (optional chaining) `?`. يضمن هذا ألا يتعطل التطبيق إذا كانت قيمة `housingLocation` هي null أو undefined.

1. حدّث متن الصنف `Details` ليطابق الشيفرة التالية:

   <docs-code language="angular-ts" header="تحديث الصنف Details في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.ts" visibleLines="[32,41]"/>

   أصبح لدى الـ component الآن الشيفرة التي تعرض المعلومات الصحيحة بناءً على الموقع السكني المحدد. يتضمن `constructor` الآن استدعاءً إلى `HousingService` لتمرير الـ route parameter كوسيط (argument) إلى دالة الـ service `getHousingLocationById`.

1. انسخ الأنماط التالية إلى الملف `src/app/details/details.css`:

   <docs-code header="إضافة أنماط لـ Details" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.css" visibleLines="[1,72]"/>

   ثم احفظ تغييراتك

1. في المتصفح، حدّث الصفحة وتأكد من أنه عند النقر على رابط "Learn More" لموقع سكني معين تعرض صفحة التفاصيل المعلومات الصحيحة بناءً على بيانات ذلك العنصر المحدد.

<img alt="صفحة التفاصيل تسرد معلومات المنزل" src="assets/images/tutorials/first-app/homes-app-lesson-11-step-3.png">

</docs-step>

<docs-step title="تحقق من التنقل في `Home` {#check-navigation-in-the-home}">
في درس سابق حدّثت الـ template في `App` ليتضمن `routerLink`. وبإضافة تلك الشيفرة أصبح تطبيقك يتيح العودة إلى `Home` كلما نُقر على الشعار.

1.  تأكد من أن شيفرتك تطابق ما يلي:

      <docs-code language="angular-ts" header="التأكد من routerLink في app.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/app.ts" visibleLines="[7,18]"/>

    من المفترض أن تكون شيفرتك محدّثة بالفعل، لكن تأكد من ذلك للاطمئنان.

    </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس أضفت الـ routing لإظهار صفحات التفاصيل.

أصبحت الآن تعرف كيف:

- تستخدم الـ route parameters لتمرير البيانات إلى route
- تستخدم الـ directive `routerLink` لاستخدام البيانات الديناميكية في إنشاء route
- تستخدم الـ route parameter لاسترجاع البيانات من `HousingService` لعرض معلومات موقع سكني محدد.

عمل رائع حقًا حتى الآن.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/routing/read-route-state#get-information-about-the-current-route-with-activatedroute" title="الـ route parameters"/>
  <docs-pill href="guide/routing" title="نظرة عامة على الـ routing في Angular"/>
  <docs-pill href="guide/routing/common-router-tasks" title="مهام الـ routing الشائعة"/>
  <docs-pill href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Optional_chaining" title="عامل التسلسل الاختياري"/>
</docs-pill-row>
