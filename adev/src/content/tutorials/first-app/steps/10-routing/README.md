# أضف المسارات إلى التطبيق

يوضح هذا الدرس التعليمي كيفية إضافة المسارات (routes) إلى تطبيقك.

<docs-video src="https://www.youtube.com/embed/r5DEBMuStPw?si=H6Bx6nLJoMLaMxkx" />

IMPORTANT: نوصي باستخدام بيئتك المحلية لتعلم التوجيه (routing).

## ما ستتعلمه {#what-youll-learn}

في نهاية هذا الدرس سيكون تطبيقك داعمًا للتوجيه.

## نظرة مفاهيمية على التوجيه {#conceptual-preview-of-routing}

يقدم هذا الدرس التعليمي التوجيه في Angular. التوجيه هو القدرة على التنقل من مكوّن (component) في التطبيق إلى آخر. في [تطبيقات الصفحة الواحدة (SPA)](guide/routing)، لا تُحدَّث سوى أجزاء من الصفحة لتمثل العرض (view) المطلوب للمستخدم.

يتيح [الموجِّه في Angular (Router)](guide/routing) للمستخدمين التصريح عن المسارات وتحديد المكوّن الذي يجب عرضه على الشاشة إذا طلب التطبيق ذلك المسار.

في هذا الدرس، ستفعّل التوجيه في تطبيقك للتنقل إلى صفحة التفاصيل.

<docs-workflow>

<docs-step title="أنشئ مكوّن تفاصيل افتراضيًا  {#create-a-default-details-component-}">
1. من الطرفية، أدخل الأمر التالي لإنشاء `Details`:

    ```shell
    ng generate component details
    ```

    سيمثل هذا المكوّن صفحة التفاصيل التي توفر مزيدًا من المعلومات عن موقع سكني معين.

</docs-step>

<docs-step title="أضف التوجيه إلى التطبيق {#add-routing-to-the-application}">
1.  في المجلد `src/app`، أنشئ ملفًا باسم `routes.ts`. في هذا الملف سنعرّف المسارات في التطبيق.

2.  في `main.ts`، أجرِ التحديثات التالية لتفعيل التوجيه في التطبيق:
    1.  استورد ملف المسارات والدالة `provideRouter`:

          <docs-code header="استيراد تفاصيل التوجيه في src/main.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/main.ts" visibleLines="[3,4]"/>

    1.  حدّث استدعاء `bootstrapApplication` ليتضمن إعدادات التوجيه:

          <docs-code header="إضافة إعدادات الموجِّه في src/main.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/main.ts" visibleLines="[6,8]"/>

3.  في `src/app/app.ts`، حدّث المكوّن ليستخدم التوجيه:
    1.  أضف استيرادات على مستوى الملف للموجّهين (directives) `RouterLink` و`RouterOutlet` الخاصين بالموجِّه (Router):

          <docs-code language="angular-ts" header="استيراد موجّهات الموجِّه في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/app.ts" visibleLines="[2]"/>

    1.  في قائمة imports ضمن البيانات الوصفية (metadata) للمزخرِف `@Component`، استبدل `Home` بـ `RouterLink` و`RouterOutlet`:

          <docs-code language="angular-ts" header="إضافة موجّهات الموجِّه إلى استيرادات المكوّن في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/app.ts" visibleLines="[6]"/>

    1.  في الخاصية `template`، استبدل الوسم `<app-home />` بالموجّه `<router-outlet>` وأضف رابطًا للعودة إلى الصفحة الرئيسية. يجب أن تطابق شيفرتك هذه الشيفرة:

          <docs-code language="angular-ts" header="إضافة router-outlet في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/app.ts" visibleLines="[7,18]"/>

</docs-step>

<docs-step title="أضف مسارًا إلى المكوّن الجديد {#add-route-to-new-component}">
في الخطوة السابقة أزلت الإشارة إلى المكوّن `<app-home>` في القالب. في هذه الخطوة، ستضيف مسارًا جديدًا إلى ذلك المكوّن.

1. في `routes.ts`، أجرِ التحديثات التالية لإنشاء مسار.
   1. أضف استيرادات على مستوى الملف لكل من `Home` و`Details` والنوع `Routes` الذي ستستخدمه في تعريفات المسارات.

      <docs-code header="استيراد المكوّنات و Routes" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/routes.ts" visibleLines="[1,3]"/>

   1. عرّف متغيرًا باسم `routeConfig` من النوع `Routes` وعرّف مسارين للتطبيق:
      <docs-code header="إضافة المسارات إلى التطبيق" path="adev/src/content/tutorials/first-app/steps/11-details-page/src/app/routes.ts" visibleLines="[5,18]"/>

      تمثل الإدخالات في المصفوفة `routeConfig` المسارات في التطبيق. ينتقل الإدخال الأول إلى `Home` كلما طابق عنوان url القيمة `''`. ويستخدم الإدخال الثاني تنسيقًا خاصًا سنعود إليه في درس قادم.

1. احفظ جميع التغييرات وتأكد من أن التطبيق يعمل في المتصفح. يجب أن يظل التطبيق يعرض قائمة المواقع السكنية.
   </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، فعّلت التوجيه في تطبيقك وعرّفت مسارات جديدة. أصبح بإمكان تطبيقك الآن دعم التنقل بين العروض. في الدرس التالي، ستتعلم التنقل إلى صفحة "التفاصيل" لموقع سكني معين.

أنت تحرز تقدمًا كبيرًا في تطبيقك، أحسنت.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/routing" title="نظرة عامة على التوجيه في Angular"/>
  <docs-pill href="guide/routing/common-router-tasks" title="مهام التوجيه الشائعة"/>
</docs-pill-row>
