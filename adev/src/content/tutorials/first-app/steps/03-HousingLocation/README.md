# إنشاء المكوّن HousingLocation في التطبيق

يوضّح هذا الدرس كيفية إضافة المكوّن (component) `HousingLocation` إلى تطبيق Angular الخاص بك.

<docs-video src="https://www.youtube.com/embed/R0nRX8jD2D0?si=U4ONEbPvtptdUHTt&amp;start=440"/>

## ما الذي ستتعلمه {#what-youll-learn}

سيحتوي تطبيقك على مكوّن جديد، `HousingLocation`، وسيعرض رسالة تؤكد أن المكوّن أُضيف إلى تطبيقك.

<docs-workflow>

<docs-step title="أنشئ `HousingLocation` {#create-the-housinglocation}">
في هذه الخطوة، ستنشئ مكوّنًا جديدًا لتطبيقك.

في لوحة **Terminal** في بيئة التطوير المتكاملة (IDE):

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.

1. شغّل هذا الأمر لإنشاء `HousingLocation` جديد

   ```shell
   ng generate component housingLocation
   ```

1. شغّل هذا الأمر لبناء تطبيقك وتقديمه.

   ```shell
   ng serve
   ```

   NOTE: هذه الخطوة تخص بيئتك المحلية فقط!

1. افتح متصفحًا وانتقل إلى `http://localhost:4200` للوصول إلى التطبيق.
1. تأكد من أن التطبيق يُبنى دون أخطاء.

   HELPFUL: يُفترض أن يُعرض كما كان في الدرس السابق، لأنك رغم إضافتك مكوّنًا جديدًا لم تضمّنه بعد في أي من قوالب (templates) التطبيق.

1. اترك `ng serve` قيد التشغيل أثناء إكمال الخطوات التالية.
   </docs-step>

<docs-step title="أضف المكوّن الجديد إلى تخطيط تطبيقك {#add-the-new-component-to-your-apps-layout}">
في هذه الخطوة، ستضيف المكوّن الجديد `HousingLocation` إلى `Home` في تطبيقك، ليظهر في تخطيط تطبيقك.

في لوحة **Edit** في بيئة التطوير المتكاملة:

1.  افتح `home.ts` في المحرر.
1.  في `home.ts`، استورد `HousingLocation` بإضافة هذا السطر إلى الاستيرادات على مستوى الملف.

      <docs-code header="استيراد HousingLocation في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/home/home.ts" visibleLines="[2]"/>

1.  بعد ذلك حدّث الخاصية `imports` في البيانات الوصفية (metadata) للمزخرِف (decorator) `@Component` بإضافة `HousingLocation` إلى المصفوفة.

      <docs-code  header="أضف HousingLocation إلى مصفوفة imports في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/home/home.ts" visibleLines="[6]"/>

1.  أصبح المكوّن الآن جاهزًا للاستخدام في قالب `Home`. حدّث الخاصية `template` في البيانات الوصفية للمزخرِف `@Component` لتتضمن إشارةً إلى الوسم `<app-housing-location>`.

      <docs-code language="angular-ts" header="أضف الموقع السكني إلى قالب المكوّن في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/home/home.ts" visibleLines="[7,17]"/>

</docs-step>

<docs-step title="أضف الأنماط الخاصة بالمكوّن {#add-the-styles-for-the-component}">
في هذه الخطوة، ستنسخ الأنماط المكتوبة مسبقًا للمكوّن `HousingLocation` إلى تطبيقك كي يُعرض التطبيق بشكل صحيح.

1. افتح `src/app/housing-location/housing-location.css`، والصق الأنماط أدناه في الملف:

   NOTE: في المتصفح، يمكن وضع هذه الأنماط في `src/app/housing-location/housing-location.ts` ضمن المصفوفة `styles`.

   <docs-code header="أضف أنماط CSS للموقع السكني إلى المكوّن في src/app/housing-location/housing-location.css" path="adev/src/content/tutorials/first-app/steps/04-interfaces/src/app/housing-location/housing-location.css"/>

1. احفظ شيفرتك، وعد إلى المتصفح وتأكد من أن التطبيق يُبنى دون أخطاء. يُفترض أن تجد الرسالة "housing-location works!" معروضة على الشاشة. صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.

   <img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص التصفية وزر البحث والرسالة 'housing-location works!" src="assets/images/tutorials/first-app/homes-app-lesson-03-step-2.png">

</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أنشأت مكوّنًا جديدًا لتطبيقك وأضفته إلى تخطيط التطبيق.
