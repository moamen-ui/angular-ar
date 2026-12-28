# إضافة الاستيفاء النصي إلى قالب المكوّن

يوضّح هذا الدرس كيفية إضافة الاستيفاء النصي (interpolation) إلى قوالب (templates) Angular لعرض بيانات ديناميكية في القالب.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=IFAly3Ss8dwqFx8N&amp;start=338"/>

## ما الذي ستتعلمه {#what-youll-learn}

- سيعرض تطبيقك قيمًا مستوفاة في قالب `HousingLocation`.
- سيعرض تطبيقك بيانات موقع سكني في المتصفح.

## نظرة مفاهيمية على الاستيفاء النصي {#conceptual-preview-of-interpolation}

في هذه الخطوة ستعرض في قالبٍ قيمًا مقروءة من خصائص `input` باستخدام الاستيفاء النصي.

باستخدام `{{ expression }}` في قوالب Angular، يمكنك عرض قيم من الخصائص ومن المُدخلات (`inputs`) ومن تعابير JavaScript الصالحة.

للحصول على شرح أكثر تفصيلًا، راجع دليل [عرض القيم باستخدام الاستيفاء النصي](guide/templates/binding#render-dynamic-text-with-text-interpolation).

<docs-workflow>

<docs-step title="حدّث قالب `HousingLocation` ليتضمن قيمًا مستوفاة {#update-housinglocation-template-to-include-interpolated-values}">
تضيف هذه الخطوة بنية HTML جديدة وقيمًا مستوفاة في قالب `HousingLocation`.

في محرر الشيفرة:

1.  انتقل إلى `src/app/housing-location/housing-location.ts`
1.  في الخاصية template للمزخرِف (decorator) `@Component`، استبدل ترميز HTML الموجود بالشيفرة التالية:

    <docs-code language="angular-ts"  header="حدّث قالب HousingLocation في housing-location.ts" path="adev/src/content/tutorials/first-app/steps/08-ngFor/src/app/housing-location/housing-location.ts" visibleLines="[6,17]"/>

في شيفرة القالب المحدَّثة هذه، استخدمت ربط الخصائص (property binding) لربط `housingLocation.photo` بالسمة `src`. وتستخدم السمة `alt` الاستيفاء النصي لإضافة سياق أوضح إلى النص البديل للصورة.

تستخدم الاستيفاء النصي لتضمين قيم `name` و`city` و`state` من الخاصية `housingLocation`.

</docs-step>

<docs-step title="تأكد من ظهور التغييرات في المتصفح {#confirm-the-changes-render-in-the-browser}">
1.  احفظ جميع التغييرات.
1.  افتح المتصفح وتأكد من أن التطبيق يعرض بيانات الصورة والمدينة والولاية النموذجية.
    <img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص التصفية وزر البحث وبطاقة الموقع السكني نفسها" src="assets/images/tutorials/first-app/homes-app-lesson-07-step-2.png">
</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أضفت بنية HTML جديدة واستخدمت صياغة قوالب Angular لعرض القيم في قالب `HousingLocation`.

أصبحت الآن تمتلك مهارتين مهمتين:

- تمرير البيانات إلى المكوّنات
- استيفاء القيم داخل قالب

بفضل هاتين المهارتين، أصبح بإمكان تطبيقك الآن مشاركة البيانات وعرض قيم ديناميكية في المتصفح. عمل رائع حتى الآن.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="guide/templates" title="صياغة القوالب"/>
  <docs-pill href="guide/templates/binding#render-dynamic-text-with-text-interpolation" title="عرض القيم باستخدام الاستيفاء النصي"/>
</docs-pill-row>
