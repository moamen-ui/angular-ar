# النشر

عندما تصبح مستعدًا لنشر تطبيق Angular على خادم (server) بعيد، تتوفر أمامك خيارات متعددة.

## النشر التلقائي باستخدام الـ CLI {#automatic-deployment-with-the-cli}

ينفّذ أمر Angular CLI `ng deploy` الـ [CLI builder](tools/cli/cli-builder) الخاص بـ `deploy` والمرتبط بمشروعك.
ويوفر عدد من الـ builders التابعة لجهات خارجية إمكانات النشر على منصات مختلفة.
يمكنك إضافة أي منها إلى مشروعك باستخدام `ng add`.

عندما تضيف package يتمتع بإمكانية النشر، فإنه يحدّث تلقائيًا إعدادات الـ workspace (ملف `angular.json`) بإضافة قسم `deploy` للمشروع المحدد.
ويمكنك بعدها استخدام الأمر `ng deploy` لنشر ذلك المشروع.

على سبيل المثال، ينشر الأمر التالي مشروعًا تلقائيًا على [Firebase](https://firebase.google.com/).

```shell

ng add @angular/fire
ng deploy

```

هذا الأمر تفاعلي.
وفي هذه الحالة، يجب أن يكون لديك حساب Firebase أو أن تنشئ حسابًا، وأن تسجّل الدخول به.
يطلب منك الأمر اختيار مشروع Firebase للنشر، قبل أن يبني تطبيقك ويرفع أصول الإنتاج إلى Firebase.

يسرد الجدول أدناه الأدوات التي توفر وظيفة النشر على منصات مختلفة.
وقد يتطلب الأمر `deploy` في كل package خيارات سطر أوامر مختلفة.
يمكنك قراءة المزيد باتباع الروابط المرتبطة بأسماء الـ packages أدناه:

| النشر على                                                         | أمر الإعداد                                                                                 |
| :---------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| [استضافة Firebase](https://firebase.google.com/docs/hosting)      | [`ng add @angular/fire`](https://www.npmjs.com/package/@angular/fire)                       |
| [Vercel](https://vercel.com/solutions/angular)                    | [`vercel init angular`](https://github.com/vercel/vercel/tree/main/examples/angular)        |
| [Netlify](https://www.netlify.com)                                | [`ng add @netlify-builder/deploy`](https://www.npmjs.com/package/@netlify-builder/deploy)   |
| [GitHub Pages](https://pages.github.com)                          | [`ng add angular-cli-ghpages`](https://www.npmjs.com/package/angular-cli-ghpages)           |
| [Amazon Cloud S3](https://aws.amazon.com/s3/?nc2=h_ql_prod_st_s3) | [`ng add @jefiozie/ngx-aws-deploy`](https://www.npmjs.com/package/@jefiozie/ngx-aws-deploy) |

إذا كنت تنشر على خادم (server) تديره بنفسك، أو لم يكن هناك builder لمنصتك السحابية المفضلة، فيمكنك إما [إنشاء builder](tools/cli/cli-builder) يتيح لك استخدام الأمر `ng deploy`، وإما قراءة هذا الدليل لتتعلم كيفية نشر تطبيقك يدويًا.

## النشر اليدوي على خادم بعيد {#manual-deployment-to-a-remote-server}

لنشر تطبيقك يدويًا، أنشئ بناءً للإنتاج وانشر الملفات الناتجة على بيئة الاستضافة لديك.
يستخدم `ng build` افتراضيًا إعداد `production`.
وإذا كنت قد خصّصت إعدادات البناء، فقد ترغب في التأكد من تطبيق [تحسينات الإنتاج](tools/cli/deployment#production-optimizations) قبل النشر.

يضع `ng build` الملفات المبنية في `dist/my-app/` افتراضيًا، لكن يمكن ضبط هذا المسار بالخيار `outputPath` في الـ builder `@angular/build:application`.
ويعتمد ما تنشره على طريقة عرض تطبيقك:

- **الاستضافة الثابتة (الـ client-side rendering أو `outputMode: "static"`):** انسخ المجلد `dist/my-app/browser/` إلى خادم (server) ويب أو شبكة توصيل محتوى (CDN)، واضبطها لتقديم ذلك المجلد.
- **الـ server-side rendering (`outputMode: "server"`):** انسخ المجلدين `dist/my-app/browser/` و`dist/my-app/server/` كليهما إلى الخادم، ثم نفّذ `node dist/my-app/server/server.mjs`.

لمزيد من التفاصيل، راجع [الـ server-side rendering والـ hybrid rendering](guide/ssr).

ومع أن هذا حل نشر بالحد الأدنى، توجد بعض المتطلبات التي يجب أن يستوفيها الخادم ليقدّم تطبيق Angular بصورة صحيحة.

## إعدادات الخادم {#server-configuration}

يغطي هذا القسم التغييرات التي قد تحتاج إلى ضبطها على الخادم (server) لتشغيل تطبيق Angular.

### يجب أن تعود التطبيقات التي تستخدم الـ routes إلى `index.html` {#routed-apps-must-fall-back-to-indexhtml}

تُعدّ تطبيقات Angular المعروضة بالـ client-side rendering مرشحة مثالية للتقديم عبر خادم (server) HTML ثابت (static)، لأن محتواها كله ثابت ويُولَّد وقت البناء (build time).

إذا كان التطبيق يستخدم الـ router في Angular، فيجب عليك ضبط الخادم ليُرجع صفحة المضيف للتطبيق (`index.html`) عندما يُطلب منه ملف غير موجود لديه.

ينبغي للتطبيق الذي يستخدم الـ routes أن يدعم "الروابط العميقة".
_الرابط العميق_ عنوان URL يحدد مسارًا إلى الـ component داخل التطبيق.
فمثلًا، `http://my-app.test/users/42` _رابط عميق_ إلى صفحة تفاصيل المستخدم التي تعرض المستخدم ذا `id` 42.

لا توجد مشكلة عندما يحمّل المستخدم صفحة الفهرس أولًا ثم ينتقل إلى ذلك العنوان من داخل عميل (client) قيد التشغيل.
فالـ router في Angular ينفّذ التنقل _من جهة العميل_ ولا يطلب صفحة HTML جديدة.

لكنّ النقر على رابط عميق في رسالة بريد إلكتروني، أو إدخاله في شريط عنوان المتصفح، أو حتى تحديث المتصفح أثناء وجودك بالفعل في صفحة الرابط العميق، كلها أمور يتولاها المتصفح نفسه، _خارج_ التطبيق قيد التشغيل.
إذ يرسل المتصفح طلبًا (request) مباشرًا إلى الخادم لجلب `/users/42`، متجاوزًا الـ router في Angular.

يُرجع الخادم الثابت عادةً `index.html` عندما يستقبل طلبًا للعنوان `http://my-app.test/`.
لكنّ معظم الخوادم ترفض افتراضيًا `http://my-app.test/users/42` وتعيد الخطأ `404 - Not Found` _ما لم_ تكن مضبوطة لإعادة `index.html` بدلًا من ذلك.
اضبط الـ route الاحتياطي أو صفحة 404 في خادمك لتشير إلى `index.html`، حتى يُقدَّم Angular للروابط العميقة ويمكنه عرض الـ route الصحيح.
تسمي بعض الخوادم هذا السلوك الاحتياطي وضع "تطبيق الصفحة الواحدة" (SPA).

IMPORTANT: عندما تعمل prerender لتطبيقك باستخدام `outputMode: "static"`، اضبط خادمك لاستخدام `index.csr.html` بوصفه الصفحة الاحتياطية بدلًا من `index.html`. يكتب البناء صفحة المضيف في `index.csr.html`، أما `index.html` (إن وُلِّد) فيحتوي على المحتوى الذي ينتجه الـ prerendering للـ route الجذر (`/`).

بمجرد أن يحمّل المتصفح التطبيق، يقرأ الـ router في Angular عنوان URL ليحدد الصفحة الحالية ويعرض `/users/42` بصورة صحيحة.

أما صفحات 404 "الحقيقية" مثل `http://my-app.test/does-not-exist`، فلا يتطلب الخادم بشأنها أي إعداد إضافي.
إذ ستُعرض [صفحات 404 المنفَّذة في الـ router في Angular](guide/routing/common-router-tasks#displaying-a-404-page) بصورة صحيحة.

### طلب البيانات من خادم مختلف (CORS) {#requesting-data-from-a-different-server-cors}

قد يواجه مطورو الويب خطأ [_مشاركة الموارد عبر المصادر_](https://developer.mozilla.org/docs/Web/HTTP/CORS 'مشاركة الموارد عبر المصادر') عند إرسال طلب (request) شبكة إلى خادم (server) غير خادم المضيف الخاص بالتطبيق.
تمنع المتصفحات مثل هذه الطلبات ما لم يسمح بها الخادم صراحةً.

لا يمكن لـ Angular ولا لتطبيق العميل (client) فعل شيء حيال هذه الأخطاء.
بل يجب ضبط _الخادم_ ليقبل طلبات التطبيق.
اقرأ عن كيفية تفعيل CORS لخوادم معينة في [enable-cors.org](https://enable-cors.org/server.html 'تفعيل CORS على الخادم').

## تحسينات الإنتاج {#production-optimizations}

يستخدم `ng build` إعداد `production` ما لم يُضبط خلاف ذلك. ويفعّل هذا الإعداد ميزات تحسين البناء التالية.

| الميزات                                                                                  | التفاصيل                                                                                       |
| :--------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| [التصريف المسبق (Ahead-of-Time أو AOT)](tools/cli/aot-compiler)                | تصرّف الـ component templates في Angular مسبقًا.                                                |
| [وضع الإنتاج](tools/cli/deployment#development-only-features)                            | يحسّن التطبيق للحصول على أفضل أداء وقت التشغيل (runtime)                                                 |
| التحزيم                                                                                  | يضم ملفات التطبيق والمكتبات الكثيرة في أقل عدد ممكن من الملفات المنشورة.                       |
| التصغير                                                                                  | يزيل المسافات البيضاء الزائدة والتعليقات والـ tokens الاختيارية.                                   |
| تقصير الأسماء (Mangling)                                                                 | يعيد تسمية الدوال (function) والأصناف (class) والمتغيرات (variable) لتستخدم معرّفات أقصر وعشوائية.                            |
| حذف الشيفرة الميتة                                                                       | يزيل الـ modules غير المشار إليها والشيفرة غير المستخدمة.                                          |

راجع [`ng build`](cli/build) لمزيد من المعلومات حول خيارات البناء في الـ CLI وتأثيراتها.

### الميزات الخاصة بالتطوير فقط {#development-only-features}

عندما تشغّل تطبيقًا محليًا باستخدام `ng serve`، يستخدم Angular إعداد التطوير
في وقت التشغيل (runtime)، وهو يفعّل ما يلي:

- فحوصات سلامة إضافية مثل اكتشاف [`expression-changed-after-checked`](errors/NG0100).
- رسائل خطأ أكثر تفصيلًا.
- أدوات إضافية لتصحيح الأخطاء، مثل المتغير (variable) العام `ng` مع [دوال (function) تصحيح الأخطاء](api#angular_core_globals) ودعم [Angular DevTools](tools/devtools).

هذه الميزات مفيدة أثناء التطوير، لكنها تتطلب شيفرة إضافية في التطبيق، وهو أمر
غير مرغوب فيه في الإنتاج. وللتأكد من ألا تؤثر هذه الميزات سلبًا في حجم الـ bundle لدى المستخدمين النهائيين، يزيل Angular CLI
الشيفرة الخاصة بالتطوير من الـ bundle عند البناء للإنتاج.

عند بناء تطبيقك بالأمر `ng build` يُستخدم إعداد `production` افتراضيًا، وهو يزيل هذه الميزات من المُخرجات للحصول على أمثل حجم للـ bundle.

## `--deploy-url`

`--deploy-url` خيار في سطر الأوامر يُستخدم لتحديد المسار الأساسي لحلّ عناوين URL النسبية للأصول، مثل الصور والسكربتات وأوراق الأنماط، في وقت _التصريف_ (compile).

```shell

ng build --deploy-url /my/assets

```

يتداخل تأثير `--deploy-url` والغرض منه مع [`<base href>`](guide/routing/router-reference#base-href). ويمكن استخدام كليهما للسكربتات الأولية وأوراق الأنماط والسكربتات المحمّلة بأسلوب lazy وموارد css.

على خلاف `<base href>` الذي يمكن تعريفه في مكان واحد وقت التشغيل (runtime)، يجب تضمين `--deploy-url` بشكل ثابت في التطبيق وقت البناء (build time).
فضّل استخدام `<base href>` متى أمكن.
