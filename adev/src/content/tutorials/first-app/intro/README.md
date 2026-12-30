# ابنِ أول تطبيق Angular لك

يتكوّن هذا البرنامج التعليمي من دروس تعرّفك على مفاهيم Angular التي تحتاج إلى معرفتها كي تبدأ البرمجة باستخدام Angular.

يمكنك إنجاز أي عدد من الدروس، قليلًا كان أو كثيرًا، وبأي ترتيب تشاء.

HELPFUL: هل تفضّل الفيديو؟ لدينا أيضًا [دورة كاملة على YouTube](https://youtube.com/playlist?list=PL1w1q3fL4pmj9k1FrJ3Pe91EPub2_h4jF&si=1q9889ulHp8VZ0e7) لهذا البرنامج التعليمي!

<docs-video src="https://www.youtube.com/embed/xAT0lHYhHMY?si=cKUW_MGn3MesFT7o"/>

## قبل أن تبدأ {#before-you-start}

للحصول على أفضل تجربة مع هذا البرنامج التعليمي، راجع هذه المتطلبات للتأكد من أن لديك ما تحتاجه لتنجح.

### خبرتك {#your-experience}

تفترض دروس هذا البرنامج التعليمي أن لديك خبرة في ما يلي:

1. إنشاء صفحات ويب بلغة HTML بتحرير HTML مباشرة.
1. برمجة محتوى مواقع الويب بلغة JavaScript.
1. قراءة محتوى أوراق الأنماط المتتالية (CSS) وفهم كيفية استخدام الـ selectors.
1. استخدام تعليمات سطر الأوامر لتنفيذ المهام على حاسوبك.

### تجهيزاتك {#your-equipment}

يمكن إكمال هذه الدروس باستخدام تثبيت محلي لأدوات Angular أو في محررنا المضمّن. ويمكن إنجاز تطوير Angular محليًا على أنظمة Windows أو macOS أو الأنظمة المبنية على Linux.

NOTE: ابحث عن تنبيهات مثل هذا التنبيه، فهي تشير إلى خطوات قد تخص محررك المحلي فقط.

## نظرة مفاهيمية على أول تطبيق Angular لك {#conceptual-preview-of-your-first-angular-app}

تنشئ دروس هذا البرنامج التعليمي تطبيق Angular يعرض قائمة بالمنازل المتاحة للإيجار ويعرض تفاصيل كل منزل على حدة.
يستخدم هذا التطبيق ميزات شائعة في كثير من تطبيقات Angular.

<img alt="صفحة الهبوط لتطبيق المنازل كما تظهر عند التشغيل" src="assets/images/tutorials/first-app/homes-app-landing-page.png">

## بيئة التطوير المحلية {#local-development-environment}

NOTE: هذه الخطوة تخص بيئتك المحلية فقط!

نفّذ هذه الخطوات في أداة سطر أوامر على الحاسوب الذي تريد استخدامه لهذا البرنامج التعليمي.

<docs-workflow>

<docs-step title="حدّد إصدار `node.js` الذي يتطلبه Angular {#identify-the-version-of-nodejs-that-angular-requires}">
يتطلب Angular إصدارًا من Node ذا دعم طويل الأمد (LTS) نشطًا أو في مرحلة الصيانة. لنتحقق من إصدار `node.js` لديك. للحصول على معلومات عن متطلبات الإصدارات المحددة، انظر خاصية (property) engines في [ملف package.json](https://unpkg.com/browse/@angular/core@15.1.5/package.json).

من نافذة **الطرفية**:

1. شغّل الأمر التالي: `node --version`
1. تأكد من أن رقم الإصدار المعروض يستوفي المتطلبات.
   </docs-step>

<docs-step title="ثبّت الإصدار الصحيح من `node.js` لـ Angular {#install-the-correct-version-of-nodejs-for-angular}">
إذا لم يكن لديك إصدار مثبّت من `node.js`، فاتبع [إرشادات التثبيت على nodejs.org](https://nodejs.org/en/download/)
</docs-step>

<docs-step title="ثبّت أحدث إصدار من Angular {#install-the-latest-version-of-angular}">
بعد تثبيت `node.js` و`npm`، تكون الخطوة التالية هي تثبيت [Angular CLI](tools/cli) الذي يوفّر الأدوات اللازمة لتطوير Angular بفعالية.

من نافذة **الطرفية** شغّل الأمر التالي: `npm install -g @angular/cli`.
</docs-step>

<docs-step title="ثبّت بيئة تطوير متكاملة (IDE) {#install-integrated-development-environment-ide}">
لك الحرية في استخدام أي أداة تفضّلها لبناء التطبيقات باستخدام Angular. نوصي بما يلي:

1. [Visual Studio Code](https://code.visualstudio.com/)
   - كخطوة اختيارية لكن موصى بها، يمكنك تحسين تجربتك في التطوير أكثر بتثبيت [Angular Language Service](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template)
1. [WebStorm](https://www.jetbrains.com/webstorm/)
   </docs-step>

<docs-step title="اختياري: إعداد بيئة التطوير المدعومة بالذكاء الاصطناعي {#optional-set-up-your-ai-powered-ide}">

إذا كنت تتابع هذا البرنامج التعليمي في بيئة التطوير المدعومة بالذكاء الاصطناعي المفضلة لديك، [فاطّلع على قواعد المطالبات (prompts) وأفضل الممارسات الخاصة بـ Angular](/ai/develop-with-ai).

</docs-step>

</docs-workflow>

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="/overview" title="ما هو Angular"/>
  <docs-pill href="/tools/cli/setup-local" title="إعداد البيئة المحلية والـ workspace"/>
  <docs-pill href="/cli" title="مرجع Angular CLI"/>
</docs-pill-row>
