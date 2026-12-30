# إضافة input إلى الـ component

يوضّح هذا الدرس كيفية إنشاء `input` للـ component واستخدامه لتمرير البيانات إلى الـ component بغرض تخصيصه.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=WvRGFSkW_7_zDIFD&amp;start=241"/>

NOTE: يعرض هذا الفيديو صياغة (syntax) أقدم، لكن المفاهيم الرئيسية لا تزال صالحة.

## ما الذي ستتعلمه {#what-youll-learn}

سيحتوي الـ template `HousingLocation` في تطبيقك على خاصية `HousingLocation` لاستقبال input.

## نظرة مفاهيمية على الـ inputs {#conceptual-preview-of-inputs}

تتيح [الـ inputs](api/core/input) للـ components أن تحدّد البيانات التي يمكن تمريرها إليها من الـ component الأب (parent).

في هذا الدرس، ستعرّف خاصية `input` في الـ component `HousingLocation` تمكّنك من تخصيص البيانات المعروضة في الـ component.

تعرّف على المزيد في دليلَي [استقبال البيانات بخصائص (property) الـ input](guide/components/inputs) و[الأحداث (event) المخصصة باستخدام الـ outputs](guide/components/outputs).

<docs-workflow>

<docs-step title="استورد الدالة input() {#import-the-input-function}">
في محرر الشيفرة، استورد الدالة المساعدة `input` من `@angular/core` والواجهة `HousingLocationInfo` من `../housinglocation` إلى الـ component `HousingLocation`.

<docs-code header="استيراد input و HousingLocationInfo في housing-location.ts" path="adev/src/content/tutorials/first-app/steps/06-property-binding/src/app/housing-location/housing-location.ts" visibleLines="[1,2]"/>

</docs-step>

<docs-step title="أضف خاصية الـ input {#add-the-input-property}">
أضف خاصية مطلوبة باسم `housingLocation` وهيّئها باستخدام `input.required()` مع النوع `HousingLocationInfo`.

  <docs-code header="صرّح بخاصية الـ input في housing-location.ts" path="adev/src/content/tutorials/first-app/steps/06-property-binding/src/app/housing-location/housing-location.ts" visibleLines="[10]"/>

عليك استدعاء الدالة `required` على `input` للإشارة إلى أن الـ component الأب يجب أن يوفّر قيمة. في تطبيق المثال لدينا، نعلم أن هذه القيمة ستُمرَّر دائمًا، وهذا مقصود في التصميم. يضمن استدعاء `.required()` أن المصرِّف (compiler) في TypeScript يفرض ذلك ويعامل الخاصية على أنها غير قابلة لأن تكون null (non-nullable) عند استخدام هذا الـ component في template.

</docs-step>

<docs-step title="مرّر البيانات إلى الـ input {#pass-data-to-the-input}">
أرسل قيمة `housingLocation` من الـ component `Home` إلى الخاصية `housingLocation` في الـ component HousingLocation.

<docs-code language="angular-ts" header="صرّح بخاصية الـ input لـ HousingLocation في home.ts" path="adev/src/content/tutorials/first-app/steps/06-property-binding/src/app/home/home.ts" visibleLines="[16]"/>

</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أنشأت خاصية `input` جديدة. واستخدمت أيضًا الدالة `.required` لضمان أن تكون قيمة الـ signal معرَّفة دائمًا.

<docs-pill-row>
  <docs-pill href="guide/components/inputs" title="استقبال البيانات بخصائص الـ input"/>
  <docs-pill href="guide/components/outputs" title="الأحداث المخصصة باستخدام الـ outputs"/>
</docs-pill-row>
