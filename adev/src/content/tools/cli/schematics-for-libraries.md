# مخططات التوليد للمكتبات

عندما تنشئ مكتبة Angular، يمكنك تزويدها بمخططات توليد (schematics) تدمجها مع Angular CLI وتحزيمها معها.
وباستخدام مخططاتك، يمكن لمستخدميك استخدام `ng add` لتثبيت إصدار أولي من مكتبتك،
و`ng generate` لإنشاء العناصر المعرّفة في مكتبتك، و`ng update` لتكييف مشروعهم مع إصدار جديد من مكتبتك يتضمن تغييرات كاسرة.

ويمكن أن تكون الأنواع الثلاثة من مخططات التوليد جزءًا من مجموعة (collection) تحزّمها مع مكتبتك.

## إنشاء مجموعة مخططات توليد {#creating-a-schematics-collection}

لبدء مجموعة، تحتاج إلى إنشاء ملفات مخططات التوليد.
توضح لك الخطوات التالية كيفية إضافة الدعم الأولي دون تعديل أي من ملفات المشروع.

1. في المجلد الجذر لمكتبتك، أنشئ مجلدًا باسم `schematics`.
1. في المجلد `schematics/`، أنشئ مجلدًا باسم `ng-add` لأول مخطط توليد لك.
1. في المستوى الجذر من المجلد `schematics`، أنشئ ملفًا باسم `collection.json`.
1. عدّل الملف `collection.json` لتعريف البنية (schema) الأولية لمجموعتك.

   <docs-code header="projects/my-lib/schematics/collection.json (مجموعة مخططات التوليد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/collection.1.json"/>
   - المسار `$schema` نسبي إلى بنية مجموعة Angular Devkit.
   - يصف الكائن `schematics` مخططات التوليد المسمّاة التي هي جزء من هذه المجموعة.
   - العنصر الأول لمخطط توليد اسمه `ng-add`.
     وهو يحتوي على الوصف، ويشير إلى دالة المصنع (factory function) التي تُستدعى عند تنفيذ مخططك.

1. في ملف `package.json` الخاص بمشروع مكتبتك، أضف حقلًا باسم "schematics" يحتوي على مسار ملف البنية (schema).
   ويستخدم Angular CLI هذا الحقل للعثور على المخططات المسمّاة في مجموعتك عند تنفيذ الأوامر.

<docs-code header="projects/my-lib/package.json (مرجع مجموعة مخططات التوليد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/package.json" region="collection"/>

بهذه البنية الأولية التي أنشأتَها، تعرف CLI مكان مخطط التوليد الذي يدعم الأمر `ng add`.
وأنت الآن جاهز لإنشاء ذلك المخطط.

## توفير دعم التثبيت {#providing-installation-support}

يمكن لمخطط التوليد الخاص بالأمر `ng add` أن يحسّن عملية التثبيت الأولية لمستخدميك.
تعرّف الخطوات التالية هذا النوع من المخططات.

1. انتقل إلى المجلد `<lib-root>/schematics/ng-add`.
1. أنشئ ملف `schema.json` لتعريف الخيارات التي يقبلها مخطط التوليد.

   <docs-code header="projects/my-lib/schematics/ng-add/schema.json (بنية ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/ng-add/schema.json"/>

1. أنشئ ملف `schema.ts` لتعريف واجهة للخيارات المعرّفة في الملف `schema.json`.

   <docs-code header="projects/my-lib/schematics/ng-add/schema.ts (واجهة بنية ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/ng-add/schema.ts"/>

1. أنشئ الملف الرئيسي `index.ts`، وأضف الشيفرة المصدرية لدالة المصنع الخاصة بمخططك.

   <docs-code header="projects/my-lib/schematics/ng-add/index.ts (مصنع قواعد ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/ng-add/index.ts"/>

ستثبّت Angular CLI أحدث إصدار من المكتبة تلقائيًا، ويضيف هذا المثال خطوة أخرى بإضافة `MyLibModule` إلى جذر التطبيق. تقبل الدالة `addRootImport` دالة رد نداء (callback) يجب أن تعيد كتلة شيفرة. ويمكنك كتابة أي شيفرة داخل النص الموسوم بالدالة `code`، أما أي رمز خارجي فيجب تغليفه بالدالة `external` لضمان توليد عبارات الاستيراد المناسبة.

### تحديد نوع التبعية {#define-dependency-type}

استخدم الخيار `save` في `ng-add` لضبط ما إذا كان ينبغي إضافة المكتبة إلى `dependencies` أو `devDependencies`، أو عدم حفظها إطلاقًا في ملف الإعدادات `package.json` الخاص بالمشروع.

<docs-code header="projects/my-lib/package.json (مرجع ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/package.json" region="ng-add"/>

القيم الممكنة هي:

| القيم               | التفاصيل                              |
| :------------------ | :------------------------------------ |
| `false`             | لا تُضف الحزمة إلى `package.json`     |
| `true`              | أضف الحزمة إلى dependencies           |
| `"dependencies"`    | أضف الحزمة إلى dependencies           |
| `"devDependencies"` | أضف الحزمة إلى devDependencies        |

## بناء مخططات التوليد {#building-your-schematics}

لتحزيم مخططاتك مع مكتبتك، يجب ضبط المكتبة لبناء المخططات بشكل منفصل، ثم إضافتها إلى الحزمة.
ويجب أن تبني مخططاتك _بعد_ أن تبني مكتبتك، حتى توضع في المجلد الصحيح.

- تحتاج مكتبتك إلى ملف إعدادات TypeScript مخصص يتضمن تعليمات حول كيفية تصريف مخططاتك إلى مكتبتك القابلة للتوزيع
- لإضافة المخططات إلى حزمة المكتبة، أضف سكربتات إلى ملف `package.json` الخاص بالمكتبة

لنفترض أن لديك مشروع مكتبة اسمه `my-lib` في مساحة عمل Angular الخاصة بك.
لإخبار المكتبة بكيفية بناء المخططات، أضف ملف `tsconfig.schematics.json` بجوار الملف المولَّد `tsconfig.lib.json` الذي يضبط بناء المكتبة.

1. عدّل الملف `tsconfig.schematics.json` لإضافة المحتوى التالي.

   <docs-code header="projects/my-lib/tsconfig.schematics.json (إعدادات TypeScript)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/tsconfig.schematics.json"/>

   | الخيارات  | التفاصيل                                                                                                 |
   | :-------- | :------------------------------------------------------------------------------------------------------- |
   | `rootDir` | يحدد أن المجلد `schematics` يحتوي على ملفات المُدخلات المراد تصريفها.                                     |
   | `outDir`  | يقابل مجلد مُخرجات المكتبة. وهو افتراضيًا المجلد `dist/my-lib` في جذر مساحة العمل.                        |

1. أضف ملف `package.json` إلى المجلد `schematics` لتمييز مخططاتك على أنها CommonJS.
   يُخرج الأمر `ng build` مكتبتك على شكل وحدات ES (`"type": "module"` في `dist/my-lib/package.json`).
   ودون هذا الملف، سيحمّل Node.js مخططاتك المصرَّفة على أنها وحدات ES أيضًا.

   <docs-code header="projects/my-lib/schematics/package.json (صيغة الوحدات)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/package.json"/>

1. للتأكد من تصريف ملفات المصدر لمخططاتك ضمن حزمة المكتبة، أضف السكربتات التالية إلى ملف `package.json` في المجلد الجذر لمشروع مكتبتك \(`projects/my-lib`\).

   <docs-code header="projects/my-lib/package.json (سكربتات البناء)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/package.json"/>
   - يصرّف السكربت `build` مخططك باستخدام الملف المخصص `tsconfig.schematics.json`
   - ينسخ السكربت `postbuild` ملفات المخطط بعد اكتمال السكربت `build`
   - يتطلب السكربتان `build` و`postbuild` كلاهما التبعيتين `copyfiles` و`typescript`.
     لتثبيت التبعيتين، انتقل إلى المسار المعرّف في `devDependencies` ونفّذ `npm install` قبل تشغيل السكربتات.

## توفير دعم التوليد {#providing-generation-support}

يمكنك إضافة مخطط توليد مسمّى إلى مجموعتك يتيح لمستخدميك استخدام الأمر `ng generate` لإنشاء عنصر معرّف في مكتبتك.

سنفترض أن مكتبتك تعرّف خدمة (service) باسم `my-service` تتطلب بعض الإعداد.
وتريد أن يتمكن مستخدموك من توليدها باستخدام أمر CLI التالي.

```shell

ng generate my-lib:my-service

```

للبدء، أنشئ مجلدًا فرعيًا جديدًا باسم `my-service` في المجلد `schematics`.

### ضبط المخطط الجديد {#configure-the-new-schematic}

عندما تضيف مخطط توليد إلى المجموعة، يجب أن تشير إليه في بنية المجموعة (schema)، وأن توفر ملفات إعدادات تعرّف الخيارات التي يمكن للمستخدم تمريرها إلى الأمر.

1. عدّل الملف `schematics/collection.json` ليشير إلى المجلد الفرعي للمخطط الجديد، وضمّن مؤشرًا إلى ملف بنية (schema) يحدد مُدخلات مخطط التوليد الجديد.

   <docs-code header="projects/my-lib/schematics/collection.json (مجموعة مخططات التوليد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/collection.json"/>

1. انتقل إلى المجلد `<lib-root>/schematics/my-service`.
1. أنشئ ملف `schema.json` وعرّف الخيارات المتاحة لمخطط التوليد.

   <docs-code header="projects/my-lib/schematics/my-service/schema.json (بنية JSON لمخطط التوليد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/schema.json"/>
   - _id_: معرّف فريد لبنية JSON في المجموعة.
   - _title_: وصف لبنية JSON يمكن للبشر قراءته.
   - _type_: واصف للنوع الذي توفره الخصائص.
   - _properties_: كائن يعرّف الخيارات المتاحة لمخطط التوليد.

   يربط كل خيار مفتاحًا بنوع ووصف واسم بديل اختياري.
   ويحدد النوع شكل القيمة التي تتوقعها، ويُعرض الوصف عندما يطلب المستخدم المساعدة في استخدام مخططك.

   راجع بنية مساحة العمل (schema) لمعرفة التخصيصات الإضافية لخيارات مخططات التوليد.

1. أنشئ ملف `schema.ts` وعرّف واجهة تخزّن قيم الخيارات المعرّفة في الملف `schema.json`.

   <docs-code header="projects/my-lib/schematics/my-service/schema.ts (واجهة مخطط التوليد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/schema.ts"/>

   | الخيارات | التفاصيل                                                                                                            |
   | :------- | :------------------------------------------------------------------------------------------------------------------ |
   | name     | الاسم الذي تريد إعطاءه للخدمة المنشأة.                                                                              |
   | path     | يتجاوز المسار الممرَّر إلى مخطط التوليد. وتعتمد قيمة المسار الافتراضية على مجلد العمل الحالي.                       |
   | project  | يحدد مشروعًا معينًا لتشغيل المخطط عليه. ويمكنك في المخطط توفير قيمة افتراضية إذا لم يمرّر المستخدم هذا الخيار.      |

### إضافة ملفات القوالب {#add-template-files}

لإضافة عناصر إلى مشروع، يحتاج مخططك إلى ملفات قوالب (templates) خاصة به.
تدعم قوالب مخططات التوليد صياغة خاصة لتنفيذ الشيفرة واستبدال المتغيرات.

1. أنشئ مجلد `files/` داخل المجلد `schematics/my-service/`.
1. أنشئ ملفًا باسم `__name@dasherize__.service.ts.template` يعرّف قالبًا يُستخدم لتوليد الملفات.
   سيولّد هذا القالب خدمة حُقن فيها مسبقًا `HttpClient` من Angular في خاصية `http`.

   ```ts {header: "projects/my-lib/schematics/my-service/files/__name@dasherize__.service.ts.template (Schematic Template)"}

   import { Service, inject } from '@angular/core';
   import { HttpClient } from '@angular/common/http';

   @Service()
   export class <%= classify(name) %>Service {
      private http = inject(HttpClient);
   }

   ```

   - الدالتان `classify` و`dasherize` دالتان مساعدتان يستخدمهما مخططك لتحويل القالب المصدري واسم الملف.
   - يُمرَّر `name` بوصفه خاصية من دالة المصنع.
     وهو `name` نفسه الذي عرّفته في بنية JSON.

### إضافة دالة المصنع {#add-the-factory-function}

الآن وقد أصبحت البنية الأساسية جاهزة، يمكنك تعريف الدالة الرئيسية التي تنفّذ التعديلات التي تحتاج إليها في مشروع المستخدم.

يوفر إطار العمل Schematics نظام قوالب للملفات، يدعم قوالب المسارات وقوالب المحتوى معًا.
ويعمل هذا النظام على العناصر النائبة المعرّفة داخل الملفات أو المسارات المحمّلة في `Tree` المُدخلة.
ويملؤها باستخدام القيم الممرَّرة إلى `Rule`.

للاطلاع على تفاصيل بنى البيانات هذه وصياغتها، راجع [ملف README الخاص بـ Schematics](https://github.com/angular/angular-cli/blob/main/packages/angular_devkit/schematics/README.md).

1. أنشئ الملف الرئيسي `index.ts` وأضف الشيفرة المصدرية لدالة المصنع الخاصة بمخططك.
1. أولًا، استورد تعريفات مخططات التوليد التي ستحتاج إليها.
   يوفر إطار العمل Schematics كثيرًا من الدوال المساعدة لإنشاء القواعد واستخدامها عند تشغيل مخطط توليد.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (الاستيرادات)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="schematics-imports"/>

1. استورد واجهة البنية (schema) المعرّفة التي توفر معلومات الأنواع لخيارات مخططك.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (استيراد البنية)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="schema-imports"/>

1. لبناء مخطط التوليد، ابدأ بمصنع قواعد فارغ.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (القاعدة الأولية)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.1.ts" region="factory"/>

يُرجع مصنع القواعد هذا الشجرة دون تعديل.
وتمثّل options قيم الخيارات الممرَّرة من الأمر `ng generate`.

## تعريف قاعدة توليد {#define-a-generation-rule}

أصبح لديك الآن الإطار الأساسي لإنشاء الشيفرة التي تعدّل فعليًا تطبيق المستخدم لإعداده للخدمة المعرّفة في مكتبتك.

تحتوي مساحة عمل Angular التي ثبّت فيها المستخدم مكتبتك على عدة مشاريع \(تطبيقات ومكتبات\).
ويمكن للمستخدم تحديد المشروع في سطر الأوامر، أو تركه للقيمة الافتراضية.
وفي كلتا الحالتين، تحتاج شيفرتك إلى تحديد المشروع المعين الذي يُطبَّق عليه هذا المخطط، حتى تتمكن من استرجاع المعلومات من إعدادات المشروع.

نفّذ ذلك باستخدام الكائن `Tree` الممرَّر إلى دالة المصنع.
تمنحك دوال `Tree` الوصول إلى شجرة الملفات الكاملة في مساحة العمل، مما يتيح لك قراءة الملفات وكتابتها أثناء تنفيذ مخطط التوليد.

### الحصول على إعدادات المشروع {#get-the-project-configuration}

1. لتحديد المشروع الوجهة، استخدم الدالة `workspaces.readWorkspace` لقراءة محتويات ملف إعدادات مساحة العمل، `angular.json`.
   ولاستخدام `workspaces.readWorkspace` تحتاج إلى إنشاء `workspaces.WorkspaceHost` من `Tree`.
   أضف الشيفرة التالية إلى دالة المصنع.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (استيراد البنية)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="workspace"/>

1. الآن وقد أصبح لديك اسم المشروع، استخدمه لاسترجاع معلومات الإعدادات الخاصة بالمشروع.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (المشروع)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="project-info"/>

   يحتوي الكائن `workspace.projects` على جميع معلومات الإعدادات الخاصة بالمشاريع.

1. يحدد `options.path` المكان الذي تُنقل إليه ملفات قوالب مخطط التوليد بعد تطبيق المخطط.

   يأخذ الخيار `path` في بنية JSON الخاصة بمخطط التوليد قيمة مجلد العمل الحالي افتراضيًا.
   وإذا لم يكن `path` معرّفًا، فاستخدم `sourceRoot` من إعدادات المشروع مع `projectType`.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (معلومات المشروع)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="path"/>

### تعريف القاعدة {#define-the-rule}

يمكن لـ `Rule` استخدام ملفات قوالب خارجية، وتحويلها، وإعادة كائن `Rule` آخر يحتوي على القالب المحوَّل.
استخدم نظام القوالب لتوليد أي ملفات مخصصة يتطلبها مخططك.

1. أضف الشيفرة التالية إلى دالة المصنع.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (تحويل القالب)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="template"/>

   | الدوال             | التفاصيل                                                                                                                                                                                            |
   | :----------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `apply()`          | تطبّق عدة قواعد على مصدر وتعيد المصدر المحوَّل. وتأخذ وسيطين: مصدرًا ومصفوفة من القواعد.                                                                                                            |
   | `url()`            | تقرأ ملفات المصدر من نظام ملفاتك، بمسار نسبي إلى مخطط التوليد.                                                                                                                                      |
   | `applyTemplates()` | تستقبل وسيطًا يضم الدوال والخصائص التي تريد إتاحتها لقالب المخطط وأسماء ملفاته. وتعيد `Rule`. وهنا تعرّف الدالتين `classify()` و`dasherize()`، والخاصية `name`.                                      |
   | `classify()`       | تأخذ قيمة وتُرجعها بصيغة حالة العنوان (title case). فمثلًا، إذا كان الاسم الممرَّر `my service`، فإنه يُرجَع على أنه `MyService`.                                                                      |
   | `dasherize()`      | تأخذ قيمة وتُرجعها بأحرف صغيرة تفصل بينها شرطات. فمثلًا، إذا كان الاسم الممرَّر MyService، فإنه يُرجَع على أنه `my-service`.                                                                           |
   | `move()`           | تنقل ملفات المصدر المقدَّمة إلى وجهتها عند تطبيق مخطط التوليد.                                                                                                                                      |

1. أخيرًا، يجب أن يُرجع مصنع القواعد قاعدة.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (سلسلة القواعد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="chain"/>

   تتيح لك الدالة `chain()` دمج عدة قواعد في قاعدة واحدة، حتى تتمكن من تنفيذ عدة عمليات في مخطط توليد واحد.
   وأنت هنا لا تفعل سوى دمج قواعد القوالب مع أي شيفرة ينفّذها المخطط.

اطّلع على المثال الكامل التالي لدالة قاعدة مخطط التوليد.

<docs-code header="projects/my-lib/schematics/my-service/index.ts" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts"/>

لمزيد من المعلومات حول القواعد والدوال المساعدة، راجع [القواعد المتوفرة](https://github.com/angular/angular-cli/tree/main/packages/angular_devkit/schematics#provided-rules).

## تشغيل مخطط المكتبة {#running-your-library-schematic}

بعد أن تبني مكتبتك ومخططاتها، يمكنك تثبيت مجموعة مخططات التوليد لتشغيلها على مشروعك.
توضح لك الخطوات التالية كيفية توليد خدمة باستخدام المخطط الذي أنشأته سابقًا.

### بناء المكتبة والمخططات {#build-your-library-and-schematics}

من جذر مساحة العمل، نفّذ الأمر `ng build` لمكتبتك.

```shell

ng build my-lib

```

ثم انتقل إلى مجلد مكتبتك لبناء المخطط

```shell

cd projects/my-lib
npm run build

```

### ربط المكتبة {#link-the-library}

تُحزَّم مكتبتك ومخططاتها وتوضع في المجلد `dist/my-lib` في جذر مساحة العمل.
ولتشغيل المخطط، تحتاج إلى ربط المكتبة بمجلد `node_modules` الخاص بك.
من جذر مساحة العمل، نفّذ الأمر `npm link` مع مسار مكتبتك القابلة للتوزيع.

```shell

npm link dist/my-lib

```

### تشغيل المخطط {#run-the-schematic}

الآن وقد ثُبّتت مكتبتك، شغّل المخطط باستخدام الأمر `ng generate`.

```shell

ng generate my-lib:my-service --name my-data

```

في وحدة التحكم، ترى أن المخطط قد شُغّل وأن الملف `my-data.service.ts` قد أُنشئ في مجلد تطبيقك.

```shell {hideCopy}

CREATE src/app/my-data.service.ts (208 bytes)

```
