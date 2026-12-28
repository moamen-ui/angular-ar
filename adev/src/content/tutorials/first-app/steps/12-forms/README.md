# إضافة نموذج إلى تطبيق Angular الخاص بك

يوضح هذا الدرس التعليمي كيفية إضافة نموذج (form) يجمع بيانات المستخدم إلى تطبيق Angular.
يبدأ هذا الدرس بتطبيق Angular يعمل، ويوضح كيفية إضافة نموذج إليه.

لا تُرسل البيانات التي يجمعها النموذج إلا إلى خدمة (service) التطبيق، التي تكتبها في وحدة تحكم المتصفح.
لا يغطي هذا الدرس استخدام واجهة برمجية من نوع REST لإرسال بيانات النموذج واستقبالها.

<docs-video src="https://www.youtube.com/embed/kWbk-dOJaNQ?si=FYMXGdUiT-qh321h"/>

IMPORTANT: نوصي باستخدام بيئتك المحلية لهذه الخطوة من الدرس التعليمي.

## ما ستتعلمه {#what-youll-learn}

- سيحتوي تطبيقك على نموذج يمكن للمستخدمين إدخال البيانات فيه لتُرسل إلى خدمة تطبيقك.
- ستكتب الخدمة البيانات القادمة من النموذج في سجل وحدة تحكم المتصفح.

<docs-workflow>

<docs-step title="أضف دالة لإرسال بيانات النموذج {#add-a-method-to-send-form-data}">
تضيف هذه الخطوة دالة (method) إلى خدمة تطبيقك تستقبل بيانات النموذج لإرسالها إلى وجهة البيانات.
في هذا المثال، تكتب الدالة البيانات القادمة من النموذج في سجل وحدة تحكم المتصفح.

في لوحة **Edit** في بيئة التطوير (IDE) لديك:

1.  في `src/app/housing-service.ts`، داخل الصنف `HousingService`، الصق هذه الدالة في أسفل تعريف الصنف.

       <docs-code header="دالة الإرسال في src/app/housing-service.ts" path="adev/src/content/tutorials/first-app/steps/13-search/src/app/housing-service.ts" visibleLines="[119,123]"/>

1.  تأكد من أن التطبيق يُبنى دون أخطاء.
    صحّح أي أخطاء قبل أن تنتقل إلى الخطوة التالية.
    </docs-step>

<docs-step title="أضف دوال النموذج إلى صفحة التفاصيل {#add-the-form-functions-to-the-details-page}">
تضيف هذه الخطوة إلى صفحة التفاصيل الشيفرة التي تعالج تفاعلات النموذج.

في لوحة **Edit** في بيئة التطوير لديك، في `src/app/details/details.ts`:

1.  بعد عبارات `import` في أعلى الملف، أضف الشيفرة التالية لاستيراد أصناف النماذج في Angular.

      <docs-code header="استيرادات النماذج في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/13-search/src/app/details/details.ts" visibleLines="[5]"/>

1.  في البيانات الوصفية (metadata) للمزخرِف (decorator) `Details`، حدّث الخاصية `imports` بالشيفرة التالية:

      <docs-code header="الموجّه imports في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/13-search/src/app/details/details.ts" visibleLines="[9]"/>

1.  في الصنف `Details`، قبل دالة البناء `constructor()`، أضف الشيفرة التالية لإنشاء كائن النموذج.

      <docs-code header="الموجّه template في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/13-search/src/app/details/details.ts" visibleLines="[52,56]"/>

    في Angular، `FormGroup` و `FormControl` هما نوعان يتيحان لك بناء النماذج. يمكن للنوع `FormControl` أن يوفر قيمة افتراضية وأن يحدد شكل بيانات النموذج. في هذا المثال `firstName` من النوع `string` والقيمة الافتراضية سلسلة نصية فارغة.

1.  في الصنف `Details`، بعد دالة البناء `constructor()`، أضف الشيفرة التالية لمعالجة النقر على **Apply now**.

      <docs-code header="الموجّه template في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/13-search/src/app/details/details.ts" visibleLines="[62,68]"/>

    هذا الزر غير موجود بعد، وستضيفه في الخطوة التالية. في الشيفرة أعلاه، قد تُرجع عناصر `FormControl` القيمة `null`. تستخدم هذه الشيفرة معامل الدمج مع القيم الفارغة (nullish coalescing) لتعتمد سلسلة نصية فارغة افتراضيًا إذا كانت القيمة `null`.

1.  تأكد من أن التطبيق يُبنى دون أخطاء.
    صحّح أي أخطاء قبل أن تنتقل إلى الخطوة التالية.
    </docs-step>

<docs-step title="أضف ترميز النموذج إلى صفحة التفاصيل {#add-the-forms-markup-to-the-details-page}">
تضيف هذه الخطوة إلى صفحة التفاصيل الترميز الذي يعرض النموذج.

في لوحة **Edit** في بيئة التطوير لديك، في `src/app/details/details.ts`:

1. في البيانات الوصفية للمزخرِف `Details`، حدّث HTML في `template` ليطابق الشيفرة التالية، وذلك لإضافة ترميز النموذج.

   <docs-code language="angular-ts" header="الموجّه template في src/app/details/details.ts" path="adev/src/content/tutorials/first-app/steps/13-search/src/app/details/details.ts" visibleLines="[10,45]"/>

   يتضمن القالب (template) الآن معالج الحدث `(submit)="submitApplication()"`. يستخدم Angular صياغة الأقواس حول اسم الحدث لتعريف الأحداث في شيفرة القالب. الشيفرة الموجودة على الجانب الأيمن من علامة المساواة هي الشيفرة التي يجب تنفيذها عند إطلاق هذا الحدث. يمكنك الربط بأحداث المتصفح والأحداث المخصصة.

1. تأكد من أن التطبيق يُبنى دون أخطاء.
   صحّح أي أخطاء قبل أن تنتقل إلى الخطوة التالية.

   <img alt="صفحة تفاصيل تحتوي على نموذج للتقدم بطلب السكن في هذا الموقع" src="assets/images/tutorials/first-app/homes-app-lesson-12-step-3.png">

</docs-step>

<docs-step title="اختبر النموذج الجديد في تطبيقك {#test-your-apps-new-form}">
تختبر هذه الخطوة النموذج الجديد للتأكد من أنه عند إرسال بيانات النموذج إلى التطبيق تظهر تلك البيانات في سجل وحدة التحكم.

1. في لوحة **Terminal** في بيئة التطوير لديك، نفّذ `ng serve` إن لم يكن قيد التشغيل بالفعل.
1. في متصفحك، افتح تطبيقك على `http://localhost:4200`.
1. انقر بزر الفأرة الأيمن على التطبيق في المتصفح واختر من قائمة السياق **Inspect**.
1. في نافذة أدوات المطور، اختر علامة التبويب **Console**.
   تأكد من أن نافذة أدوات المطور ظاهرة أثناء الخطوات التالية
1. في تطبيقك:
   1. حدد موقعًا سكنيًا وانقر على **Learn more** لرؤية تفاصيل المنزل.
   1. في صفحة تفاصيل المنزل، مرّر إلى الأسفل للعثور على النموذج الجديد.
   1. أدخل بيانات في حقول النموذج، فأي بيانات تفي بالغرض.
   1. اختر **Apply now** لإرسال البيانات.
1. في نافذة أدوات المطور، راجع مخرجات السجل للعثور على بيانات النموذج.
   </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أضفت نموذجًا باستخدام ميزة النماذج في Angular، وربطت البيانات المُدخلة في النموذج بمكوّن (component) باستخدام معالج حدث.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/forms" title="نماذج Angular"/>
  <docs-pill href="guide/templates/event-listeners" title="معالجة الأحداث"/>
</docs-pill-row>
