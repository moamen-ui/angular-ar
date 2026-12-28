# ادمج صفحة التفاصيل في التطبيق

يوضح هذا الدرس التعليمي كيفية ربط صفحة التفاصيل بتطبيقك.

<docs-video src="https://www.youtube.com/embed/-jRxG84AzCI?si=CbqIpmRpwp5ZZDnu&amp;start=345"/>

IMPORTANT: نوصي باستخدام بيئتك المحلية لتعلم التوجيه (routing).

## ما ستتعلمه {#what-youll-learn}

في نهاية هذا الدرس سيكون تطبيقك داعمًا للتوجيه إلى صفحة التفاصيل.

## نظرة مفاهيمية على التوجيه باستخدام معاملات المسار {#conceptual-preview-of-routing-with-route-parameters}

لكل موقع سكني تفاصيل محددة يجب عرضها عندما ينتقل المستخدم إلى صفحة التفاصيل الخاصة بذلك العنصر. ولتحقيق هذا الهدف، ستحتاج إلى استخدام معاملات المسار (route parameters).

تتيح لك معاملات المسار تضمين معلومات ديناميكية ضمن عنوان URL للمسار. ولتحديد الموقع السكني الذي نقر عليه المستخدم ستستخدم الخاصية `id` من النوع `HousingLocation`.

<docs-workflow>

<docs-step title="استخدام `routerLink` للتنقل الديناميكي {#using-routerlink-for-dynamic-navigation}">
في الدرس 10، أضفت مسارًا ثانيًا إلى `src/app/routes.ts` يتضمن مقطعًا خاصًا يحدد معامل المسار، `id`:

```
'details/:id'
```

في هذه الحالة، `:id` ديناميكي ويتغير حسب الطريقة التي تطلب بها الشيفرة المسار.

1.  في `src/app/housing-location/housing-location.ts`، أضف وسم رابط إلى العنصر `section` وضمّن الموجّه (directive) `routerLink`:

    <docs-code language="angular-ts" header="إضافة رابط مع الموجّه routerLink إلى housing-location.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/housing-location/housing-location.ts" visibleLines="[18]"/>

    يتيح الموجّه `routerLink` لموجِّه Angular (Router) إنشاء روابط ديناميكية في التطبيق. القيمة المُسندة إلى `routerLink` هي مصفوفة من إدخالين: الجزء الثابت من المسار والبيانات الديناميكية.

    ولكي يعمل `routerLink` في القالب (template)، أضف استيرادًا على مستوى الملف لـ `RouterLink` من '@angular/router'، ثم حدّث مصفوفة `imports` في المكوّن (component) لتتضمن `RouterLink`.

1.  يمكنك الآن التأكد من أن التوجيه يعمل في تطبيقك. في المتصفح، حدّث الصفحة الرئيسية وانقر على الزر "Learn More" لأحد المواقع السكنية.

      <img alt="صفحة التفاصيل تعرض النص 'details works!'" src="assets/images/tutorials/first-app/homes-app-lesson-11-step-1.png">

</docs-step>

<docs-step title="احصل على معاملات المسار {#get-route-parameters}">
في هذه الخطوة، ستحصل على معامل المسار في `Details`. يعرض التطبيق حاليًا `details works!`. بعد ذلك ستحدّث الشيفرة لعرض قيمة `id` المُمررة عبر معاملات المسار.

1.  في `src/app/details/details.ts` حدّث القالب لاستيراد الدوال والأصناف والخدمات التي ستحتاج إلى استخدامها في `Details`:

      <docs-code header="تحديث الاستيرادات على مستوى الملف" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.ts" visibleLines="[1,4]"/>

1.  حدّث الخاصية `template` للمزخرِف (decorator) `@Component` لعرض القيمة `housingLocationId`:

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

    تمنح هذه الشيفرة `Details` إمكانية الوصول إلى ميزة الموجِّه `ActivatedRoute` التي تتيح لك الوصول إلى البيانات المتعلقة بالمسار الحالي. في `constructor`، تحوّل الشيفرة المعامل `id` المأخوذ من المسار من سلسلة نصية إلى رقم.

1.  احفظ جميع التغييرات.

1.  في المتصفح، انقر على أحد روابط "Learn More" لأحد المواقع السكنية وتأكد من أن القيمة الرقمية المعروضة في الصفحة تطابق الخاصية `id` لذلك الموقع في البيانات.
    </docs-step>

<docs-step title="خصّص `Details` {#customize-the-details}">
بما أن التوجيه يعمل الآن بشكل صحيح في التطبيق، فهذا وقت مناسب لتحديث قالب `Details` لعرض البيانات المحددة التي يمثلها الموقع السكني الموافق لمعامل المسار.

للوصول إلى البيانات ستضيف استدعاءً إلى `HousingService`.

1. حدّث شيفرة القالب لتطابق الشيفرة التالية:

   <docs-code language="angular-ts" header="تحديث قالب Details في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.ts" visibleLines="[8,29]"/>

   لاحظ أنه يتم الوصول إلى خصائص `housingLocation` باستخدام عامل التسلسل الاختياري (optional chaining) `?`. يضمن هذا ألا يتعطل التطبيق إذا كانت قيمة `housingLocation` هي null أو undefined.

1. حدّث متن الصنف `Details` ليطابق الشيفرة التالية:

   <docs-code language="angular-ts" header="تحديث الصنف Details في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.ts" visibleLines="[32,41]"/>

   أصبح لدى المكوّن الآن الشيفرة التي تعرض المعلومات الصحيحة بناءً على الموقع السكني المحدد. يتضمن `constructor` الآن استدعاءً إلى `HousingService` لتمرير معامل المسار كوسيط إلى دالة الخدمة `getHousingLocationById`.

1. انسخ الأنماط التالية إلى الملف `src/app/details/details.css`:

   <docs-code header="إضافة أنماط لـ Details" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/details/details.css" visibleLines="[1,72]"/>

   ثم احفظ تغييراتك

1. في المتصفح، حدّث الصفحة وتأكد من أنه عند النقر على رابط "Learn More" لموقع سكني معين تعرض صفحة التفاصيل المعلومات الصحيحة بناءً على بيانات ذلك العنصر المحدد.

<img alt="صفحة التفاصيل تسرد معلومات المنزل" src="assets/images/tutorials/first-app/homes-app-lesson-11-step-3.png">

</docs-step>

<docs-step title="تحقق من التنقل في `Home` {#check-navigation-in-the-home}">
في درس سابق حدّثت قالب `App` ليتضمن `routerLink`. وبإضافة تلك الشيفرة أصبح تطبيقك يتيح العودة إلى `Home` كلما نُقر على الشعار.

1.  تأكد من أن شيفرتك تطابق ما يلي:

      <docs-code language="angular-ts" header="التأكد من routerLink في app.ts" path="adev/src/content/tutorials/first-app/steps/12-forms/src/app/app.ts" visibleLines="[7,18]"/>

    من المفترض أن تكون شيفرتك محدّثة بالفعل، لكن تأكد من ذلك للاطمئنان.

    </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس أضفت التوجيه لإظهار صفحات التفاصيل.

أصبحت الآن تعرف كيف:

- تستخدم معاملات المسار لتمرير البيانات إلى مسار
- تستخدم الموجّه `routerLink` لاستخدام البيانات الديناميكية في إنشاء مسار
- تستخدم معامل المسار لاسترجاع البيانات من `HousingService` لعرض معلومات موقع سكني محدد.

عمل رائع حقًا حتى الآن.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/routing/read-route-state#get-information-about-the-current-route-with-activatedroute" title="معاملات المسار"/>
  <docs-pill href="guide/routing" title="نظرة عامة على التوجيه في Angular"/>
  <docs-pill href="guide/routing/common-router-tasks" title="مهام التوجيه الشائعة"/>
  <docs-pill href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Optional_chaining" title="عامل التسلسل الاختياري"/>
</docs-pill-row>
