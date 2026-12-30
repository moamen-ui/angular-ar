# إنشاء الـ component HousingLocation في التطبيق

يوضّح هذا الدرس كيفية إضافة الـ component `HousingLocation` إلى تطبيق Angular.

<docs-video src="https://www.youtube.com/embed/R0nRX8jD2D0?si=U4ONEbPvtptdUHTt&amp;start=440"/>

## ما الذي ستتعلمه {#what-youll-learn}

سيحتوي تطبيقك على component جديد، `HousingLocation`، وسيعرض رسالة تؤكد أن الـ component أُضيف إلى تطبيقك.

<docs-workflow>

<docs-step title="أنشئ `HousingLocation` {#create-the-housinglocation}">
في هذه الخطوة، ستنشئ component جديدًا لتطبيقك.

في لوحة **Terminal** في الـ IDE:

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.

1. شغّل هذا الأمر لإنشاء `HousingLocation` جديد

   ```shell
   ng generate component housingLocation
   ```

1. شغّل هذا الأمر لبناء تطبيقك وتشغيله.

   ```shell
   ng serve
   ```

   NOTE: هذه الخطوة تخص بيئتك المحلية فقط!

1. افتح متصفحًا وانتقل إلى `http://localhost:4200` للوصول إلى التطبيق.
1. تأكد من أن التطبيق يُبنى دون أخطاء.

   HELPFUL: يُفترض أن يُعرض كما كان في الدرس السابق، لأنك رغم إضافتك component جديدًا لم تضمّنه بعد في أي من الـ templates الخاصة بالتطبيق.

1. اترك `ng serve` قيد التشغيل أثناء إكمال الخطوات التالية.
   </docs-step>

<docs-step title="أضف الـ component الجديد إلى تخطيط تطبيقك {#add-the-new-component-to-your-apps-layout}">
في هذه الخطوة، ستضيف الـ component الجديد `HousingLocation` إلى `Home` في تطبيقك، ليظهر في تخطيط تطبيقك.

في لوحة **Edit** في الـ IDE:

1.  افتح `home.ts` في المحرر.
1.  في `home.ts`، استورد `HousingLocation` بإضافة هذا السطر إلى الاستيرادات على مستوى الملف.

      <docs-code header="استيراد HousingLocation في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/home/home.ts" visibleLines="[2]"/>

1.  بعد ذلك حدّث الخاصية `imports` في الـ metadata الخاص بالـ decorator `@Component` بإضافة `HousingLocation` إلى المصفوفة (array).

      <docs-code  header="أضف HousingLocation إلى مصفوفة imports في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/home/home.ts" visibleLines="[6]"/>

1.  أصبح الـ component الآن جاهزًا للاستخدام في الـ template الخاص بـ `Home`. حدّث الخاصية `template` في الـ metadata الخاص بالـ decorator `@Component` لتتضمن إشارةً إلى الوسم `<app-housing-location>`.

      <docs-code language="angular-ts" header="أضف الموقع السكني إلى الـ template الخاص بالـ component في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/home/home.ts" visibleLines="[7,17]"/>

</docs-step>

<docs-step title="أضف الأنماط الخاصة بالـ component {#add-the-styles-for-the-component}">
في هذه الخطوة، ستنسخ الأنماط المكتوبة مسبقًا للـ component `HousingLocation` إلى تطبيقك كي يُعرض التطبيق بشكل صحيح.

1. افتح `src/app/housing-location/housing-location.css`، والصق الأنماط أدناه في الملف:

   NOTE: في المتصفح، يمكن وضع هذه الأنماط في `src/app/housing-location/housing-location.ts` ضمن المصفوفة `styles`.

   <docs-code header="أضف أنماط CSS للموقع السكني إلى الـ component في src/app/housing-location/housing-location.css" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/housing-location/housing-location.css"/>

1. احفظ شيفرتك، وعد إلى المتصفح وتأكد من أن التطبيق يُبنى دون أخطاء. يُفترض أن تجد الرسالة "housing-location works!" معروضة على الشاشة. صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.

   <img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص التصفية وزر البحث والرسالة 'housing-location works!" src="assets/images/tutorials/first-app/homes-app-lesson-03-step-2.png">

</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أنشأت component جديدًا لتطبيقك وأضفته إلى تخطيط التطبيق.
