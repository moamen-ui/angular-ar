# الـ dependencies الخاصة بـ npm في الـ workspace

إطار عمل (framework) Angular وAngular CLI والـ components التي تستخدمها تطبيقات Angular محزَّمة على شكل [npm packages](https://docs.npmjs.com/getting-started/what-is-npm 'What is npm?') وتُوزَّع عبر [سجل npm](https://docs.npmjs.com).

يمكنك تنزيل هذه الـ npm packages وتثبيتها باستخدام [عميل (client) npm CLI](https://docs.npmjs.com/cli/install).
يستخدم Angular CLI عميل npm افتراضيًا.

HELPFUL: راجع [إعداد البيئة المحلية](tools/cli/setup-local 'Setting up for Local Development') للحصول على معلومات حول الإصدارات المطلوبة وتثبيت `Node.js` و`npm`.

إذا كانت لديك مشاريع تعمل بالفعل على جهازك وتستخدم إصدارات أخرى من Node.js وnpm، ففكّر في استخدام [nvm](https://github.com/creationix/nvm) لإدارة الإصدارات المتعددة من Node.js وnpm.

## `package.json`

يثبّت `npm` الـ packages المحددة في ملف [`package.json`](https://docs.npmjs.com/files/package.json).

ينشئ أمر CLI المسمى `ng new` ملف `package.json` عند إنشاء الـ workspace الجديد.
تستخدم جميع المشاريع في الـ workspace ملف `package.json` هذا، بما في ذلك مشروع التطبيق الأولي الذي ينشئه الـ CLI عند إنشاء الـ workspace.
أما المكتبات المُنشأة باستخدام `ng generate library` فتتضمن ملف `package.json` خاصًا بها.

يتضمن ملف `package.json` هذا في البداية _مجموعة أولية من الـ packages_، بعضها يتطلبه Angular، وبعضها الآخر يدعم سيناريوهات التطبيقات الشائعة.
وتضيف الـ packages إلى `package.json` مع تطوّر تطبيقك.

## الـ dependencies الافتراضية {#default-dependencies}

تُدرج الـ packages التالية الخاصة بـ Angular بوصفها dependencies في ملف `package.json` الافتراضي لـ workspace جديد في Angular.
للاطلاع على القائمة الكاملة للـ packages الخاصة بـ Angular، راجع [مرجع الـ API](api).

| اسم الـ package                                                       | التفاصيل                                                                                                                                                                                       |
| :--------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@angular/common`](api#angular_common)                          | الـ services والـ pipes والـ directives التي يكثر الاحتياج إليها، والتي يوفرها فريق Angular.                                                                                                             |
| `@angular/compiler`                                              | مصرِّف (compiler) الـ templates في Angular. يفهم الـ templates في Angular ويمكنه تحويلها إلى شيفرة تجعل التطبيق يعمل.                                                                                                           |
| `@angular/compiler-cli`                                          | مصرِّف Angular الذي يستدعيه الأمران `ng build` و`ng serve` في Angular CLI. يعالج الـ templates في Angular باستخدام `@angular/compiler` داخل عملية ترجمة TypeScript قياسية.                                 |
| [`@angular/core`](api#angular_core)                              | الأجزاء الحيوية من إطار العمل (framework) في وقت التشغيل (runtime) التي يحتاجها كل تطبيق. تتضمن جميع الـ metadata decorators مثل `@Component`، والـ dependency injection، والـ lifecycle hooks الخاصة بالـ component.                           |
| [`@angular/forms`](api#angular_forms)                            | دعم كل من [الـ template-driven forms](guide/forms) و[الـ reactive forms](guide/forms/reactive-forms). راجع [مقدمة إلى النماذج](guide/forms).                                                    |
| [`@angular/platform-browser`](api#angular_platform-browser)      | كل ما يتعلق بالـ DOM والمتصفح، وخصوصًا الأجزاء التي تساعد على العرض داخل الـ DOM.                                                                                                                    |
| [`@angular/router`](api#angular_router)                          | ينتقل الـ router module بين صفحات تطبيقك عند تغيّر عنوان URL في المتصفح. لمزيد من المعلومات، راجع [الـ routing والتنقّل](guide/routing).                                                        |
| [`@angular/cli`](https://github.com/angular/angular-cli)         | يحتوي على الملف التنفيذي لـ Angular CLI لتشغيل أوامر `ng`.                                                                                                                                     |
| [`@angular/build`](https://www.npmjs.com/package/@angular/build) | يحتوي على الـ builders الافتراضية في الـ CLI لتحزيم تطبيقات Angular ومكتباتها واختبارها وتشغيل خادمها.                                                                                                   |
| [`rxjs`](https://www.npmjs.com/package/rxjs)                     | مكتبة للبرمجة التفاعلية باستخدام `Observables`.                                                                                                                                                |
| [`typescript`](https://www.npmjs.com/package/typescript)         | مصرِّف TypeScript وخادم اللغة وتعريفات الأنواع المدمجة.                                                                                                                                         |
