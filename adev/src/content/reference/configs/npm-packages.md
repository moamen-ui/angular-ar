# تبعيات npm في مساحة العمل

إطار عمل Angular وAngular CLI والمكوّنات (components) التي تستخدمها تطبيقات Angular محزَّمة على شكل [حزم npm](https://docs.npmjs.com/getting-started/what-is-npm 'What is npm?') وتُوزَّع عبر [سجل npm](https://docs.npmjs.com).

يمكنك تنزيل حزم npm هذه وتثبيتها باستخدام [عميل npm CLI](https://docs.npmjs.com/cli/install).
يستخدم Angular CLI عميل npm افتراضيًا.

HELPFUL: راجع [إعداد البيئة المحلية](tools/cli/setup-local 'Setting up for Local Development') للحصول على معلومات حول الإصدارات المطلوبة وتثبيت `Node.js` و`npm`.

إذا كانت لديك مشاريع تعمل بالفعل على جهازك وتستخدم إصدارات أخرى من Node.js وnpm، ففكّر في استخدام [nvm](https://github.com/creationix/nvm) لإدارة الإصدارات المتعددة من Node.js وnpm.

## `package.json`

يثبّت `npm` الحزم المحددة في ملف [`package.json`](https://docs.npmjs.com/files/package.json).

ينشئ أمر CLI المسمى `ng new` ملف `package.json` عند إنشاء مساحة العمل (workspace) الجديدة.
تستخدم جميع المشاريع في مساحة العمل ملف `package.json` هذا، بما في ذلك مشروع التطبيق الأولي الذي ينشئه CLI عند إنشاء مساحة العمل.
أما المكتبات المُنشأة باستخدام `ng generate library` فتتضمن ملف `package.json` خاصًا بها.

يتضمن ملف `package.json` هذا في البداية _مجموعة أولية من الحزم_، بعضها يتطلبه Angular، وبعضها الآخر يدعم سيناريوهات التطبيقات الشائعة.
وتضيف الحزم إلى `package.json` مع تطوّر تطبيقك.

## التبعيات الافتراضية {#default-dependencies}

تُدرج حزم Angular التالية بوصفها تبعيات (dependencies) في ملف `package.json` الافتراضي لمساحة عمل Angular الجديدة.
للاطلاع على القائمة الكاملة لحزم Angular، راجع [مرجع API](api).

| اسم الحزمة                                                       | التفاصيل                                                                                                                                                                                       |
| :--------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@angular/common`](api#angular_common)                          | الخدمات (services) والأنابيب (pipes) والموجّهات (directives) التي يكثر الاحتياج إليها، والتي يوفرها فريق Angular.                                                                                                             |
| `@angular/compiler`                                              | مصرِّف قوالب Angular. يفهم قوالب Angular ويمكنه تحويلها إلى شيفرة تجعل التطبيق يعمل.                                                                                                           |
| `@angular/compiler-cli`                                          | مصرِّف Angular الذي يستدعيه الأمران `ng build` و`ng serve` في Angular CLI. يعالج قوالب Angular باستخدام `@angular/compiler` داخل عملية ترجمة TypeScript قياسية.                                 |
| [`@angular/core`](api#angular_core)                              | الأجزاء الحيوية من إطار العمل في وقت التشغيل التي يحتاجها كل تطبيق. تتضمن جميع مزخرِفات (decorators) البيانات الوصفية مثل `@Component`، وحقن التبعيات (dependency injection)، وخطّافات دورة حياة (lifecycle hooks) المكوّن.                           |
| [`@angular/forms`](api#angular_forms)                            | دعم كل من النماذج [المعتمدة على القالب](guide/forms) و[النماذج التفاعلية](guide/forms/reactive-forms). راجع [مقدمة إلى النماذج](guide/forms).                                                    |
| [`@angular/platform-browser`](api#angular_platform-browser)      | كل ما يتعلق بـ DOM والمتصفح، وخصوصًا الأجزاء التي تساعد على العرض داخل DOM.                                                                                                                    |
| [`@angular/router`](api#angular_router)                          | تنتقل وحدة الموجِّه (Router) بين صفحات تطبيقك عند تغيّر عنوان URL في المتصفح. لمزيد من المعلومات، راجع [التوجيه والتنقّل](guide/routing).                                                        |
| [`@angular/cli`](https://github.com/angular/angular-cli)         | يحتوي على الملف التنفيذي لـ Angular CLI لتشغيل أوامر `ng`.                                                                                                                                     |
| [`@angular/build`](https://www.npmjs.com/package/@angular/build) | يحتوي على أدوات بناء CLI الافتراضية لتحزيم تطبيقات Angular ومكتباتها واختبارها وتشغيل خادمها.                                                                                                   |
| [`rxjs`](https://www.npmjs.com/package/rxjs)                     | مكتبة للبرمجة التفاعلية باستخدام `Observables`.                                                                                                                                                |
| [`typescript`](https://www.npmjs.com/package/typescript)         | مصرِّف TypeScript وخادم اللغة وتعريفات الأنواع المدمجة.                                                                                                                                         |
