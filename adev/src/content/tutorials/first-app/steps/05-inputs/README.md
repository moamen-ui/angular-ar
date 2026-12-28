# إضافة مُدخل إلى المكوّن

يوضّح هذا الدرس كيفية إنشاء مُدخل (`input`) للمكوّن (component) واستخدامه لتمرير البيانات إلى المكوّن بغرض تخصيصه.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=WvRGFSkW_7_zDIFD&amp;start=241"/>

NOTE: يعرض هذا الفيديو صياغة أقدم، لكن المفاهيم الرئيسية لا تزال صالحة.

## ما الذي ستتعلمه {#what-youll-learn}

سيحتوي قالب (template) `HousingLocation` في تطبيقك على خاصية `HousingLocation` لاستقبال المُدخل.

## نظرة مفاهيمية على المُدخلات {#conceptual-preview-of-inputs}

تتيح [المُدخلات](api/core/input) للمكوّنات أن تحدّد البيانات التي يمكن تمريرها إليها من المكوّن الأب.

في هذا الدرس، ستعرّف خاصية `input` في المكوّن `HousingLocation` تمكّنك من تخصيص البيانات المعروضة في المكوّن.

تعرّف على المزيد في دليلَي [استقبال البيانات بخصائص المُدخلات](guide/components/inputs) و[الأحداث المخصصة باستخدام المُخرجات](guide/components/outputs).

<docs-workflow>

<docs-step title="استورد الدالة input() {#import-the-input-function}">
في محرر الشيفرة، استورد الدالة المساعدة `input` من `@angular/core` والواجهة `HousingLocationInfo` من `../housinglocation` إلى المكوّن `HousingLocation`.

<docs-code header="استيراد input و HousingLocationInfo في housing-location.ts" path="adev/src/content/tutorials/first-app/steps/06-property-binding/src/app/housing-location/housing-location.ts" visibleLines="[1,2]"/>

</docs-step>

<docs-step title="أضف خاصية المُدخل {#add-the-input-property}">
أضف خاصية مطلوبة باسم `housingLocation` وهيّئها باستخدام `input.required()` مع النوع `HousingLocationInfo`.

  <docs-code header="صرّح بخاصية المُدخل في housing-location.ts" path="adev/src/content/tutorials/first-app/steps/06-property-binding/src/app/housing-location/housing-location.ts" visibleLines="[10]"/>

عليك استدعاء الدالة `required` على `input` للإشارة إلى أن المكوّن الأب يجب أن يوفّر قيمة. في تطبيق المثال لدينا، نعلم أن هذه القيمة ستُمرَّر دائمًا، وهذا مقصود في التصميم. يضمن استدعاء `.required()` أن مصرِّف TypeScript يفرض ذلك ويعامل الخاصية على أنها غير قابلة لأن تكون null (non-nullable) عند استخدام هذا المكوّن في قالب.

</docs-step>

<docs-step title="مرّر البيانات إلى المُدخل {#pass-data-to-the-input}">
أرسل قيمة `housingLocation` من المكوّن `Home` إلى الخاصية `housingLocation` في المكوّن HousingLocation.

<docs-code language="angular-ts" header="صرّح بخاصية المُدخل لـ HousingLocation في home.ts" path="adev/src/content/tutorials/first-app/steps/06-property-binding/src/app/home/home.ts" visibleLines="[16]"/>

</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أنشأت خاصية `input` جديدة. واستخدمت أيضًا الدالة `.required` لضمان أن تكون قيمة الإشارة (signal) معرَّفة دائمًا.

<docs-pill-row>
  <docs-pill href="guide/components/inputs" title="استقبال البيانات بخصائص المُدخلات"/>
  <docs-pill href="guide/components/outputs" title="الأحداث المخصصة باستخدام المُخرجات"/>
</docs-pill-row>
