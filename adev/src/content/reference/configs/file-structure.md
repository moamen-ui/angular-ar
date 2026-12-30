# بنية ملفات الـ workspace والمشروع

تطوّر التطبيقات في سياق الـ workspace الخاص بـ Angular.
يحتوي الـ workspace على ملفات مشروع واحد أو أكثر.
والمشروع هو مجموعة الملفات التي تكوّن تطبيقًا أو مكتبة قابلة للمشاركة.

يُنشئ أمر `ng new` في Angular CLI الـ workspace.

```shell
ng new my-project
```

عند تنفيذ هذا الأمر، يثبّت CLI الـ npm packages الخاصة بـ Angular والـ dependencies الأخرى اللازمة في workspace جديد، مع تطبيق على مستوى الجذر باسم _my-project_.

افتراضيًا، يُنشئ `ng new` هيكلًا أوليًا لتطبيق على مستوى الجذر في الـ workspace.
وهذا الهيكل لتطبيق ترحيبي بسيط جاهز للتشغيل وسهل التعديل.
يحمل التطبيق الذي على مستوى الجذر اسم الـ workspace نفسه، وتوجد ملفاته المصدرية في المجلد الفرعي `src/` من الـ workspace.

هذا السلوك الافتراضي مناسب لأسلوب التطوير المعتاد «متعدد المستودعات»، حيث يقع كل تطبيق في workspace خاص به.
ويُنصح المبتدئون والمستخدمون المتوسطون باستخدام `ng new` لإنشاء workspace منفصل لكل تطبيق.

يدعم Angular أيضًا الـ workspaces التي تضم [عدة مشاريع](#multiple-projects).
هذا النوع من بيئات التطوير مناسب للمستخدمين المتقدمين الذين يطوّرون مكتبات قابلة للمشاركة،
وللمؤسسات التي تتبع أسلوب تطوير «المستودع الأحادي» (monorepo)، بمستودع واحد وإعداد عام لجميع مشاريع Angular.

لإعداد workspace من نوع monorepo، ينبغي أن تتخطى إنشاء التطبيق الجذري.
انظر [الإعداد لـ workspace متعدد المشاريع](#multiple-projects) أدناه.

## ملفات إعداد الـ workspace {#workspace-configuration-files}

تشترك جميع المشاريع داخل الـ workspace في [إعداد](reference/configs/workspace-config) واحد.
يحتوي المستوى الأعلى من الـ workspace على ملفات الإعداد العامة للـ workspace، وملفات إعداد التطبيق الذي على مستوى الجذر، ومجلدات فرعية لملفات المصدر والاختبار الخاصة بهذا التطبيق.

| ملفات إعداد الـ workspace | الغرض                                                                                                                                                                                                                                             |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.editorconfig`         | إعدادات محررات الشيفرة. انظر [EditorConfig](https://editorconfig.org).                                                                                                                                                                     |
| `.gitignore`            | يحدد الملفات غير المتعقَّبة عمدًا التي ينبغي لـ [Git](https://git-scm.com) تجاهلها.                                                                                                                                                              |
| `README.md`             | توثيق الـ workspace.                                                                                                                                                                                                                                |
| `angular.json`          | إعدادات CLI لجميع المشاريع في الـ workspace، بما فيها خيارات إعداد كيفية بناء كل مشروع وتشغيله واختباره. للتفاصيل، انظر [إعداد الـ workspace في Angular](reference/configs/workspace-config).                                                      |
| `package.json`          | يضبط [الـ dependencies الخاصة بالـ npm packages](reference/configs/npm-packages) المتاحة لجميع المشاريع في الـ workspace. انظر [توثيق npm](https://docs.npmjs.com/files/package.json) لمعرفة التنسيق المحدد لهذا الملف ومحتوياته.                                            |
| `package-lock.json`     | يوفّر معلومات الإصدارات لجميع الـ packages التي ثبّتها عميل npm في `node_modules`. انظر [توثيق npm](https://docs.npmjs.com/files/package-lock.json) للتفاصيل.                                                                                            |
| `src/`                  | الملفات المصدرية لمشروع التطبيق الذي على مستوى الجذر.                                                                                                                                                                                             |
| `public/`               | يحتوي على الصور وملفات الأصول الأخرى التي يقدّمها خادم التطوير كملفات ثابتة، وتُنسخ كما هي عند بناء تطبيقك.                                                                                                                                      |
| `node_modules/`         | [الـ npm packages](reference/configs/npm-packages) المثبّتة للـ workspace كله. تكون الـ dependencies في `node_modules` على مستوى الـ workspace مرئية لجميع المشاريع.                                                                                                       |
| `tsconfig.json`         | إعداد [TypeScript](https://www.typescriptlang.org) الأساسي لمشاريع الـ workspace. ترث جميع ملفات الإعداد الأخرى من هذا الملف الأساسي. لمزيد من المعلومات، انظر [توثيق TypeScript ذا الصلة](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html#tsconfig-bases). |

## ملفات مشروع التطبيق {#application-project-files}

افتراضيًا، يُنشئ أمر CLI `ng new my-app` مجلد workspace باسم "my-app" ويولّد هيكل تطبيق جديد في مجلد `src/` في المستوى الأعلى من الـ workspace.
يحتوي التطبيق المولَّد حديثًا على الملفات المصدرية للـ root component والـ template الخاص به.

بعد أن تكتمل بنية ملفات الـ workspace، يمكنك استخدام أمر `ng generate` في سطر الأوامر لإضافة وظائف وبيانات إلى التطبيق.
وهذا التطبيق الأولي الذي على مستوى الجذر هو _التطبيق الافتراضي_ لأوامر CLI (ما لم تغيّر الافتراضي بعد إنشاء [تطبيقات إضافية](#multiple-projects)).

في workspace ذي تطبيق واحد، يحتوي المجلد الفرعي `src` في الـ workspace على الملفات المصدرية (منطق التطبيق والبيانات والأصول) للتطبيق الجذري.
وفي workspace متعدد المشاريع، تحتوي المشاريع الإضافية داخل المجلد `projects` على مجلد فرعي `project-name/src/` بالبنية نفسها.

### ملفات مصدر التطبيق {#application-source-files}

الملفات التي في المستوى الأعلى من `src/` تدعم تشغيل تطبيقك.
وتحتوي المجلدات الفرعية على مصدر التطبيق والإعدادات الخاصة به.

| ملفات دعم التطبيق | الغرض                                                                                                                                                                                                                  |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/`            | يحتوي على ملفات الـ components التي يُعرَّف فيها منطق تطبيقك وبياناته. انظر التفاصيل أدناه.                                                                                                                                |
| `index.html`      | صفحة HTML الرئيسية التي تُقدَّم عندما يزور أحدهم موقعك. يضيف CLI تلقائيًا جميع ملفات JavaScript وCSS عند بناء تطبيقك، لذا لا تحتاج عادةً إلى إضافة أي وسوم `<script>` أو `<link>` هنا يدويًا.                        |
| `main.ts`         | نقطة الدخول الرئيسية لتطبيقك.                                                                                                                                                                                          |
| `styles.css`      | أنماط CSS العامة المطبَّقة على التطبيق كله.                                                                                                                                                                            |

داخل المجلد `src`، يحتوي المجلد `app` على منطق مشروعك وبياناته.
وفيه توضع الـ components والـ templates والأنماط الخاصة بـ Angular.

| ملفات `src/app/` | الغرض                                                                                                                                                                                                                                                                                                                   |
| :--------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app.config.ts`  | يعرّف إعداد التطبيق الذي يخبر Angular بكيفية تجميعه. وكلما أضفت المزيد من الـ providers إلى التطبيق، ينبغي التصريح عنها هنا.<br><br>_لا يُولَّد إلا عند استخدام الخيار `--standalone`._                                                                                                                              |
| `app.ts`         | يعرّف الـ root component للتطبيق، واسمه `App`. يصبح الـ view المرتبط بهذا الـ root component جذرَ التسلسل الهرمي للـ views عند إضافة الـ components والـ services إلى تطبيقك.                                                                                                                                               |
| `app.html`       | يعرّف الـ HTML template المرتبط بـ `App`.                                                                                                                                                                                                                                                                                       |
| `app.css`        | يعرّف ملف أنماط CSS الخاص بـ `App`.                                                                                                                                                                                                                                                                                     |
| `app.spec.ts`    | يعرّف اختبار وحدة (unit test) لـ `App`.                                                                                                                                                                                                                                                                                 |
| `app-module.ts`  | يعرّف الـ root module، واسمه `AppModule`، الذي يخبر Angular بكيفية تجميع التطبيق. في البداية لا يصرّح إلا عن الـ component `App`. وكلما أضفت components أخرى إلى التطبيق، يجب التصريح عنها هنا.<br><br>_لا يُولَّد إلا عند استخدام الخيار `--standalone false`._                                                                 |
| `app.routes.ts`  | يعرّف إعداد الـ routing للتطبيق.                                                                                                                                                                                                                                                                                  |

### ملفات إعداد التطبيق {#application-configuration-files}

توجد ملفات الإعداد الخاصة بالتطبيق الجذري على مستوى جذر الـ workspace.
أما في workspace متعدد المشاريع، فتوجد ملفات الإعداد الخاصة بكل مشروع في جذر المشروع، تحت `projects/project-name/`.

ترث ملفات إعداد [TypeScript](https://www.typescriptlang.org) الخاصة بكل مشروع من ملف `tsconfig.json` العام للـ workspace.

| ملفات الإعداد الخاصة بالتطبيق | الغرض                                                                                                                                                                                             |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tsconfig.app.json`           | [إعداد TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) الخاص بالتطبيق، ويشمل [خيارات مصرِّف (compiler) Angular](reference/configs/angular-compiler-options).                      |
| `tsconfig.spec.json`          | [إعداد TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) لاختبارات التطبيق.                                                                                            |

## عدة مشاريع {#multiple-projects}

يناسب الـ workspace متعدد المشاريع المؤسسةَ التي تستخدم مستودعًا واحدًا وإعدادًا عامًا لعدة مشاريع Angular (نموذج «monorepo»).
ويدعم الـ workspace متعدد المشاريع أيضًا تطوير المكتبات.

### الإعداد لـ workspace متعدد المشاريع {#setting-up-for-a-multi-project-workspace}

إذا كنت تنوي وضع عدة مشاريع في workspace واحد، فيمكنك تخطي توليد التطبيق الأولي عند إنشاء الـ workspace، وإعطاءه اسمًا فريدًا.
يُنشئ الأمر التالي workspace يحتوي على جميع ملفات الإعداد العامة للـ workspace، ولكن دون تطبيق على مستوى الجذر.

```shell
ng new my-workspace --no-create-application
```

بعد ذلك يمكنك توليد تطبيقات ومكتبات بأسماء فريدة داخل الـ workspace.

```shell
cd my-workspace
ng generate application my-app
ng generate library my-lib
```

### بنية ملفات المشاريع المتعددة {#multiple-project-file-structure}

يوضع أول تطبيق تولّده صراحةً في المجلد `projects` مع جميع المشاريع الأخرى في الـ workspace.
وتُضاف المكتبات المولَّدة حديثًا تحت `projects` أيضًا.
عند إنشاء المشاريع بهذه الطريقة، تكون بنية ملفات الـ workspace متسقة تمامًا مع بنية [ملف إعداد الـ workspace](reference/configs/workspace-config)، `angular.json`.

```markdown
my-workspace/
├── … (workspace-wide configuration files)
└── projects/ (applications and libraries)
├── my-app/ (an explicitly generated application)
│ └── … (application-specific code and configuration)
└── my-lib/ (a generated library)
└── … (library-specific code and configuration)
```

## ملفات مشروع المكتبة {#library-project-files}

عندما تولّد مكتبة باستخدام CLI (بأمر مثل `ng generate library my-lib`)، توضع الملفات المولَّدة في المجلد `projects/` الخاص بالـ workspace.
لمزيد من المعلومات حول إنشاء مكتباتك الخاصة، انظر [إنشاء المكتبات](tools/libraries/creating-libraries).

بخلاف التطبيق، تملك المكتبة ملف إعداد `package.json` خاصًا بها.

تحت المجلد `projects/`، يحتوي المجلد `my-lib` على شيفرة مكتبتك.

| ملفات مصدر المكتبة   | الغرض                                                                                                                                                                                                |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib`            | يحتوي على منطق مشروع المكتبة وبياناته. وكما في مشروع التطبيق، يمكن أن يحتوي مشروع المكتبة على الـ components والـ services والـ modules والـ directives والـ pipes.                                             |
| `src/public-api.ts`  | يحدد جميع الملفات المصدَّرة من نقطة الدخول الأساسية لمكتبتك.                                                                                                                                          |
| `package.json`       | يضبط [الـ dependencies الخاصة بالـ npm packages](reference/configs/npm-packages) ونقاط الدخول (`exports`) لهذه المكتبة.                                                                                                          |
| `tsconfig.lib.json`  | [إعداد TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) الخاص بالمكتبة، ويشمل [خيارات مصرِّف (compiler) Angular](reference/configs/angular-compiler-options).                          |
| `tsconfig.spec.json` | [إعداد TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) لاختبارات الوحدة (unit test) في المكتبة.                                                                                       |
