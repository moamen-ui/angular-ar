# نظام بناء تطبيقات Angular

في الإصدار v17 وما بعده، يوفّر نظام البناء الجديد طريقة محسّنة لبناء تطبيقات Angular. يتضمن نظام البناء الجديد هذا:

- صيغة إخراج حديثة تستخدم ESM، مع تعبيرات (expression) الاستيراد الديناميكي لدعم تحميل الـ modules بأسلوب lazy.
- أداء أسرع في وقت البناء (build time)، سواء في عمليات البناء الأولية أو عمليات إعادة البناء التزايدية.
- أدوات أحدث من منظومة JavaScript مثل [esbuild](https://esbuild.github.io/) و[Vite](https://vitejs.dev/).
- إمكانيات مدمجة لـ SSR والـ prerendering.
- الاستبدال السريع التلقائي لأوراق الأنماط العامة وأوراق أنماط الـ components.

نظام البناء الجديد هذا مستقر ومدعوم بالكامل للاستخدام مع تطبيقات Angular.
يمكن للتطبيقات التي تستخدم الـ builder `browser` الانتقال إلى نظام البناء الجديد.
إذا كنت تستخدم builder مخصصًا، فارجع إلى توثيق ذلك الـ builder لمعرفة خيارات الـ migration الممكنة.

IMPORTANT: نظام البناء الحالي المعتمد على webpack والـ builder `browser` مهملان (deprecated).
يمكن للتطبيقات أن تستمر مؤقتًا في استخدام الـ builder `browser`، ويمكن للمشاريع أن تختار عدم الانتقال أثناء التحديث، لكن فريق Angular يوصي بالانتقال إلى نظام البناء الجديد.

## للتطبيقات الجديدة {#for-new-applications}

ستستخدم التطبيقات الجديدة نظام البناء الجديد هذا افتراضيًا عبر الـ builder `application`.

## للتطبيقات الحالية {#for-existing-applications}

تتوفر إجراءات آلية ويدوية، بحسب متطلبات المشروع.
منذ الإصدار v18، تسألك عملية التحديث إلى إصدار رئيسي جديد إن كنت تريد الانتقال بالتطبيقات الحالية إلى استخدام نظام البناء الجديد عبر الـ migration الآلي.
قبل الانتقال، يُستحسن مراجعة قسم [المشكلات المعروفة](#known-issues)، فقد يحتوي على معلومات تخص مشروعك.

HELPFUL: إذا كنت تستخدم SSR، فتذكّر إزالة أي افتراضات خاصة بـ CommonJS من شيفرة خادم (server) التطبيق، مثل `require` و`__filename` و`__dirname` أو غيرها من البنى التابعة [لنطاق الـ module في CommonJS](https://nodejs.org/api/modules.html#the-module-scope). يجب أن تكون شيفرة التطبيق كلها متوافقة مع ESM. ولا ينطبق ذلك على الـ dependencies الخاصة بالأطراف الثالثة.

### الـ migration الآلي (موصى به) {#automated-migration-recommended}

يضبط الـ migration الآلي إعدادات التطبيق داخل `angular.json`، إضافة إلى الشيفرة وأوراق الأنماط، لإزالة استخدام الميزات السابقة الخاصة بـ webpack.
ورغم أنه يمكن أتمتة كثير من التغييرات، وأن معظم التطبيقات لن تحتاج إلى أي تغييرات إضافية، فإن كل تطبيق فريد من نوعه وقد تلزم بعض التغييرات اليدوية.
بعد الـ migration، حاول بناء التطبيق، إذ قد تظهر أخطاء جديدة تتطلب تعديلات داخل الشيفرة.
ستحاول رسائل الأخطاء تقديم حلول للمشكلة حيثما أمكن، وتصف الأقسام اللاحقة من هذا الدليل بعض الحالات الأكثر شيوعًا التي قد تواجهها.
عند التحديث إلى إصدار رئيسي جديد عبر `ng update`، سيُطلب منك تنفيذ الـ migration.
هذا الـ migration اختياري تمامًا، ويمكن أيضًا تشغيله يدويًا في أي وقت بعد التحديث عبر الأمر التالي:

```shell

ng update @angular/cli --name use-application-builder

```

يقوم الـ migration بما يلي:

- يحوّل هدف `browser` أو `browser-esbuild` الحالي إلى `application`
- يزيل أي builders سابقة لـ SSR (لأن `application` يقوم بذلك الآن).
- يحدّث الإعدادات وفقًا لذلك.
- يدمج `tsconfig.server.json` مع `tsconfig.app.json`، ويضيف خيار TypeScript `"esModuleInterop": true` لضمان أن استيرادات `express` [متوافقة مع ESM](#esm-default-imports-vs-namespace-imports).
- يحدّث شيفرة خادم (server) التطبيق لاستخدام أسلوب الـ bootstrap الجديد وبنية مجلد الإخراج الجديدة.
- يزيل أي استخدام لأوراق الأنماط خاص بالـ builder المعتمد على webpack، مثل علامة المدّة (tilde) أو علامة الإقحام (caret) في `@import`/`url()`، ويحدّث الإعدادات لتوفير سلوك مكافئ
- يحوّل المشروع لاستخدام الـ Node.js package الجديد `@angular/build` ذي الـ dependencies الأقل، إذا لم يُعثر على أي استخدام آخر لـ `@angular-devkit/build-angular`.

### الـ migration اليدوي {#manual-migration}

بالإضافة إلى ذلك، يمكنك في المشاريع الحالية اختيار استخدام الـ builder الجديد يدويًا لكل تطبيق على حدة، وذلك بخيارين مختلفين.
يُعدّ كلا الخيارين مستقرًا ومدعومًا بالكامل من فريق Angular.
يعتمد اختيارك للخيار على مقدار التغييرات التي ستحتاج إلى إجرائها للانتقال، وعلى الميزات الجديدة التي تريد استخدامها في المشروع.

- يبني الـ builder `browser-esbuild` الـ bundle الخاص بجانب العميل (client) فقط لتطبيق، وهو مصمم ليكون متوافقًا مع الـ builder `browser` الحالي الذي يوفّر نظام البناء الموجود مسبقًا.
  يوفّر هذا الـ builder خيارات بناء مكافئة، وفي كثير من الحالات يعمل بديلًا مباشرًا لتطبيقات `browser` الحالية.
- يغطي الـ builder `application` تطبيقًا كاملًا، مثل الـ bundle الخاص بجانب العميل، ويمكنه كذلك اختياريًا بناء خادم (server) لـ server-side rendering، وإجراء الـ prerendering للصفحات الثابتة (static) في وقت البناء (build time).

الـ builder `application` هو المفضل عمومًا، لأنه يحسّن عمليات بناء SSR، ويسهّل على المشاريع المعتمدة على الـ client-side rendering اعتماد SSR مستقبلًا.
غير أنه يتطلب جهدًا أكبر قليلًا في الـ migration، خاصة لتطبيقات SSR الحالية إذا نُفّذ الـ migration يدويًا.
إذا كان من الصعب على مشروعك اعتماد الـ builder `application`، فيمكن أن يكون `browser-esbuild` حلًا أسهل يمنحك معظم فوائد أداء البناء مع عدد أقل من التغييرات الكاسرة (breaking change).

#### الـ migration اليدوي إلى الـ builder الخاص بالتوافق {#manual-migration-to-the-compatibility-builder}

يتوفر builder باسم `browser-esbuild` داخل الـ package `@angular-devkit/build-angular` الذي تعتمد عليه بالفعل التطبيقات التي تستخدم الـ builder `browser`.
يمكن للتطبيقات التي تستخدم الـ builder `browser` تجربة نظام البناء الجديد.
إذا كنت تستخدم builder مخصصًا، فارجع إلى توثيق ذلك الـ builder لمعرفة خيارات الـ migration الممكنة.

نُفّذ خيار التوافق لتقليل مقدار التغييرات اللازمة عند الانتقال بتطبيقاتك في البداية.
ويُقدَّم ذلك عبر builder بديل (`browser-esbuild`).
يمكنك تحديث هدف `build` لأي هدف تطبيق للانتقال إلى نظام البناء الجديد.

فيما يلي ما تجده عادةً في `angular.json` لأحد التطبيقات:

```json
...
"architect": {
  "build": {
    "builder": "@angular-devkit/build-angular:browser",
...
```

تغيير حقل `builder` هو التغيير الوحيد الذي ستحتاج إلى إجرائه.

```json
...
"architect": {
  "build": {
    "builder": "@angular-devkit/build-angular:browser-esbuild",
...
```

#### الـ migration اليدوي إلى الـ builder الجديد `application` {#manual-migration-to-the-new-application-builder}

يتوفر أيضًا builder باسم `application` داخل الـ package `@angular-devkit/build-angular`.
أما التطبيقات الجديدة المنشأة عبر `ng new` فتستخدم الـ builder نفسه من الـ package `@angular/build` (`@angular/build:application`).

فيما يلي ما تجده عادةً في `angular.json` لأحد التطبيقات:

```json
...
"architect": {
  "build": {
    "builder": "@angular-devkit/build-angular:browser",
...
```

تغيير حقل `builder` هو أول تغيير ستحتاج إلى إجرائه.

```json
...
"architect": {
  "build": {
    "builder": "@angular-devkit/build-angular:application",
...
```

بعد تغيير اسم الـ builder، ستحتاج إلى تحديث الخيارات داخل هدف `build`.
تناقش القائمة التالية جميع خيارات الـ builder `browser` التي ستحتاج إلى تعديل.

- يجب إعادة تسمية `main` إلى `browser`.
- يجب أن يكون `polyfills` مصفوفة (array)، لا ملفًا واحدًا.
- يجب إزالة `buildOptimizer`، لأن خيار `optimization` يغطيه.
- يجب إزالة `resourcesOutputPath`، فقيمته الآن دائمًا `media`.
- يجب إزالة `vendorChunk`، لأنه كان تحسينًا للأداء لم يعد ضروريًا.
- يجب إزالة `commonChunk`، لأنه كان تحسينًا للأداء لم يعد ضروريًا.
- يجب إعادة تسمية `ngswConfigPath` إلى `serviceWorker`.

إذا لم يكن التطبيق يستخدم SSR حاليًا، فينبغي أن تكون هذه هي الخطوة الأخيرة ليعمل `ng build`.
بعد تنفيذ `ng build` للمرة الأولى، قد تظهر تحذيرات أو أخطاء جديدة بسبب اختلافات السلوك أو استخدام التطبيق لميزات خاصة بـ webpack.
ستقدّم كثير من التحذيرات اقتراحات حول كيفية معالجة المشكلة.
إذا بدا أن أحد التحذيرات غير صحيح أو أن الحل غير واضح، فافتح مشكلة (issue) على [GitHub](https://github.com/angular/angular-cli/issues).
كما توفّر الأقسام اللاحقة من هذا الدليل معلومات إضافية عن عدة حالات محددة، وعن المشكلات المعروفة حاليًا.

للتطبيقات الجديدة على SSR، يقدّم [دليل Angular SSR](guide/ssr) معلومات إضافية حول عملية الإعداد لإضافة SSR إلى تطبيق.

أما التطبيقات التي تستخدم SSR بالفعل، فستلزمها تعديلات إضافية لتحديث خادم (server) التطبيق كي يدعم إمكانيات SSR المدمجة الجديدة.
يوفّر الـ builder `application` الآن الوظائف المدمجة لجميع الـ builders التالية الموجودة مسبقًا:

- `app-shell`
- `prerender`
- `server`
- `ssr-dev-server`

ستزيل عملية `ng update` تلقائيًا استخدامات الـ packages ذات النطاق `@nguniversal`، حيث كانت بعض هذه الـ builders موجودة سابقًا.
كما سيُضاف الـ package الجديد `@angular/ssr` ويُستخدم تلقائيًا، مع ضبط الإعدادات والشيفرة أثناء التحديث.
يدعم الـ package `@angular/ssr` الـ builder `browser` وكذلك الـ builder `application`.

## تنفيذ البناء {#executing-a-build}

بعد تحديث إعدادات التطبيق، يمكنك تنفيذ عمليات البناء باستخدام `ng build` كما كنت تفعل سابقًا.
وبحسب الـ builder الذي اخترت الانتقال إليه، قد تختلف بعض خيارات سطر الأوامر.
إذا كان أمر البناء مضمّنًا في أي سكربتات `npm` أو سكربتات أخرى، فتأكد من مراجعتها وتحديثها.
في التطبيقات التي انتقلت إلى الـ builder `application` وتستخدم SSR و/أو الـ prerendering، قد تتمكن أيضًا من إزالة أوامر `ng run` الإضافية من السكربتات، بعد أن أصبح دعم SSR مدمجًا في `ng build`.

```shell

ng build

```

## تشغيل خادم التطوير {#starting-the-development-server}

سيكتشف خادم (server) التطوير نظام البناء الجديد تلقائيًا ويستخدمه لبناء التطبيق.
لتشغيل خادم التطوير، لا يلزم أي تغيير في إعدادات الـ builder `dev-server` أو في سطر الأوامر.

```shell

ng serve

```

يمكنك الاستمرار في استخدام [خيارات سطر الأوامر](/cli/serve) التي استخدمتها سابقًا مع خادم التطوير.

HELPFUL: مع خادم التطوير، قد ترى وميضًا قصيرًا لمحتوى غير منسّق (Flash of Unstyled Content, FOUC) عند بدء التشغيل أثناء تهيئة الخادم.
يحاول خادم التطوير تأجيل معالجة أوراق الأنماط حتى أول استخدام لها لتحسين أوقات إعادة البناء.
ولن يحدث ذلك في عمليات البناء خارج خادم التطوير.

### الاستبدال السريع للـ modules {#hot-module-replacement}

الاستبدال السريع للـ modules (Hot Module Replacement, HMR) تقنية تستخدمها خوادم (server) التطوير لتجنّب إعادة تحميل الصفحة كاملةً عند تغيير جزء فقط من التطبيق.
وفي كثير من الحالات يمكن عرض التغييرات فورًا في المتصفح، مما يتيح دورة تعديل/تحديث محسّنة أثناء تطوير التطبيق.
ومع أن الاستبدال السريع للـ modules العام المعتمد على JavaScript غير مدعوم حاليًا، تتوفر عدة صيغ أكثر تحديدًا من HMR:

- **أوراق الأنماط العامة** (خيار البناء `styles`)
- **أوراق أنماط الـ components** (المضمّنة (inline) والمعتمدة على الملفات)
- **الـ templates الخاصة بالـ components** (المضمّنة والمعتمدة على الملفات)

تُفعّل إمكانيات HMR تلقائيًا، ولا تتطلب أي تغييرات في الشيفرة أو الإعدادات لاستخدامها.
يوفّر Angular دعم HMR لأنماط الـ components والـ templates الخاصة بها المعتمدة على الملفات (`templateUrl`/`styleUrl`/`styleUrls`) والمضمّنة (`template`/`styles`) على حدّ سواء.
وسيحاول نظام البناء ترجمة أقل قدر من شيفرة التطبيق ومعالجته عندما يكتشف تغييرًا في ورقة أنماط فقط.

ويمكنك إذا أردت تعطيل إمكانيات HMR بضبط خيار خادم التطوير `hmr` على `false`.
ويمكن تغيير ذلك أيضًا من سطر الأوامر عبر:

```shell

ng serve --no-hmr

```

### استخدام Vite خادمًا للتطوير {#vite-as-a-development-server}

يقتصر استخدام Vite في Angular CLI حاليًا على _دور خادم (server) التطوير فقط_. وحتى دون استخدام نظام البناء الأساسي في Vite، فإنه يوفّر خادم تطوير كامل الميزات مع دعم جانب العميل (client)، محزّمًا في npm package قليل الـ dependencies. وهذا يجعله مرشحًا مثاليًا لتقديم وظائف شاملة لخادم التطوير. تستخدم عملية خادم التطوير الحالية نظام البناء الجديد لإنشاء بناء تطوير للتطبيق في الذاكرة، ثم تمرّر النتائج إلى Vite لتقديم التطبيق. واستخدام Vite، على غرار خادم التطوير المعتمد على Webpack، مغلّف داخل الـ builder `dev-server` في Angular CLI، ولا يمكن حاليًا إعداده مباشرة.

### التحزيم المسبق {#prebundling}

يحسّن التحزيم المسبق (prebundling) أوقات البناء وإعادة البناء عند استخدام خادم (server) التطوير.
يوفّر Vite [إمكانيات التحزيم المسبق](https://vite.dev/guide/dep-pre-bundling) المفعّلة افتراضيًا عند استخدام Angular CLI.
تحلل عملية التحزيم المسبق جميع الـ dependencies الخاصة بالأطراف الثالثة داخل المشروع، وتعالجها في أول مرة يُشغَّل فيها خادم التطوير.
تغني هذه العملية عن إعادة بناء الـ dependencies الخاصة بالمشروع وتحزيمها في كل مرة تحدث فيها إعادة بناء أو يُشغَّل فيها خادم التطوير.

في معظم الحالات لا يلزم أي تخصيص إضافي. لكن من الحالات التي قد تحتاج فيها إليه:

- تخصيص سلوك المحمّل للاستيرادات داخل الـ dependency، مثل [خيار `loader`](#file-extension-loader-customization)
- ربط الـ dependency برابط رمزي (symlink) بشيفرة محلية من أجل التطوير، مثل [`npm link`](https://docs.npmjs.com/cli/v10/commands/npm-link)
- الالتفاف على خطأ واجهك أثناء التحزيم المسبق لإحدى الـ dependencies

يمكن تعطيل عملية التحزيم المسبق تمامًا، أو استبعاد dependencies بعينها إذا احتاج المشروع إلى ذلك.
ويمكن استخدام خيار `prebundle` في الـ builder `dev-server` لإجراء هذه التخصيصات.
لاستبعاد dependencies محددة، يتوفر خيار `prebundle.exclude`:

```json
    "serve": {
      "builder": "@angular/build:dev-server",
      "options": {
        "prebundle": {
          "exclude": ["some-dep"]
        }
      },
```

القيمة الافتراضية لـ `prebundle` هي `true`، لكن يمكن ضبطها على `false` لتعطيل التحزيم المسبق تمامًا.
غير أنه يُوصى باستبعاد dependencies محددة بدلًا من ذلك، لأن أوقات إعادة البناء ستزداد عند تعطيل التحزيم المسبق.

```json
    "serve": {
      "builder": "@angular/build:dev-server",
      "options": {
        "prebundle": false
      },
```

## الميزات الجديدة {#new-features}

من الفوائد الرئيسية لنظام بناء التطبيقات تحسّن سرعة البناء وإعادة البناء.
لكن نظام بناء التطبيقات الجديد يوفّر أيضًا ميزات إضافية غير موجودة في الـ builder `browser`.

IMPORTANT: الميزات الجديدة للـ builder `application` الموصوفة هنا غير متوافقة افتراضيًا مع الـ builder الخاص بالاختبار `@angular-devkit/build-angular:karma`، لأنه يستخدم الـ builder `browser` داخليًا.
يمكن للمستخدمين اختيار استخدام الـ builder `application` بضبط خيار `builderMode` على `application` لذلك الـ builder.
يستخدم كل من الـ builder `@angular/build:karma` والـ builder `@angular/build:unit-test` الـ builder `application` دائمًا.
إذا لاحظت أي مشكلات، فأبلغ عنها [هنا](https://github.com/angular/angular-cli/issues).

### استبدال القيم في وقت البناء باستخدام `define` {#build-time-value-replacement-with-define}

يتيح خيار `define` استبدال المعرّفات الموجودة في الشيفرة بقيمة أخرى في وقت البناء (build time).
وهذا يشبه سلوك `DefinePlugin` في Webpack، الذي كان يُستخدم سابقًا مع بعض إعدادات Webpack المخصصة التي تستخدم builders من أطراف ثالثة.
يمكن استخدام الخيار داخل ملف إعدادات `angular.json` أو من سطر الأوامر.
ويكون إعداد `define` داخل `angular.json` مفيدًا في الحالات التي تكون فيها القيم ثابتة ويمكن إيداعها في نظام التحكم بالإصدارات.

داخل ملف الإعدادات، يكون الخيار على هيئة كائن (object).
تمثّل مفاتيح الكائن المعرّف المراد استبداله، وتمثّل قيمه قيمة الاستبدال المقابلة للمعرّف.
وفيما يلي مثال:

```json
  "build": {
    "builder": "@angular/build:application",
    "options": {
      ...
      "define": {
          "SOME_NUMBER": "5",
          "ANOTHER": "'this is a string literal, note the extra single quotes'",
          "REFERENCE": "globalThis.someValue.noteTheAbsentSingleQuotes"
      }
    }
  }
```

HELPFUL: تُعرَّف جميع قيم الاستبدال على هيئة سلاسل نصية (string) داخل ملف الإعدادات.
إذا كان المقصود أن تكون قيمة الاستبدال سلسلة نصية حرفية فعلية، فيجب وضعها بين علامتي اقتباس مفردتين.
وهذا يمنحك مرونة استخدام أي نوع (type) JSON صالح، وكذلك معرّف مختلف قيمةً للاستبدال.

يُفضَّل استخدام سطر الأوامر للقيم التي قد تتغير مع كل تنفيذ للبناء، مثل تجزئة إيداع git أو متغير (variable) بيئة.
سيدمج الـ CLI قيم `--define` الممررة من سطر الأوامر مع قيم `define` من `angular.json`، وتضمّن كلتيهما في البناء.
وتكون الأولوية لقيم سطر الأوامر إذا وُجد المعرّف نفسه في المصدرين.
عند الاستخدام من سطر الأوامر، يستخدم خيار `--define` الصياغة `IDENTIFIER=VALUE`.

```shell
ng build --define SOME_NUMBER=5 --define "ANOTHER='these will overwrite existing'"
```

يمكن أيضًا تضمين متغيرات البيئة في البناء بشكل انتقائي.
في الأصداف (shells) غير الخاصة بـ Windows، يمكنك إذا أردت تهريب علامات الاقتباس المحيطة بقيمة التجزئة مباشرة.
يفترض هذا المثال صدفة شبيهة بـ bash، لكن سلوكًا مماثلًا متاح في الأصداف الأخرى أيضًا.

```shell
export MY_APP_API_HOST="http://example.com"
export API_RETRY=3
ng build --define API_HOST=\'$MY_APP_API_HOST\' --define API_RETRY=$API_RETRY
```

في كلتا طريقتي الاستخدام، يجب أن يعرف TypeScript أنواع المعرّفات لمنع أخطاء فحص الأنواع أثناء البناء.
ويمكن تحقيق ذلك بملف تعريف أنواع إضافي داخل الشيفرة المصدرية للتطبيق (`src/types.d.ts` مثلًا) بمحتوى مشابه لما يلي:

```ts
declare const SOME_NUMBER: number;
declare const ANOTHER: string;
declare const GIT_HASH: string;
declare const API_HOST: string;
declare const API_RETRY: number;
```

إعدادات المشروع الافتراضية مهيأة مسبقًا لاستخدام أي ملفات تعريف أنواع موجودة في مجلدات مصدر المشروع.
إذا كانت إعدادات TypeScript للمشروع قد عُدّلت، فقد تحتاج إلى ضبطها للإشارة إلى ملف تعريف الأنواع المضاف حديثًا.

IMPORTANT: لن يستبدل هذا الخيار المعرّفات الموجودة داخل الـ metadata الخاص بـ Angular، مثل الـ decorator الخاص بـ Component أو Directive.

### تخصيص المحمّل حسب امتداد الملف {#file-extension-loader-customization}

IMPORTANT: هذه الميزة متاحة فقط مع الـ builder `application`.

قد تحتاج بعض المشاريع إلى التحكم في كيفية تحميل جميع الملفات ذات امتداد معيّن وتحزيمها داخل التطبيق.
عند استخدام الـ builder `application`، يمكنك استخدام خيار `loader` للتعامل مع هذه الحالات.
يتيح هذا الخيار للمشروع تعريف نوع المحمّل المستخدم مع امتداد ملف محدد.
ويمكن بعد ذلك استخدام ملف بالامتداد المعرَّف داخل شيفرة التطبيق عبر عبارة (statement) استيراد أو تعبير (expression) استيراد ديناميكي.
المحمّلات المتاحة للاستخدام هي:

- `text` - يضمّن المحتوى على هيئة `string` متاحة بوصفها التصدير الافتراضي
- `binary` - يضمّن المحتوى على هيئة `Uint8Array` متاحة بوصفها التصدير الافتراضي
- `file` - يُخرج الملف في مسار إخراج التطبيق، ويوفّر موقع الملف وقت التشغيل (runtime) بوصفه التصدير الافتراضي
- `dataurl` - يضمّن المحتوى على هيئة [رابط بيانات (data URL)](https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs).
- `base64` - يضمّن المحتوى على هيئة سلسلة نصية (string) مرمّزة بـ Base64.
- `empty` - يعدّ المحتوى فارغًا ولا يضمّنه في الـ bundles

قيمة `empty`، وإن كانت أقل شيوعًا، مفيدة للتوافق مع مكتبات الأطراف الثالثة التي قد تحتوي على استيراد خاص بالـ bundlers يجب إزالته.
ومن أمثلة ذلك الاستيراد ذو الآثار الجانبية (`import 'my.css';`) لملفات CSS، الذي لا أثر له في المتصفح.
وبدلًا من ذلك، يمكن للمشروع استخدام `empty` ثم إضافة ملفات CSS إلى خيار البناء `styles`، أو استخدام طريقة حقن أخرى.

يأتي خيار loader على هيئة كائن (object)، تُستخدم مفاتيحه لتعريف امتداد الملف، وقيمه لتعريف نوع المحمّل.

وفيما يلي مثال على استخدام خيار البناء لتضمين محتوى ملفات SVG داخل التطبيق المحزَّم:

```json
  "build": {
    "builder": "@angular/build:application",
    "options": {
      ...
      "loader": {
        ".svg": "text"
      }
    }
  }
```

بعدها يمكن استيراد ملف SVG:

```ts
import contents from './some-file.svg';

console.log(contents); // <svg>...</svg>
```

بالإضافة إلى ذلك، يجب أن يعرف TypeScript نوع الـ module الخاص بالاستيراد لمنع أخطاء فحص الأنواع أثناء البناء. ويمكن تحقيق ذلك بملف تعريف أنواع إضافي داخل الشيفرة المصدرية للتطبيق (`src/types.d.ts` مثلًا) بالمحتوى التالي أو ما يشبهه:

```ts
declare module '*.svg' {
  const content: string;
  export default content;
}
```

إعدادات المشروع الافتراضية مهيأة مسبقًا لاستخدام أي ملفات تعريف أنواع (ملفات `.d.ts`) موجودة في مجلدات مصدر المشروع. إذا كانت إعدادات TypeScript للمشروع قد عُدّلت، فقد تحتاج إلى ضبط tsconfig للإشارة إلى ملف تعريف الأنواع المضاف حديثًا.

### تخصيص المحمّل عبر سمة الاستيراد {#import-attribute-loader-customization}

في الحالات التي يجب فيها تحميل ملفات معيّنة فقط بطريقة محددة، يتوفر تحكم في سلوك التحميل على مستوى كل ملف.
ويتحقق ذلك بـ [سمة الاستيراد (attribute)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with) `loader`، التي يمكن استخدامها مع عبارات (statement) الاستيراد وتعبيراته (expression).
وجود سمة الاستيراد له الأولوية على كل سلوك تحميل آخر، بما في ذلك JS/TS وأي قيم لخيار البناء `loader`.
أما للتحميل العام لجميع ملفات نوع غير مدعوم بطريقة أخرى، فيُوصى بخيار البناء [`loader`](#file-extension-loader-customization).

تدعم سمة الاستيراد قيم المحمّل التالية:

- `text` - يضمّن المحتوى على هيئة `string` متاحة بوصفها التصدير الافتراضي
- `binary` - يضمّن المحتوى على هيئة `Uint8Array` متاحة بوصفها التصدير الافتراضي
- `file` - يُخرج الملف في مسار إخراج التطبيق، ويوفّر موقع الملف وقت التشغيل (runtime) بوصفه التصدير الافتراضي
- `dataurl` - يضمّن المحتوى على هيئة [رابط بيانات (data URL)](https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs).
- `base64` - يضمّن المحتوى على هيئة سلسلة نصية (string) مرمّزة بـ Base64.

ومن المتطلبات الإضافية لاستخدام سمات الاستيراد أن يُضبط خيار `module` في TypeScript على `esnext` أو `preserve`، حتى يتمكن TypeScript من بناء شيفرة التطبيق بنجاح.
تستخدم المشاريع الجديدة `preserve` افتراضيًا، فلا يلزم أي تغيير.

لا يدعم TypeScript في الوقت الحالي تعريفات الأنواع المعتمدة على قيم سمات الاستيراد.
ويلزم حاليًا استخدام `@ts-expect-error`/`@ts-ignore` أو ملفات تعريف أنواع فردية (بافتراض أن الملف لا يُستورد إلا بسمة المحمّل نفسها).
على سبيل المثال، يمكن استيراد ملف SVG بوصفه نصًا عبر:

```ts
// @ts-expect-error TypeScript cannot provide types based on attributes yet
import contents from './some-file.svg' with {loader: 'text'};
```

ويمكن تحقيق الأمر نفسه بتعبير استيراد داخل دالة (function) غير متزامنة (asynchronous).

```ts
async function loadSvg(): Promise<string> {
  // @ts-expect-error TypeScript cannot provide types based on attributes yet
  return import('./some-file.svg', {with: {loader: 'text'}}).then((m) => m.default);
}
```

في تعبير الاستيراد، يجب أن تكون قيمة `loader` سلسلة نصية حرفية حتى يمكن تحليلها تحليلًا ثابتًا (static).
وسيصدر تحذير إذا لم تكن القيمة سلسلة نصية حرفية.

يكون المحمّل `file` مفيدًا عندما يُحمَّل ملف وقت التشغيل إما عبر `fetch()`، أو بتعيينه إلى خاصية `src` لعنصر (element) صورة، أو بطريقة مشابهة.

```ts
// @ts-expect-error TypeScript cannot provide types based on attributes yet
import imagePath from './image.webp' with {loader: 'file'};

console.log(imagePath); // media/image-ULK2SIIB.webp
```

يكون المحمّل `base64` مفيدًا عندما تحتاج إلى تضمين ملف مباشرة في الـ bundle على هيئة سلسلة مرمّزة يمكن استخدامها لاحقًا لإنشاء رابط بيانات.

```ts
// @ts-expect-error TypeScript cannot provide types based on attributes yet
import logo from './logo.png' with {loader: 'base64'};

console.log(logo); // "iVBORw0KGgoAAAANSUhEUgAA..."
```

ويُستخدم المحمّل `dataurl` لتضمين الأصول على هيئة روابط بيانات كاملة.

```ts
// @ts-expect-error TypeScript cannot provide types based on attributes yet
import icon from './icon.svg' with {loader: 'dataurl'};

console.log(icon); // "data:image/svg+xml;..."
```

في عمليات بناء الإنتاج، كما يظهر في تعليق الشيفرة أعلاه، ستُضاف التجزئة (hashing) تلقائيًا إلى المسار من أجل الـ caching طويل الأمد.

HELPFUL: عند استخدام خادم (server) التطوير مع استخدام سمة `loader` لاستيراد ملف من Node.js package، يجب استبعاد ذلك الـ package من التحزيم المسبق عبر خيار `prebundle` في خادم التطوير.

### شروط الاستيراد/التصدير {#import-export-conditions}

قد تحتاج المشاريع إلى ربط مسارات استيراد معيّنة بملفات مختلفة بحسب نوع البناء.
وقد يكون ذلك مفيدًا بشكل خاص في حالات مثل حاجة `ng serve` إلى استخدام شيفرة خاصة بتصحيح الأخطاء/التطوير، وحاجة `ng build` إلى استخدام شيفرة خالية من أي ميزات/معلومات تطويرية.
تُطبَّق تلقائيًا عدة [شروط](https://nodejs.org/api/packages.html#community-conditions-definitions) للاستيراد/التصدير لدعم احتياجات المشاريع هذه:

- في عمليات البناء المحسَّنة، يُفعَّل الشرط `production`.
- في عمليات البناء غير المحسَّنة، يُفعَّل الشرط `development`.
- في شيفرة الإخراج الخاصة بالمتصفح، يُفعَّل الشرط `browser`.

تُحدَّد عملية البناء المحسَّنة بقيمة خيار `optimization`.
فعندما يُضبط `optimization` على `true`، أو بشكل أدق إذا ضُبط `optimization.scripts` على `true`، يُعدّ البناء محسَّنًا.
ينطبق هذا التصنيف على كل من `ng build` و`ng serve`.
في المشروع الجديد، يكون `ng build` محسَّنًا افتراضيًا، ويكون `ng serve` غير محسَّن افتراضيًا.

من الطرق المفيدة للاستفادة من هذه الشروط داخل شيفرة التطبيق دمجها مع [استيرادات المسارات الفرعية (subpath imports)](https://nodejs.org/api/packages.html#subpath-imports).
باستخدام عبارة (statement) الاستيراد التالية:

```ts
import {verboseLogging} from '#logger';
```

يمكن تبديل الملف في حقل `imports` في `package.json`:

```json
{
  ...
  "imports": {
    "#logger": {
      "development": "./src/logging/debug.ts",
      "default": "./src/logging/noop.ts"
    }
  }
}
```

في التطبيقات التي تستخدم SSR أيضًا، يمكن التبديل بين شيفرة المتصفح وشيفرة الخادم (server) باستخدام الشرط `browser`:

```json
{
  ...
  "imports": {
    "#crashReporter": {
      "browser": "./src/browser-logger.ts",
      "default": "./src/server-logger.ts"
    }
  }
}
```

تنطبق هذه الشروط أيضًا على الـ Node.js packages وأي [`exports`](https://nodejs.org/api/packages.html#conditional-exports) معرَّفة داخل الـ packages.

HELPFUL: إذا كنت تستخدم حاليًا خيار البناء `fileReplacements`، فقد تتمكن هذه الميزة من الحلول محله.

## المشكلات المعروفة {#known-issues}

توجد حاليًا عدة مشكلات معروفة قد تواجهها عند تجربة نظام البناء الجديد. ستُحدَّث هذه القائمة لتبقى مواكبة. إذا كانت أي من هذه المشكلات تمنعك حاليًا من تجربة نظام البناء الجديد، فعاود التحقق مستقبلًا إذ ربما تكون قد حُلّت.

### فحص أنواع شيفرة Web Worker ومعالجة Web Workers المتداخلة {#type-checking-of-web-worker-code-and-processing-of-nested-web-workers}

يمكنك استخدام Web Workers داخل شيفرة التطبيق بالصياغة (syntax) نفسها (`new Worker(new URL('<workerfile>', import.meta.url))`) المدعومة مع الـ builder `browser`.
لكن مصرِّف (compiler) TypeScript لن يفحص حاليًا أنواع الشيفرة داخل الـ Worker. شيفرة TypeScript مدعومة، لكن أنواعها لا تُفحص.
وبالإضافة إلى ذلك، لن يعالج نظام البناء أي workers متداخلة (nested). والـ worker المتداخل هو إنشاء نسخة من Worker داخل ملف Worker آخر.

### الاستيراد الافتراضي في ESM مقابل استيراد فضاء الأسماء {#esm-default-imports-vs-namespace-imports}

يسمح TypeScript افتراضيًا باستيراد التصديرات الافتراضية بوصفها استيرادات فضاء أسماء (namespace imports)، ثم استخدامها في تعبيرات (expression) الاستدعاء.
وهذا للأسف يخالف مواصفة ECMAScript.
يتوقع الـ bundler الأساسي (`esbuild`) داخل نظام البناء الجديد شيفرة ESM مطابقة للمواصفة.
سيُصدر نظام البناء الآن تحذيرًا إذا استخدم تطبيقك نوعًا غير صحيح من استيراد package ما.
لكن لكي يقبل TypeScript الاستخدام الصحيح، يجب تفعيل أحد خيارات TypeScript داخل ملف `tsconfig` الخاص بالتطبيق.
عند تفعيله، يوفّر خيار [`esModuleInterop`](https://www.typescriptlang.org/tsconfig#esModuleInterop) توافقًا أفضل مع مواصفة ECMAScript، ويوصي به فريق TypeScript أيضًا.
بعد تفعيله، يمكنك تحديث استيرادات الـ packages حيثما ينطبق ذلك إلى صياغة متوافقة مع ECMAScript.

باستخدام الـ package [`moment`](https://npmjs.com/package/moment) مثالًا، ستتسبب شيفرة التطبيق التالية بأخطاء وقت التشغيل (runtime):

```ts
import * as moment from 'moment';

console.log(moment().format());
```

سيُصدر البناء تحذيرًا لتنبيهك إلى وجود مشكلة محتملة. سيكون التحذير مشابهًا لما يلي:

```text
▲ [WARNING] Calling "moment" will crash at run-time because it's an import namespace object, not a function [call-import-namespace]

    src/main.ts:2:12:
      2 │ console.log(moment().format());
        ╵             ~~~~~~

Consider changing "moment" to a default import instead:

    src/main.ts:1:7:
      1 │ import * as moment from 'moment';
        │        ~~~~~~~~~~~
        ╵        moment

```

لكن يمكنك تجنّب أخطاء وقت التشغيل والتحذير بتفعيل خيار TypeScript `esModuleInterop` للتطبيق وتغيير الاستيراد إلى ما يلي:

```ts
import moment from 'moment';

console.log(moment().format());
```

### الاستيرادات ذات الآثار الجانبية المعتمدة على الترتيب في الـ modules التي تُحمَّل بأسلوب lazy {#order-dependent-side-effectful-imports-in-lazy-modules}

قد تتسبب عبارات (statement) الاستيراد التي تعتمد على ترتيب معيّن وتُستخدم أيضًا في عدة modules تُحمَّل بأسلوب lazy في تنفيذ العبارات ذات المستوى الأعلى خارج ترتيبها.
وهذا ليس شائعًا، لأنه يعتمد على استخدام modules ذات آثار جانبية، ولا ينطبق على خيار `polyfills`.
ويعود سببه إلى [خلل](https://github.com/evanw/esbuild/issues/399) في الـ bundler الأساسي، وسيُعالج في تحديث مستقبلي.

IMPORTANT: يُوصى بتجنّب استخدام الـ modules ذات الآثار الجانبية غير المحلية (باستثناء polyfills) متى أمكن، بغض النظر عن نظام البناء المستخدم، وذلك يجنّبك هذه المشكلة تحديدًا. كما يمكن أن يكون للـ modules ذات الآثار الجانبية غير المحلية تأثير سلبي على حجم التطبيق وأدائه وقت التشغيل (runtime).

### تغيّر موقع الإخراج {#output-location-changes}

افتراضيًا، بعد نجاح البناء بالـ application builder، يكون الـ bundle في مجلد `dist/<project-name>/browser` (بدلًا من `dist/<project-name>` مع الـ browser builder).
وقد يؤدي ذلك إلى تعطيل بعض سلاسل الأدوات التي تعتمد على الموقع السابق. وفي هذه الحالة، يمكنك [إعداد مسار الإخراج](reference/configs/workspace-config#output-path-configuration) بما يناسب احتياجاتك.

## تقارير الأخطاء {#bug-reports}

أبلغ عن المشكلات وطلبات الميزات على [GitHub](https://github.com/angular/angular-cli/issues).

يُرجى تقديم أصغر مثال يعيد إنتاج المشكلة حيثما أمكن، لمساعدة الفريق على معالجتها.
