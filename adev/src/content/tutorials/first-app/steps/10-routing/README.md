# أضف الـ routes إلى التطبيق

يوضح هذا الدرس التعليمي كيفية إضافة الـ routes إلى تطبيقك.

<docs-video src="https://www.youtube.com/embed/r5DEBMuStPw?si=H6Bx6nLJoMLaMxkx" />

IMPORTANT: نوصي باستخدام بيئتك المحلية لتعلم الـ routing.

## ما ستتعلمه {#what-youll-learn}

في نهاية هذا الدرس سيكون تطبيقك داعمًا للـ routing.

## نظرة مفاهيمية على الـ routing {#conceptual-preview-of-routing}

يقدم هذا الدرس التعليمي الـ routing في Angular. الـ routing هو القدرة على التنقل من component في التطبيق إلى آخر. في [تطبيقات الصفحة الواحدة (SPA)](guide/routing)، لا تُحدَّث سوى أجزاء من الصفحة لتمثل الـ view المطلوب للمستخدم.

يتيح [الـ Router في Angular](guide/routing) للمستخدمين التصريح عن الـ routes وتحديد الـ component الذي يجب عرضه على الشاشة إذا طلب التطبيق ذلك الـ route.

في هذا الدرس، ستفعّل الـ routing في تطبيقك للتنقل إلى صفحة التفاصيل.

<docs-workflow>

<docs-step title="أنشئ component تفاصيل افتراضيًا  {#create-a-default-details-component-}">
1. من الطرفية، أدخل الأمر التالي لإنشاء `Details`:

    ```shell
    ng generate component details
    ```

    سيمثل هذا الـ component صفحة التفاصيل التي توفر مزيدًا من المعلومات عن موقع سكني معين.

</docs-step>

<docs-step title="أضف الـ routing إلى التطبيق {#add-routing-to-the-application}">
1.  في المجلد `src/app`، أنشئ ملفًا باسم `routes.ts`. في هذا الملف سنعرّف الـ routes في التطبيق.

2.  في `main.ts`، أجرِ التحديثات التالية لتفعيل الـ routing في التطبيق:
    1.  استورد ملف الـ routes والدالة `provideRouter`:

          <docs-code header="استيراد تفاصيل الـ routing في src/main.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/main.ts" visibleLines="[3,4]"/>

    1.  حدّث استدعاء `bootstrapApplication` ليتضمن إعدادات الـ routing:

          <docs-code header="إضافة إعدادات الـ router في src/main.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/main.ts" visibleLines="[6,8]"/>

3.  في `src/app/app.ts`، حدّث الـ component ليستخدم الـ routing:
    1.  أضف استيرادات على مستوى الملف للـ directives `RouterLink` و`RouterOutlet` الخاصة بالـ router:

          <docs-code language="angular-ts" header="استيراد الـ directives الخاصة بالـ router في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/app.ts" visibleLines="[2]"/>

    1.  في قائمة imports ضمن الـ metadata للـ decorator `@Component`، استبدل `Home` بـ `RouterLink` و`RouterOutlet`:

          <docs-code language="angular-ts" header="إضافة الـ directives الخاصة بالـ router إلى imports الـ component في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/app.ts" visibleLines="[6]"/>

    1.  في الخاصية `template`، استبدل الوسم `<app-home />` بالـ directive `<router-outlet>` وأضف رابطًا للعودة إلى الصفحة الرئيسية. يجب أن تطابق شيفرتك هذه الشيفرة:

          <docs-code language="angular-ts" header="إضافة router-outlet في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/app.ts" visibleLines="[7,18]"/>

</docs-step>

<docs-step title="أضف route إلى الـ component الجديد {#add-route-to-new-component}">
في الخطوة السابقة أزلت الإشارة إلى الـ component `<app-home>` في الـ template. في هذه الخطوة، ستضيف route جديدًا إلى ذلك الـ component.

1. في `routes.ts`، أجرِ التحديثات التالية لإنشاء route.
   1. أضف استيرادات على مستوى الملف لكل من `Home` و`Details` والنوع `Routes` الذي ستستخدمه في تعريفات الـ routes.

      <docs-code header="استيراد الـ components و Routes" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/routes.ts" visibleLines="[1,3]"/>

   1. عرّف متغيرًا (variable) باسم `routeConfig` من النوع `Routes` وعرّف اثنين من الـ routes للتطبيق:
      <docs-code header="إضافة الـ routes إلى التطبيق" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/routes.ts" visibleLines="[5,18]"/>

      تمثل الإدخالات في المصفوفة `routeConfig` الـ routes في التطبيق. ينتقل الإدخال الأول إلى `Home` كلما طابق عنوان url القيمة `''`. ويستخدم الإدخال الثاني تنسيقًا خاصًا سنعود إليه في درس قادم.

1. احفظ جميع التغييرات وتأكد من أن التطبيق يعمل في المتصفح. يجب أن يظل التطبيق يعرض قائمة المواقع السكنية.
   </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، فعّلت الـ routing في تطبيقك وعرّفت routes جديدة. أصبح بإمكان تطبيقك الآن دعم التنقل بين الـ views. في الدرس التالي، ستتعلم التنقل إلى صفحة "التفاصيل" لموقع سكني معين.

أنت تحرز تقدمًا كبيرًا في تطبيقك، أحسنت.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/routing" title="نظرة عامة على الـ routing في Angular"/>
  <docs-pill href="guide/routing/common-router-tasks" title="مهام الـ routing الشائعة"/>
</docs-pill-row>
