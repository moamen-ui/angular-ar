# إضافة interpolation إلى template الـ component

يوضّح هذا الدرس كيفية إضافة الـ interpolation إلى الـ templates في Angular لعرض بيانات ديناميكية في الـ template.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=IFAly3Ss8dwqFx8N&amp;start=338"/>

## ما الذي ستتعلمه {#what-youll-learn}

- سيعرض تطبيقك قيمًا مُدرَجة عبر الـ interpolation في الـ template `HousingLocation`.
- سيعرض تطبيقك بيانات موقع سكني في المتصفح.

## نظرة مفاهيمية على الـ interpolation {#conceptual-preview-of-interpolation}

في هذه الخطوة ستعرض في template قيمًا مقروءة من خصائص `input` باستخدام الـ interpolation.

باستخدام `{{ expression }}` في templates Angular، يمكنك عرض قيم من الخصائص (property) ومن الـ `inputs` ومن تعابير (expression) JavaScript الصالحة.

للحصول على شرح أكثر تفصيلًا، راجع دليل [عرض القيم باستخدام الـ interpolation](guide/templates/binding#render-dynamic-text-with-text-interpolation).

<docs-workflow>

<docs-step title="حدّث الـ template `HousingLocation` ليتضمن قيمًا مُدرَجة عبر الـ interpolation {#update-housinglocation-template-to-include-interpolated-values}">
تضيف هذه الخطوة بنية HTML جديدة وقيمًا مُدرَجة عبر الـ interpolation في الـ template `HousingLocation`.

في محرر الشيفرة:

1.  انتقل إلى `src/app/housing-location/housing-location.ts`
1.  في الخاصية template للـ decorator `@Component`، استبدل ترميز HTML الموجود بالشيفرة التالية:

    <docs-code language="angular-ts"  header="حدّث الـ template HousingLocation في housing-location.ts" path="adev/src/content/tutorials/first-app/steps/08-ngFor/src/app/housing-location/housing-location.ts" visibleLines="[6,17]"/>

في شيفرة الـ template المحدَّثة هذه، استخدمت الـ property binding لربط `housingLocation.photo` بالسمة `src`. وتستخدم السمة `alt` الـ interpolation لإضافة سياق أوضح إلى النص البديل للصورة.

تستخدم الـ interpolation لتضمين قيم `name` و`city` و`state` من الخاصية `housingLocation`.

</docs-step>

<docs-step title="تأكد من ظهور التغييرات في المتصفح {#confirm-the-changes-render-in-the-browser}">
1.  احفظ جميع التغييرات.
1.  افتح المتصفح وتأكد من أن التطبيق يعرض بيانات الصورة والمدينة والولاية النموذجية.
    <img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص التصفية وزر البحث وبطاقة الموقع السكني نفسها" src="assets/images/tutorials/first-app/homes-app-lesson-07-step-2.png">
</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أضفت بنية HTML جديدة واستخدمت صياغة (syntax) الـ templates في Angular لعرض القيم في الـ template `HousingLocation`.

أصبحت الآن تمتلك مهارتين مهمتين:

- تمرير البيانات إلى الـ components
- إدراج القيم داخل template باستخدام الـ interpolation

بفضل هاتين المهارتين، أصبح بإمكان تطبيقك الآن مشاركة البيانات وعرض قيم ديناميكية في المتصفح. عمل رائع حتى الآن.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="guide/templates" title="صياغة الـ templates"/>
  <docs-pill href="guide/templates/binding#render-dynamic-text-with-text-interpolation" title="عرض القيم باستخدام الـ interpolation"/>
</docs-pill-row>
