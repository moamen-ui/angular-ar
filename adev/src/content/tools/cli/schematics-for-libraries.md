# الـ schematics للمكتبات

عندما تنشئ مكتبة Angular، يمكنك تزويدها بـ schematics تدمجها مع Angular CLI وتحزيمها معها.
وباستخدام الـ schematics، يمكن لمستخدميك استخدام `ng add` لتثبيت إصدار أولي من مكتبتك،
و`ng generate` لإنشاء العناصر المعرّفة في مكتبتك، و`ng update` لتكييف مشروعهم مع إصدار جديد من مكتبتك يتضمن تغييرات كاسرة (breaking change).

ويمكن أن تكون الأنواع الثلاثة من الـ schematics جزءًا من مجموعة (collection) تحزّمها مع مكتبتك.

## إنشاء مجموعة من الـ schematics {#creating-a-schematics-collection}

لبدء مجموعة (collection)، تحتاج إلى إنشاء ملفات الـ schematic.
توضح لك الخطوات التالية كيفية إضافة الدعم الأولي دون تعديل أي من ملفات المشروع.

1. في المجلد الجذر لمكتبتك، أنشئ مجلدًا باسم `schematics`.
1. في المجلد `schematics/`، أنشئ مجلدًا باسم `ng-add` لأول schematic لك.
1. في المستوى الجذر من المجلد `schematics`، أنشئ ملفًا باسم `collection.json`.
1. عدّل الملف `collection.json` لتعريف الـ schema الأولي لمجموعتك.

   <docs-code header="projects/my-lib/schematics/collection.json (مجموعة الـ schematics)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/collection.1.json"/>
   - المسار `$schema` نسبي إلى الـ schema الخاص بمجموعة Angular Devkit.
   - يصف الكائن `schematics` الـ schematics المسمّاة التي هي جزء من هذه المجموعة.
   - العنصر الأول لـ schematic اسمه `ng-add`.
     وهو يحتوي على الوصف، ويشير إلى الـ factory function الذي يُستدعى عند تنفيذ الـ schematic.

1. في ملف `package.json` الخاص بمشروع مكتبتك، أضف حقلًا باسم "schematics" يحتوي على مسار ملف الـ schema.
   ويستخدم Angular CLI هذا الحقل للعثور على الـ schematics المسمّاة في مجموعتك عند تنفيذ الأوامر.

<docs-code header="projects/my-lib/package.json (مرجع مجموعة الـ schematics)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/package.json" region="collection"/>

بهذا الـ schema الأولي الذي أنشأتَه، يعرف الـ CLI مكان الـ schematic الذي يدعم الأمر `ng add`.
وأنت الآن جاهز لإنشاء ذلك الـ schematic.

## توفير دعم التثبيت {#providing-installation-support}

يمكن لـ schematic الخاص بالأمر `ng add` أن يحسّن عملية التثبيت الأولية لمستخدميك.
تعرّف الخطوات التالية هذا النوع من الـ schematics.

1. انتقل إلى المجلد `<lib-root>/schematics/ng-add`.
1. أنشئ ملف `schema.json` لتعريف الخيارات التي يقبلها الـ schematic.

   <docs-code header="projects/my-lib/schematics/ng-add/schema.json (الـ schema الخاص بـ ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/ng-add/schema.json"/>

1. أنشئ ملف `schema.ts` لتعريف واجهة (interface) للخيارات المعرّفة في الملف `schema.json`.

   <docs-code header="projects/my-lib/schematics/ng-add/schema.ts (واجهة الـ schema الخاص بـ ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/ng-add/schema.ts"/>

1. أنشئ الملف الرئيسي `index.ts`، وأضف الشيفرة المصدرية للـ factory function الخاص بالـ schematic.

   <docs-code header="projects/my-lib/schematics/ng-add/index.ts (الـ rule factory الخاص بـ ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/ng-add/index.ts"/>

سيثبّت Angular CLI أحدث إصدار من المكتبة تلقائيًا، ويضيف هذا المثال خطوة أخرى بإضافة `MyLibModule` إلى جذر التطبيق. تقبل `addRootImport` دالة (function) callback يجب أن تعيد كتلة شيفرة. ويمكنك كتابة أي شيفرة داخل النص الموسوم بالدالة `code`، أما أي رمز خارجي فيجب تغليفه بالدالة `external` لضمان توليد عبارات (statement) الاستيراد المناسبة.

### تحديد نوع الـ dependency {#define-dependency-type}

استخدم الخيار `save` في `ng-add` لضبط ما إذا كان ينبغي إضافة المكتبة إلى `dependencies` أو `devDependencies`، أو عدم حفظها إطلاقًا في ملف الإعدادات `package.json` الخاص بالمشروع.

<docs-code header="projects/my-lib/package.json (مرجع ng-add)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/package.json" region="ng-add"/>

القيم الممكنة هي:

| القيم               | التفاصيل                              |
| :------------------ | :------------------------------------ |
| `false`             | لا تُضف الـ package إلى `package.json` |
| `true`              | أضف الـ package إلى dependencies      |
| `"dependencies"`    | أضف الـ package إلى dependencies      |
| `"devDependencies"` | أضف الـ package إلى devDependencies   |

## بناء الـ schematics {#building-your-schematics}

لتضمين الـ schematics في الـ bundle الخاص بمكتبتك، يجب ضبط المكتبة لبناء الـ schematics بشكل منفصل، ثم إضافتها إلى الـ bundle.
ويجب أن تبني الـ schematics _بعد_ أن تبني مكتبتك، حتى توضع في المجلد الصحيح.

- تحتاج مكتبتك إلى ملف إعدادات TypeScript مخصص يتضمن تعليمات حول كيفية تصريف الـ schematics إلى مكتبتك القابلة للتوزيع
- لإضافة الـ schematics إلى الـ bundle الخاص بالمكتبة، أضف سكربتات إلى ملف `package.json` الخاص بالمكتبة

لنفترض أن لديك مشروع مكتبة اسمه `my-lib` في Angular workspace.
لإخبار المكتبة بكيفية بناء الـ schematics، أضف ملف `tsconfig.schematics.json` بجوار الملف المولَّد `tsconfig.lib.json` الذي يضبط بناء المكتبة.

1. عدّل الملف `tsconfig.schematics.json` لإضافة المحتوى التالي.

   <docs-code header="projects/my-lib/tsconfig.schematics.json (إعدادات TypeScript)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/tsconfig.schematics.json"/>

   | الخيارات  | التفاصيل                                                                                                 |
   | :-------- | :------------------------------------------------------------------------------------------------------- |
   | `rootDir` | يحدد أن المجلد `schematics` يحتوي على ملفات المُدخلات المراد تصريفها.                                     |
   | `outDir`  | يقابل مجلد مُخرجات المكتبة. وهو افتراضيًا المجلد `dist/my-lib` في جذر الـ workspace.                      |

1. أضف ملف `package.json` إلى المجلد `schematics` لتمييز الـ schematics على أنها CommonJS.
   يُخرج الأمر `ng build` مكتبتك على شكل ES modules (`"type": "module"` في `dist/my-lib/package.json`).
   ودون هذا الملف، سيحمّل Node.js الـ schematics المصرَّفة على أنها ES modules أيضًا.

   <docs-code header="projects/my-lib/schematics/package.json (صيغة الـ modules)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/package.json"/>

1. للتأكد من تصريف ملفات المصدر للـ schematics ضمن الـ bundle الخاص بالمكتبة، أضف السكربتات التالية إلى ملف `package.json` في المجلد الجذر لمشروع مكتبتك \(`projects/my-lib`\).

   <docs-code header="projects/my-lib/package.json (سكربتات البناء)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/package.json"/>
   - يصرّف السكربت `build` الـ schematic باستخدام الملف المخصص `tsconfig.schematics.json`
   - ينسخ السكربت `postbuild` ملفات الـ schematic بعد اكتمال السكربت `build`
   - يتطلب السكربتان `build` و`postbuild` كلاهما الـ dependencies `copyfiles` و`typescript`.
     لتثبيت الـ dependencies، انتقل إلى المسار المعرّف في `devDependencies` ونفّذ `npm install` قبل تشغيل السكربتات.

## توفير دعم التوليد {#providing-generation-support}

يمكنك إضافة schematic مسمّى إلى مجموعتك يتيح لمستخدميك استخدام الأمر `ng generate` لإنشاء عنصر معرّف في مكتبتك.

سنفترض أن مكتبتك تعرّف service باسم `my-service` يتطلب بعض الإعداد.
وتريد أن يتمكن مستخدموك من توليده باستخدام أمر CLI التالي.

```shell

ng generate my-lib:my-service

```

للبدء، أنشئ مجلدًا فرعيًا جديدًا باسم `my-service` في المجلد `schematics`.

### ضبط الـ schematic الجديد {#configure-the-new-schematic}

عندما تضيف schematic إلى المجموعة (collection)، يجب أن تشير إليه في الـ schema الخاص بالمجموعة، وأن توفر ملفات إعدادات تعرّف الخيارات التي يمكن للمستخدم تمريرها إلى الأمر.

1. عدّل الملف `schematics/collection.json` ليشير إلى المجلد الفرعي للـ schematic الجديد، وضمّن مؤشرًا إلى ملف schema يحدد مُدخلات الـ schematic الجديد.

   <docs-code header="projects/my-lib/schematics/collection.json (مجموعة الـ schematics)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/collection.json"/>

1. انتقل إلى المجلد `<lib-root>/schematics/my-service`.
1. أنشئ ملف `schema.json` وعرّف الخيارات المتاحة للـ schematic.

   <docs-code header="projects/my-lib/schematics/my-service/schema.json (الـ JSON schema الخاص بالـ schematic)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/schema.json"/>
   - _id_: معرّف فريد للـ schema في المجموعة.
   - _title_: وصف للـ schema يمكن للبشر قراءته.
   - _type_: واصف للنوع الذي توفره الخصائص (property).
   - _properties_: كائن (object) يعرّف الخيارات المتاحة للـ schematic.

   يربط كل خيار مفتاحًا بنوع ووصف واسم بديل اختياري.
   ويحدد النوع شكل القيمة التي تتوقعها، ويُعرض الوصف عندما يطلب المستخدم المساعدة في استخدام الـ schematic.

   راجع الـ schema الخاص بالـ workspace لمعرفة التخصيصات الإضافية لخيارات الـ schematic.

1. أنشئ ملف `schema.ts` وعرّف واجهة (interface) تخزّن قيم الخيارات المعرّفة في الملف `schema.json`.

   <docs-code header="projects/my-lib/schematics/my-service/schema.ts (واجهة الـ schematic)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/schema.ts"/>

   | الخيارات | التفاصيل                                                                                                            |
   | :------- | :------------------------------------------------------------------------------------------------------------------ |
   | name     | الاسم الذي تريد إعطاءه للـ service المنشأ.                                                                          |
   | path     | يتجاوز المسار الممرَّر إلى الـ schematic. وتعتمد قيمة المسار الافتراضية على مجلد العمل الحالي.                      |
   | project  | يحدد مشروعًا معينًا لتشغيل الـ schematic عليه. ويمكنك في الـ schematic توفير قيمة افتراضية إذا لم يمرّر المستخدم هذا الخيار. |

### إضافة ملفات الـ templates {#add-template-files}

لإضافة عناصر إلى مشروع، يحتاج الـ schematic إلى ملفات الـ templates الخاصة به.
تدعم الـ templates الخاصة بالـ schematics صياغة (syntax) خاصة لتنفيذ الشيفرة واستبدال المتغيرات (variable).

1. أنشئ مجلد `files/` داخل المجلد `schematics/my-service/`.
1. أنشئ ملفًا باسم `__name@dasherize__.service.ts.template` يعرّف template يُستخدم لتوليد الملفات.
   سيولّد هذا الـ template الـ service الذي حُقن فيه مسبقًا `HttpClient` من Angular في خاصية `http`.

   ```ts {header: "projects/my-lib/schematics/my-service/files/__name@dasherize__.service.ts.template (Schematic Template)"}

   import { Service, inject } from '@angular/core';
   import { HttpClient } from '@angular/common/http';

   @Service()
   export class <%= classify(name) %>Service {
      private http = inject(HttpClient);
   }

   ```

   - الدالتان `classify` و`dasherize` دالتان مساعدتان يستخدمهما الـ schematic لتحويل الـ template المصدري واسم الملف.
   - يُمرَّر `name` بوصفه خاصية (property) من الـ factory function.
     وهو `name` نفسه الذي عرّفته في الـ schema.

### إضافة الـ factory function {#add-the-factory-function}

الآن وقد أصبحت البنية الأساسية جاهزة، يمكنك تعريف الدالة (function) الرئيسية التي تنفّذ التعديلات التي تحتاج إليها في مشروع المستخدم.

يوفر إطار العمل (framework) Schematics نظام templates للملفات، يدعم الـ templates الخاصة بالمسارات والمحتوى معًا.
ويعمل هذا النظام على العناصر النائبة المعرّفة داخل الملفات أو المسارات المحمّلة في `Tree` المُدخلة.
ويملؤها باستخدام القيم الممرَّرة إلى `Rule`.

للاطلاع على تفاصيل بنى البيانات هذه وصياغتها، راجع [ملف README الخاص بـ Schematics](https://github.com/angular/angular-cli/blob/main/packages/angular_devkit/schematics/README.md).

1. أنشئ الملف الرئيسي `index.ts` وأضف الشيفرة المصدرية للـ factory function الخاص بالـ schematic.
1. أولًا، استورد تعريفات الـ schematics التي ستحتاج إليها.
   يوفر إطار العمل Schematics كثيرًا من الدوال المساعدة لإنشاء القواعد واستخدامها عند تشغيل schematic.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (الاستيرادات)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="schematics-imports"/>

1. استورد واجهة (interface) الـ schema المعرّفة التي توفر معلومات الأنواع لخيارات الـ schematic.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (استيراد الـ schema)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="schema-imports"/>

1. لبناء الـ schematic الخاص بالتوليد، ابدأ بـ rule factory فارغ.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (القاعدة الأولية)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.1.ts" region="factory"/>

يُرجع هذا الـ rule factory الشجرة دون تعديل.
والخيارات هي قيم الخيارات الممرَّرة من الأمر `ng generate`.

## تعريف قاعدة توليد {#define-a-generation-rule}

أصبح لديك الآن الإطار الأساسي لإنشاء الشيفرة التي تعدّل فعليًا تطبيق المستخدم لإعداده للـ service المعرّف في مكتبتك.

يحتوي Angular workspace الذي ثبّت فيه المستخدم مكتبتك على عدة مشاريع \(تطبيقات ومكتبات\).
ويمكن للمستخدم تحديد المشروع في سطر الأوامر، أو تركه للقيمة الافتراضية.
وفي كلتا الحالتين، تحتاج شيفرتك إلى تحديد المشروع المعين الذي يُطبَّق عليه هذا الـ schematic، حتى تتمكن من استرجاع المعلومات من إعدادات المشروع.

نفّذ ذلك باستخدام الكائن `Tree` الممرَّر إلى الـ factory function.
تمنحك دوال `Tree` الوصول إلى شجرة الملفات الكاملة في الـ workspace، مما يتيح لك قراءة الملفات وكتابتها أثناء تنفيذ الـ schematic.

### الحصول على إعدادات المشروع {#get-the-project-configuration}

1. لتحديد المشروع الوجهة، استخدم الدالة `workspaces.readWorkspace` لقراءة محتويات ملف إعدادات الـ workspace، `angular.json`.
   ولاستخدام `workspaces.readWorkspace` تحتاج إلى إنشاء `workspaces.WorkspaceHost` من `Tree`.
   أضف الشيفرة التالية إلى الـ factory function.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (استيراد الـ schema)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="workspace"/>

1. الآن وقد أصبح لديك اسم المشروع، استخدمه لاسترجاع معلومات الإعدادات الخاصة بالمشروع.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (المشروع)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="project-info"/>

   يحتوي الكائن `workspace.projects` على جميع معلومات الإعدادات الخاصة بالمشاريع.

1. يحدد `options.path` المكان الذي تُنقل إليه ملفات الـ templates الخاصة بالـ schematic بعد تطبيق الـ schematic.

   يأخذ الخيار `path` في الـ schema الخاص بالـ schematic قيمة مجلد العمل الحالي افتراضيًا.
   وإذا لم يكن `path` معرّفًا، فاستخدم `sourceRoot` من إعدادات المشروع مع `projectType`.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (معلومات المشروع)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="path"/>

### تعريف القاعدة {#define-the-rule}

يمكن لـ `Rule` استخدام ملفات templates خارجية، وتحويلها، وإعادة كائن `Rule` آخر يحتوي على الـ template المحوَّل.
استخدم نظام الـ templates لتوليد أي ملفات مخصصة يتطلبها الـ schematic.

1. أضف الشيفرة التالية إلى الـ factory function.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (تحويل الـ template)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="template"/>

   | الدوال             | التفاصيل                                                                                                                                                                                            |
   | :----------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `apply()`          | تطبّق عدة قواعد على مصدر وتعيد المصدر المحوَّل. وتأخذ وسيطين: مصدرًا ومصفوفة من القواعد.                                                                                                            |
   | `url()`            | تقرأ ملفات المصدر من نظام ملفاتك، بمسار نسبي إلى الـ schematic.                                                                                                                                     |
   | `applyTemplates()` | تستقبل وسيطًا يضم الدوال والخصائص التي تريد إتاحتها للـ template الخاص بالـ schematic وأسماء ملفاته. وتعيد `Rule`. وهنا تعرّف الدالتين `classify()` و`dasherize()`، والخاصية `name`.                  |
   | `classify()`       | تأخذ قيمة وتُرجعها بصيغة حالة العنوان (title case). فمثلًا، إذا كان الاسم الممرَّر `my service`، فإنه يُرجَع على أنه `MyService`.                                                                      |
   | `dasherize()`      | تأخذ قيمة وتُرجعها بأحرف صغيرة تفصل بينها شرطات. فمثلًا، إذا كان الاسم الممرَّر MyService، فإنه يُرجَع على أنه `my-service`.                                                                           |
   | `move()`           | تنقل ملفات المصدر المقدَّمة إلى وجهتها عند تطبيق الـ schematic.                                                                                                                                     |

1. أخيرًا، يجب أن يُرجع الـ rule factory قاعدة.

   <docs-code header="projects/my-lib/schematics/my-service/index.ts (سلسلة القواعد)" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts" region="chain"/>

   تتيح لك الدالة `chain()` دمج عدة قواعد في قاعدة واحدة، حتى تتمكن من تنفيذ عدة عمليات في schematic واحد.
   وأنت هنا لا تفعل سوى دمج قواعد الـ templates مع أي شيفرة ينفّذها الـ schematic.

اطّلع على المثال الكامل التالي لدالة (function) قاعدة الـ schematic.

<docs-code header="projects/my-lib/schematics/my-service/index.ts" path="adev/src/content/examples/schematics-for-libraries/projects/my-lib/schematics/my-service/index.ts"/>

لمزيد من المعلومات حول القواعد والدوال المساعدة، راجع [القواعد المتوفرة](https://github.com/angular/angular-cli/tree/main/packages/angular_devkit/schematics#provided-rules).

## تشغيل الـ schematic الخاص بالمكتبة {#running-your-library-schematic}

بعد أن تبني مكتبتك والـ schematics الخاصة بها، يمكنك تثبيت مجموعة الـ schematics لتشغيلها على مشروعك.
توضح لك الخطوات التالية كيفية توليد service باستخدام الـ schematic الذي أنشأته سابقًا.

### بناء المكتبة والـ schematics {#build-your-library-and-schematics}

من جذر الـ workspace، نفّذ الأمر `ng build` لمكتبتك.

```shell

ng build my-lib

```

ثم انتقل إلى مجلد مكتبتك لبناء الـ schematic

```shell

cd projects/my-lib
npm run build

```

### ربط المكتبة {#link-the-library}

تُحزَّم مكتبتك والـ schematics الخاصة بها وتوضع في المجلد `dist/my-lib` في جذر الـ workspace.
ولتشغيل الـ schematic، تحتاج إلى ربط المكتبة بمجلد `node_modules` الخاص بك.
من جذر الـ workspace، نفّذ الأمر `npm link` مع مسار مكتبتك القابلة للتوزيع.

```shell

npm link dist/my-lib

```

### تشغيل الـ schematic {#run-the-schematic}

الآن وقد ثُبّتت مكتبتك، شغّل الـ schematic باستخدام الأمر `ng generate`.

```shell

ng generate my-lib:my-service --name my-data

```

في وحدة التحكم (console)، ترى أن الـ schematic قد شُغّل وأن الملف `my-data.service.ts` قد أُنشئ في مجلد تطبيقك.

```shell {hideCopy}

CREATE src/app/my-data.service.ts (208 bytes)

```
