# إنشاء المكوّن Home

يوضّح هذا الدرس كيفية إنشاء [مكوّن](guide/components) (component) جديد لتطبيق Angular الخاص بك.

<docs-video src="https://www.youtube.com/embed/R0nRX8jD2D0?si=OMVaw71EIa44yIOJ"/>

## ما الذي ستتعلمه {#what-youll-learn}

سيحتوي تطبيقك على مكوّن جديد: `Home`.

## نظرة مفاهيمية على مكوّنات Angular {#conceptual-preview-of-angular-components}

تُبنى تطبيقات Angular حول المكوّنات، وهي اللبنات الأساسية في Angular.
تحتوي المكوّنات على الشيفرة وتخطيط HTML ومعلومات أنماط CSS التي توفّر وظيفة عنصر في التطبيق ومظهره.
في Angular، يمكن أن تحتوي المكوّنات على مكوّنات أخرى. ويمكن تقسيم وظائف التطبيق ومظهره وتوزيعها على المكوّنات.

في Angular، للمكوّنات بيانات وصفية (metadata) تحدّد خصائصها.
عندما تنشئ `Home`، تستخدم هذه الخصائص:

- `selector`: لوصف كيفية رجوع Angular إلى المكوّن في القوالب (templates).
- `imports`: لوصف تبعيات (dependencies) المكوّن.
- `template`: لوصف ترميز HTML الخاص بالمكوّن وتخطيطه.
- `styleUrl`: لتحديد رابط ملف CSS الذي يستخدمه المكوّن.

<docs-pill-row>
  <docs-pill href="api/core/Component" title="تعرّف أكثر على المكوّنات"/>
</docs-pill-row>

<docs-workflow>

<docs-step title="أنشئ `Home` {#create-the-home}">
في هذه الخطوة، ستنشئ مكوّنًا جديدًا لتطبيقك.

في لوحة **Terminal** في بيئة التطوير المتكاملة:

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.
1. شغّل هذا الأمر لإنشاء `Home` جديد

   ```shell
   ng generate component home
   ```

1. شغّل هذا الأمر لبناء تطبيقك وتشغيله.

   NOTE: هذه الخطوة تخص بيئتك المحلية فقط!

   ```shell
   ng serve
   ```

1. افتح متصفحًا وانتقل إلى `http://localhost:4200` للوصول إلى التطبيق.

1. تأكد من أن التطبيق يُبنى دون أخطاء.

   HELPFUL: يُفترض أن يُعرض كما كان في الدرس السابق، لأنك رغم إضافتك مكوّنًا جديدًا لم تضمّنه بعد في أي من قوالب التطبيق.

1. اترك `ng serve` قيد التشغيل أثناء إكمال الخطوات التالية.
   </docs-step>

<docs-step title="أضف المكوّن الجديد إلى تخطيط تطبيقك {#add-the-new-component-to-your-apps-layout}">
في هذه الخطوة، ستضيف المكوّن الجديد `Home` إلى المكوّن الجذري لتطبيقك، `App`، ليظهر في تخطيط تطبيقك.

في لوحة **Edit** في بيئة التطوير المتكاملة:

1.  افتح `app.ts` في المحرر.
1.  في `app.ts`، استورد `Home` بإضافة هذا السطر إلى الاستيرادات على مستوى الملف.

      <docs-code header="استيراد Home في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/03-HousingLocation/src/app/app.ts" visibleLines="[2]"/>

1.  في `app.ts`، ضمن `@Component`، حدّث خاصية المصفوفة `imports` وأضف `Home`.

      <docs-code header="استبدل في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/03-HousingLocation/src/app/app.ts" visibleLines="[6]"/>

1.  في `app.ts`، ضمن `@Component`، حدّث الخاصية `template` لتتضمن شيفرة HTML التالية.

      <docs-code language="angular-ts" header="استبدل في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/03-HousingLocation/src/app/app.ts" visibleLines="[7,16]"/>

1.  احفظ تغييراتك في `app.ts`.
1.  إذا كان `ng serve` قيد التشغيل، فيُفترض أن يُحدَّث التطبيق.
    أما إذا لم يكن `ng serve` قيد التشغيل، فشغّله مرة أخرى.
    يُفترض أن يتغيّر النص _Hello world_ في تطبيقك إلى _home works!_ القادم من `Home`.
1.  تحقق من التطبيق قيد التشغيل في المتصفح وتأكد من تحديثه.

  <img alt="إطار متصفح لصفحة تعرض النص 'home works!'" src="assets/images/tutorials/first-app/homes-app-lesson-02-step-2.png">

</docs-step>

<docs-step title="أضف ميزات إلى `Home` {#add-features-to-home}">

في هذه الخطوة ستضيف ميزات إلى `Home`.

في الخطوة السابقة، أضفت `Home` الافتراضي إلى قالب تطبيقك فظهر ترميز HTML الافتراضي الخاص به في التطبيق.
في هذه الخطوة، ستضيف حقل تصفية للبحث وزرًا سيُستخدمان في درس لاحق.
وهذا كل ما يحتويه `Home` في الوقت الحالي.
لاحظ أن هذه الخطوة تضيف عناصر البحث إلى التخطيط فقط، دون أي وظيفة بعد.

إذا بدأت من مشروع Angular جديد بدلًا من تنزيل المشروع الأولي
(ng new): فأضف هذه التعريفات العامة إلى `src/styles.css` كي يظهر زر البحث وحدود حقل الإدخال:

```css
:root {
  --primary-color: #605dc8;
  --secondary-color: #8b89e6;
  --accent-color: #e8e7fa;
  --shadow-color: #e8e8e8;
}

button.primary {
  padding: 10px;
  border: solid 1px var(--primary-color);
  background: var(--primary-color);
  color: white;
  border-radius: 8px;
}
```

في لوحة **Edit** في بيئة التطوير المتكاملة:

1.  في المجلد `first-app`، افتح `home.ts` في المحرر.
1.  في `home.ts`، ضمن `@Component`، حدّث الخاصية `template` بهذه الشيفرة.

      <docs-code language="angular-ts" header="استبدل في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/03-HousingLocation/src/app/home/home.ts" visibleLines="[5,12]"/>

1.  بعد ذلك، افتح `home.css` في المحرر وحدّث المحتوى بهذه الأنماط.

    NOTE: في المتصفح، يمكن وضع هذه الأنماط في `src/app/home/home.ts` ضمن المصفوفة `styles`.

       <docs-code header="استبدل في src/app/home/home.css" path="adev/src/content/tutorials/first-app/steps/03-HousingLocation/src/app/home/home.css"/>

1.  تأكد من أن التطبيق يُبنى دون أخطاء. يُفترض أن تجد مربع استعلام التصفية والزر في تطبيقك وأن يظهرا منسّقين. صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.

   <img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص التصفية وزر البحث" src="assets/images/tutorials/first-app/homes-app-lesson-02-step-3.png">
</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أنشأت مكوّنًا جديدًا لتطبيقك وزوّدته بعنصر إدخال للتصفية وزر.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="cli/generate/component" title="`ng generate component`"/>
  <docs-pill href="api/core/Component" title="مرجع `Component`"/>
  <docs-pill href="guide/components" title="نظرة عامة على مكوّنات Angular"/>
</docs-pill-row>
