# إنشاء واجهة

يوضّح هذا الدرس كيفية إنشاء واجهة (interface) وتضمينها في أحد الـ components في تطبيقك.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=YkFSeUeV8Ixtz8pm"/>

## ما الذي ستتعلمه {#what-youll-learn}

- سيحتوي تطبيقك على واجهة (interface) جديدة يمكنه أن يستخدمها كنوع (type) بيانات.
- سيحتوي تطبيقك على نسخة من الواجهة الجديدة تتضمن بيانات نموذجية.

## نظرة مفاهيمية على الواجهات {#conceptual-preview-of-interfaces}

[الواجهات (interface)](https://www.typescriptlang.org/docs/handbook/interfaces.html) أنواع بيانات مخصصة لتطبيقك.

يستخدم Angular لغة TypeScript للاستفادة من العمل في بيئة برمجة محددة الأنواع (strongly typed).
يقلّل التحقق الصارم من الأنواع احتمال أن يرسل أحد عناصر (element) تطبيقك بيانات منسّقة تنسيقًا خاطئًا إلى عنصر آخر.
يلتقط مصرِّف (compiler) TypeScript أخطاء عدم تطابق الأنواع هذه، ويمكن أيضًا اكتشاف كثير منها في الـ IDE.

في هذا الدرس، ستنشئ واجهة لتعريف خصائص (property) تمثّل بيانات موقع سكني واحد.

<docs-workflow>

<docs-step title="أنشئ واجهة Angular جديدة {#create-a-new-angular-interface}">
تنشئ هذه الخطوة واجهة جديدة في تطبيقك.

في لوحة **Terminal** في الـ IDE:

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.
1. في المجلد `first-app`، شغّل هذا الأمر لإنشاء الواجهة الجديدة.

   ```shell

   ng generate interface housinglocation

   ```

1. شغّل `ng serve` لبناء التطبيق وتشغيله على `http://localhost:4200`.
1. في متصفح، افتح `http://localhost:4200` لترى تطبيقك.
1. تأكد من أن التطبيق يُبنى دون أخطاء.
   صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.
   </docs-step>

<docs-step title="أضف خصائص إلى الواجهة الجديدة {#add-properties-to-the-new-interface}">
تضيف هذه الخطوة إلى الواجهة الخصائص التي يحتاجها تطبيقك لتمثيل موقع سكني.

1.  في لوحة **Terminal** في الـ IDE، شغّل الأمر `ng serve`، إن لم يكن قيد التشغيل بالفعل، لبناء التطبيق وتشغيله على `http://localhost:4200`.
1.  في لوحة **Edit** في الـ IDE، افتح الملف `src/app/housinglocation.ts`.
1.  في `housinglocation.ts`، استبدل المحتوى الافتراضي بالشيفرة التالية لتجعل واجهتك الجديدة مطابقة لهذا المثال.

      <docs-code header="حدّث src/app/housinglocation.ts ليطابق هذه الشيفرة" path="adev/src/content/tutorials/first-app/steps/05-inputs/src/app/housinglocation.ts" visibleLines="[1,10]" />

1.  احفظ تغييراتك وتأكد من أن التطبيق لا يعرض أي أخطاء. صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.

عند هذه النقطة، تكون قد عرّفت واجهة تمثّل بيانات موقع سكني، بما فيها `id` و`name` ومعلومات الموقع.
</docs-step>

<docs-step title="أنشئ منزلًا تجريبيًا لتطبيقك {#create-a-test-house-for-your-app}">
لديك الآن واجهة، لكنك لا تستخدمها بعد.

في هذه الخطوة، ستنشئ نسخة من الواجهة وتسند إليها بعض البيانات النموذجية.
لن ترى هذه البيانات النموذجية تظهر في تطبيقك بعد.
لا تزال أمامك بضعة دروس قبل أن يحدث ذلك.

1.  في لوحة **Terminal** في الـ IDE، شغّل الأمر `ng serve`، إن لم يكن قيد التشغيل بالفعل، لبناء التطبيق وتشغيله على `http://localhost:4200`.
1.  في لوحة **Edit** في الـ IDE، افتح `src/app/home/home.ts`.
1.  في `src/app/home/home.ts`، أضف عبارة الاستيراد (statement) هذه بعد عبارات `import` الموجودة كي يتمكن `Home` من استخدام الواجهة الجديدة.

      <docs-code language="angular-ts" header="استيراد Home في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/05-inputs/src/app/home/home.ts" visibleLines="[3]"/>

1.  في `src/app/home/home.ts`، استبدل التعريف الفارغ `export class Home {}` بهذه الشيفرة لإنشاء نسخة واحدة من الواجهة الجديدة في الـ component.

      <docs-code language="angular-ts" header="أضف بيانات نموذجية إلى src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/05-inputs/src/app/home/home.ts" visibleLines="[21,34]"/>

1.  تأكد من أن ملف `home.ts` لديك يطابق هذا المثال.

      <docs-code language="angular-ts" header="src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/05-inputs/src/app/home/home.ts" visibleLines="[1,34]" />

    بإضافة الخاصية `housingLocation` من النوع `HousingLocation` إلى الصنف `Home`، نستطيع التأكد من أن البيانات تطابق وصف الواجهة. وإذا لم تستوفِ البيانات وصف الواجهة، فلدى الـ IDE معلومات كافية لتعطينا أخطاء مفيدة.

1.  احفظ تغييراتك وتأكد من أن التطبيق لا يحتوي على أي أخطاء. افتح المتصفح وتأكد من أن تطبيقك لا يزال يعرض الرسالة "housing-location works!"

      <img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص التصفية وزر البحث والرسالة 'housing-location works!'" src="assets/images/tutorials/first-app/homes-app-lesson-03-step-2.png">

1.  صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.
    </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أنشأت واجهة نتج عنها نوع بيانات جديد لتطبيقك.
يتيح لك نوع البيانات الجديد هذا أن تحدّد المواضع التي تكون فيها بيانات `HousingLocation` مطلوبة.
كما يتيح نوع البيانات الجديد هذا للـ IDE ولمصرِّف TypeScript التأكد من استخدام بيانات `HousingLocation` حيث تكون مطلوبة.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="cli/generate/interface" title="ng generate interface"/>
  <docs-pill href="cli/generate" title="ng generate"/>
</docs-pill-row>
