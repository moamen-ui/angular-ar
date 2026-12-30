# مرحبًا بالعالم

يمثّل هذا الدرس الأول نقطة البداية التي يضيف منها كل درس في هذا البرنامج التعليمي ميزات جديدة لبناء تطبيق Angular كامل. في هذا الدرس، سنحدّث التطبيق ليعرض النص الشهير "Hello World".

<docs-video src="https://www.youtube.com/embed/UnOwDuliqZA?si=uML-cDRbrxmYdD_9"/>

## ما الذي ستتعلمه {#what-youll-learn}

إذا عمل تطبيقك بنجاح في المتصفح وعرض المحتوى المنفَّذ دون أخطاء، فهذا يؤكد أن بيئة التطوير والـ IDE لديك معدّان إعدادًا صحيحًا للبدء في بناء تطبيق Angular.

NOTE: إذا كنت تعمل بالمحرر المضمّن، فانتقل إلى [الخطوة الرابعة](#create-hello-world).
عند العمل في ساحة التجربة داخل المتصفح، لا تحتاج إلى تشغيل `ng serve` لتشغيل التطبيق. أما الأوامر الأخرى مثل `ng generate` فيمكن تنفيذها في نافذة وحدة التحكم (console) على يمينك.

<docs-workflow>

<docs-step title="نزّل التطبيق الافتراضي {#download-the-default-app}">
ابدأ بالنقر على أيقونة "Download" في اللوحة العلوية اليمنى من محرر الشيفرة. سينزّل هذا ملف `.zip` يحتوي على الشيفرة المصدرية لهذا البرنامج التعليمي. افتحه في الطرفية والـ IDE المحليين لديك، ثم انتقل إلى اختبار التطبيق الافتراضي.

في أي خطوة من البرنامج التعليمي، يمكنك النقر على هذه الأيقونة لتنزيل الشيفرة المصدرية للخطوة والبدء منها.
</docs-step>

<docs-step title="اختبر التطبيق الافتراضي {#test-the-default-app}">
في هذه الخطوة، بعد أن تنزّل التطبيق الافتراضي الأولي، ستبني تطبيق Angular الافتراضي.
يؤكد هذا أن بيئة التطوير لديك تحتوي على ما تحتاجه لمتابعة البرنامج التعليمي.

في لوحة **Terminal** في الـ IDE:

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.
1. شغّل هذا الأمر لتثبيت الـ dependencies اللازمة لتشغيل التطبيق.

   ```shell
   npm install
   ```

1. شغّل هذا الأمر لبناء التطبيق الافتراضي وتشغيله.

   ```shell
   ng serve
   ```

   يجب أن يُبنى التطبيق دون أخطاء.

1. في متصفح ويب على حاسوب التطوير، افتح `http://localhost:4200`.
1. تأكد من ظهور الموقع الافتراضي في المتصفح.
1. يمكنك ترك `ng serve` قيد التشغيل أثناء إكمال الخطوات التالية.
   </docs-step>

<docs-step title="راجع ملفات المشروع {#review-the-files-in-the-project}">
في هذه الخطوة، ستتعرف على الملفات التي يتكوّن منها تطبيق Angular الافتراضي.

في لوحة **Explorer** في الـ IDE:

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.
1. افتح المجلد `src` لترى هذه الملفات.
   1. في مستكشف الملفات، ابحث عن ملفات تطبيق Angular (`/src`).
      1. `index.html` هو الـ HTML template الأعلى مستوى في التطبيق.
      1. `styles.css` هو ورقة الأنماط الأعلى مستوى في التطبيق.
      1. `main.ts` هو المكان الذي يبدأ منه تشغيل التطبيق.
      1. `favicon.ico` هو أيقونة التطبيق، كما تجدها في أي موقع ويب.
   1. في مستكشف الملفات، ابحث عن ملفات الـ components الخاصة بتطبيق Angular (`/app`).
      1. `app.ts` هو الملف المصدري الذي يصف الـ component `app-root`.
         هذا هو الـ Angular component الأعلى مستوى في التطبيق. والـ component هو اللبنة الأساسية لتطبيق Angular.
         يتضمن وصف الـ component شيفرته والـ HTML template الخاص به وأنماطه، ويمكن وصف ذلك كله في هذا الملف أو في ملفات منفصلة.

         في هذا التطبيق، توجد الأنماط في ملف منفصل، بينما توجد شيفرة الـ component والـ HTML template في هذا الملف.

      1. `app.css` هو ورقة الأنماط لهذا الـ component.
      1. تُضاف الـ components الجديدة إلى هذا المجلد.

   1. في مستكشف الملفات، ابحث عن مجلد الصور (`/public`) الذي يحتوي على الصور التي يستخدمها التطبيق.
   1. في مستكشف الملفات، ابحث عن الملفات والمجلدات التي يحتاجها تطبيق Angular ليُبنى ويعمل. وهي ليست ملفات تتعامل معها عادةً.
      1. `.angular` يحتوي على الملفات المطلوبة لبناء تطبيق Angular.
      1. `.node_modules` يحتوي على node.js packages يستخدمها التطبيق.
      1. `angular.json` يصف تطبيق Angular لأدوات بناء التطبيق.
      1. `package.json` يستخدمه `npm`، وهو مدير الـ packages في node، لتشغيل التطبيق النهائي.
      1. `tsconfig.*` هي الملفات التي تصف إعدادات التطبيق لمصرِّف (compiler) TypeScript.

بعد أن تراجع الملفات التي يتكوّن منها مشروع تطبيق Angular، تابع إلى الخطوة التالية.
</docs-step>

<docs-step title="أنشئ `Hello World` {#create-hello-world}">
في هذه الخطوة، ستحدّث ملفات مشروع Angular لتغيير المحتوى المعروض.

في الـ IDE:

1. افتح `first-app/src/index.html`.
   NOTE: هذه الخطوة والتي تليها تخصان بيئتك المحلية فقط!

1. في `index.html`، استبدل العنصر `<title>` بهذه الشيفرة لتحديث عنوان التطبيق.

   <docs-code header="استبدل في src/index.html" path="adev/src/content/tutorials/first-app/steps/02-Home/src/index.html" visibleLines="[5]"/>

   ثم احفظ التغييرات التي أجريتها للتو على `index.html`.

1. بعد ذلك، افتح `first-app/src/app/app.ts`.
1. في `app.ts`، ضمن تعريف `@Component`، استبدل السطر `template` بهذه الشيفرة لتغيير النص في الـ component الخاص بالتطبيق.

   <docs-code language="angular-ts" header="استبدل في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/02-Home/src/app/app.ts" visibleLines="[6]"/>

1. في `app.ts`، ضمن تعريف الصنف `App`، استبدل السطر `title` بهذه الشيفرة لتغيير عنوان الـ component.

   <docs-code header="استبدل في src/app/app.ts" path="adev/src/content/tutorials/first-app/steps/02-Home/src/app/app.ts" visibleLines="[10]"/>

   ثم احفظ التغييرات التي أجريتها على `app.ts`.

1. إذا كنت قد أوقفت الأمر `ng serve` من الخطوة 1، فشغّل `ng serve` مرة أخرى في نافذة **Terminal** في الـ IDE.
1. افتح متصفحك وانتقل إلى `localhost:4200`، وتأكد من أن التطبيق يُبنى دون أخطاء ويعرض _Homes_ في العنوان و_Hello world_ في متن تطبيقك:
   <img alt="إطار متصفح لصفحة تعرض النص 'Hello World'" src="assets/images/tutorials/first-app/homes-app-lesson-01-browser.png">
   </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، حدّثت تطبيق Angular الافتراضي ليعرض _Hello world_.
وخلال ذلك، تعرّفت على الأمر `ng serve` لتشغيل تطبيقك محليًا بغرض اختباره.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="guide/components" title="الـ components في Angular"/>
  <docs-pill href="tools/cli" title="إنشاء التطبيقات باستخدام Angular CLI"/>
</docs-pill-row>
