# الـ builders في Angular CLI

ينفّذ عدد من أوامر Angular CLI عملية معقدة على شيفرتك، مثل بناء تطبيقك أو اختباره أو تشغيله على خادم (server).
تستخدم هذه الأوامر أداة داخلية تسمى Architect لتشغيل _CLI builders_، التي تستدعي بدورها أداة أخرى (bundler، أو test runner، أو خادمًا) لإنجاز المهمة المطلوبة.
ويمكن للـ builders المخصصة أن تنفّذ مهمة جديدة كليًا، أو أن تغيّر أداة الطرف الثالث التي يستخدمها أمر موجود.

يشرح هذا المستند كيف تتكامل الـ CLI builders مع ملف إعدادات الـ workspace، ويبيّن كيف يمكنك إنشاء builder خاص بك.

HELPFUL: تجد شيفرة الأمثلة المستخدمة هنا في [مستودع GitHub](https://github.com/mgechev/cli-builders-demo) هذا.

## الـ CLI builders {#cli-builders}

تفوّض أداة Architect الداخلية العمل إلى دوال معالجة (handler function) تسمى _builders_.
تستقبل دالة معالج الـ builder وسيطين (argument):

| الوسيط    | النوع            |
| :-------- | :--------------- |
| `options` | `JSONObject`     |
| `context` | `BuilderContext` |

الفصل بين المسؤوليات هنا هو نفسه المتّبع في [الـ schematics](tools/cli/schematics-authoring)، التي تُستخدم لأوامر CLI الأخرى التي تمس شيفرتك (مثل `ng generate`).

- يأتي الكائن `options` من خيارات مستخدم CLI وإعداداته، بينما يوفّر الـ CLI Builder API الكائن `context` تلقائيًا.
- إضافةً إلى معلومات السياق، يتيح الكائن `context` أيضًا الوصول إلى دالة للجدولة هي `context.scheduleTarget()`.
  ينفّذ المجدول دالة معالج الـ builder بإعدادات هدف (target) معيّنة.

يمكن أن تكون دالة معالج الـ builder متزامنة (synchronous) وتُرجع قيمة، أو غير متزامنة (asynchronous) وتُرجع `Promise`، أو أن تراقب وتُرجع عدة قيم بإرجاع `Observable`.
يجب أن تكون القيم المُرجعة دائمًا من النوع `BuilderOutput`.
يحتوي هذا الكائن (object) على حقل منطقي (boolean) `success` وحقل اختياري `error` يمكن أن يتضمن رسالة خطأ.

يوفّر Angular بعض الـ builders التي يستخدمها الـ CLI لأوامر مثل `ng build` و`ng test`.
يمكنك العثور على إعدادات الأهداف الافتراضية لهذه الـ builders وغيرها من الـ CLI builders المدمجة، وضبطها، في قسم "architect" من [ملف إعدادات الـ workspace](reference/configs/workspace-config)، وهو `angular.json`.
كما يمكنك توسيع Angular وتخصيصه بإنشاء builders خاصة بك، تستطيع تشغيلها مباشرةً باستخدام [أمر `ng run` في الـ CLI](cli/run).

### بنية مشروع الـ builder {#builder-project-structure}

يوجد الـ builder في مجلد "مشروع" تشبه بنيته الـ workspace في Angular، مع ملفات إعدادات عامة في المستوى الأعلى، وإعدادات أكثر تحديدًا في مجلد مصدر يحتوي على ملفات الشيفرة التي تعرّف السلوك.
على سبيل المثال، قد يحتوي مجلدك `my-builder` على الملفات التالية.

| الملفات                  | الغرض                                                                                                      |
| :----------------------- | :--------------------------------------------------------------------------------------------------------- |
| `src/my-builder.ts`      | الملف المصدري الرئيسي لتعريف الـ builder.                                                                  |
| `src/my-builder.spec.ts` | الملف المصدري للاختبارات.                                                                                  |
| `src/schema.json`        | تعريف خيارات مُدخلات الـ builder.                                                                          |
| `builders.json`          | تعريف الـ builders.                                                                                        |
| `package.json`           | الـ dependencies. راجع [https://docs.npmjs.com/files/package.json](https://docs.npmjs.com/files/package.json). |
| `tsconfig.json`          | [إعدادات TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html).                     |

يمكن نشر الـ builders على `npm`، راجع [نشر مكتبتك](tools/libraries/creating-libraries).

## إنشاء builder {#creating-a-builder}

على سبيل المثال، أنشئ builder ينسخ ملفًا إلى موقع جديد.
لإنشاء builder، استخدم دالة `createBuilder()` من CLI Builder، وأرجع كائنًا (object) من النوع `Promise<BuilderOutput>`.

<docs-code header="src/my-builder.ts (هيكل الـ builder)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="builder-skeleton"/>

لنُضِف الآن بعض المنطق إليه.
تستخرج الشيفرة التالية مساري الملف المصدر والملف الوجهة من خيارات المستخدم، وتنسخ الملف من المصدر إلى الوجهة \(باستخدام [نسخة Promise من الدالة المدمجة `copyFile()` في Node.js](https://nodejs.org/api/fs.html#fs_fspromises_copyfile_src_dest_mode)\).
وإذا فشلت عملية النسخ، تُرجع خطأً مع رسالة عن المشكلة الكامنة.

<docs-code header="src/my-builder.ts (الـ builder)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="builder"/>

### التعامل مع المخرجات {#handling-output}

افتراضيًا، لا تطبع `copyFile()` أي شيء في المخرج القياسي للعملية أو مخرج الأخطاء.
وإذا حدث خطأ، فقد يصعب فهم ما كان الـ builder يحاول فعله بالضبط عند وقوع المشكلة.
أضف سياقًا إضافيًا بتسجيل معلومات إضافية باستخدام الـ `Logger` API.
ويسمح ذلك أيضًا بتنفيذ الـ builder نفسه في عملية منفصلة، حتى لو كان المخرج القياسي ومخرج الأخطاء معطّلين.

يمكنك الحصول على نسخة من `Logger` من السياق.

<docs-code header="src/my-builder.ts (التعامل مع المخرجات)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="handling-output"/>

### الإبلاغ عن التقدم والحالة {#progress-and-status-reporting}

يتضمن الـ CLI Builder API أدوات للإبلاغ عن التقدم والحالة، ويمكنه أن يقدّم تلميحات لبعض الدوال (function) والواجهات (interface).

للإبلاغ عن التقدم، استخدم الدالة `context.reportProgress()`، التي تستقبل وسائط (argument) هي قيمة حالية، وقيمة إجمالية اختيارية، وسلسلة الحالة النصية (string).
يمكن أن يكون الإجمالي أي رقم. فعلى سبيل المثال، إذا كنت تعرف عدد الملفات التي عليك معالجتها، فيمكن أن يكون الإجمالي عدد الملفات، والقيمة الحالية عدد ما عولج منها حتى الآن.
تبقى سلسلة الحالة النصية دون تغيير ما لم تمرّر قيمة نصية جديدة.

في مثالنا، إما أن تكون عملية النسخ قد انتهت أو ما تزال قيد التنفيذ، ولذلك لا حاجة إلى تقرير عن التقدم، لكن يمكنك الإبلاغ عن الحالة كي يعرف الـ builder الأب (parent) الذي استدعى الـ builder الخاص بنا ما يجري.
استخدم الدالة `context.reportStatus()` لتوليد سلسلة حالة نصية بأي طول.

HELPFUL: لا يوجد ما يضمن عرض السلسلة النصية الطويلة كاملةً؛ فقد تُقتطع لتلائم واجهة المستخدم التي تعرضها.

مرّر سلسلة نصية فارغة لإزالة الحالة.

<docs-code header="src/my-builder.ts (الإبلاغ عن التقدم)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="progress-reporting"/>

## مُدخلات الـ builder {#builder-input}

يمكنك استدعاء الـ builder بشكل غير مباشر عبر أمر CLI مثل `ng build`، أو مباشرةً باستخدام أمر `ng run` في Angular CLI.
وفي كلتا الحالتين، يجب أن تقدّم المُدخلات المطلوبة، لكن يمكنك ترك المُدخلات الأخرى تأخذ قيمها الافتراضية المضبوطة مسبقًا من أجل _هدف_ معيّن، أو المحددة بواسطة [إعدادات](tools/cli/environments)، أو المعيّنة في سطر الأوامر.

### التحقق من المُدخلات {#input-validation}

تعرّف مُدخلات الـ builder في JSON schema مرتبط بذلك الـ builder.
وعلى غرار الـ schematics، تجمع أداة Architect قيم المُدخلات بعد تحديدها في كائن `options`، وتتحقق من أنواعها (type) وفق الـ schema قبل تمريرها إلى الدالة (function) الخاصة بالـ builder.

في مثال الـ builder لدينا، ينبغي أن يكون `options` كائنًا (object) من النوع `JsonObject` بمفتاحين:
`source` و`destination`، وكل منهما سلسلة نصية (string).

يمكنك تقديم الـ schema التالي للتحقق (validation) من نوع هاتين القيمتين.

```json {header: "schema.json"}
{
  "$schema": "http://json-schema.org/schema",
  "type": "object",
  "properties": {
    "source": {
      "type": "string"
    },
    "destination": {
      "type": "string"
    }
  }
}
```

HELPFUL: القيمة `$schema` معرِّف وليست رابطًا، ولا يتعرف عليها Angular CLI إلا مع `http`. يؤدي استخدام `https` إلى فشل الـ builder بخطأ عند تحميل الـ schema.

HELPFUL: هذا مثال مبسّط، لكن استخدام الـ schema للتحقق يمكن أن يكون قويًا جدًا.
لمزيد من المعلومات، راجع [موقع JSON Schema](https://json-schema.org).

لربط تنفيذ الـ builder لدينا بالـ schema الخاص به واسمه، عليك إنشاء ملف _تعريف الـ builder_، ويمكنك أن تشير إليه في `package.json`.

أنشئ ملفًا باسم `builders.json` يكون على هذا النحو:

```json {header: "builders.json"}
{
  "builders": {
    "copy": {
      "implementation": "./dist/my-builder.js",
      "schema": "./src/schema.json",
      "description": "Copies a file."
    }
  }
}
```

في ملف `package.json`، أضف المفتاح `builders` الذي يخبر أداة Architect بمكان ملف تعريف الـ builder.

```json {header: "package.json"}
{
  "name": "@example/copy-file",
  "version": "1.0.0",
  "description": "Builder for copying files",
  "builders": "builders.json"
}
```

الاسم الرسمي للـ builder لدينا الآن هو `@example/copy-file:copy`.
الجزء الأول منه هو اسم الـ package، والجزء الثاني هو اسم الـ builder كما هو محدد في ملف `builders.json`.

يمكن الوصول إلى هاتين القيمتين عبر `options.source` و`options.destination`.

<docs-code header="src/my-builder.ts (الإبلاغ عن الحالة)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="report-status"/>

### إعدادات الهدف {#target-configuration}

يجب أن يكون للـ builder هدف معرَّف يربطه بإعدادات مُدخلات محددة وبمشروع.

تُعرَّف الأهداف في [ملف إعدادات CLI](reference/configs/workspace-config)، وهو `angular.json`.
يحدد الهدف الـ builder المطلوب استخدامه، وإعدادات خياراته الافتراضية، وإعدادات بديلة مسماة.
وتستخدم أداة Architect في Angular CLI تعريف الهدف لتحديد خيارات المُدخلات في كل تشغيل.

يحتوي ملف `angular.json` على قسم لكل مشروع، ويضبط قسم "architect" في كل مشروع أهداف الـ builders التي تستخدمها أوامر CLI مثل 'build' و'test' و'serve'.
فافتراضيًا، على سبيل المثال، يشغّل الأمر `ng build` الـ builder `@angular/build:application` لتنفيذ مهمة البناء، ويمرّر إليه قيم الخيارات الافتراضية المحددة للهدف `build` في `angular.json`.

```json {header: "angular.json"}
{
  "myApp": {
    "...": "...",
    "architect": {
      "build": {
        "builder": "@angular/build:application",
        "options": {
          "outputPath": "dist/myApp",
          "index": "src/index.html",
          "...": "..."
        },
        "configurations": {
          "production": {
            "fileReplacements": [
              {
                "replace": "src/environments/environment.ts",
                "with": "src/environments/environment.prod.ts"
              }
            ],
            "optimization": true,
            "outputHashing": "all",
            "...": "..."
          }
        }
      },
      "...": "..."
    }
  }
}
```

يمرّر الأمر إلى الـ builder مجموعة الخيارات الافتراضية المحددة في قسم "options".
وإذا مرّرت خيار سطر الأوامر (flag) `--configuration=production`، فإنه يستخدم قيم التجاوز المحددة في إعدادات `production`.
ويمكنك تحديد تجاوزات إضافية للخيارات كلًا على حدة في سطر الأوامر.

#### السلاسل النصية للأهداف {#target-strings}

يأخذ أمر CLI العام `ng run` وسيطه (argument) الأول على شكل سلسلة نصية (string) للهدف بالصيغة التالية.

```shell

project:target[:configuration]

```

|               | التفاصيل                                                                                     |
| :------------ | :------------------------------------------------------------------------------------------- |
| project       | اسم مشروع Angular CLI الذي يرتبط به الهدف.                                                   |
| target        | إعدادات builder مسماة من قسم `architect` في ملف `angular.json`.                              |
| configuration | (اختياري) اسم تجاوز إعدادات محدد للهدف المعطى، كما هو معرَّف في ملف `angular.json`.          |

إذا كان الـ builder لديك يستدعي builder آخر، فقد تحتاج إلى قراءة سلسلة نصية للهدف ممرَّرة.
حلّل هذه السلسلة النصية إلى كائن (object) باستخدام الدالة المساعدة `targetFromTargetString()` من `@angular-devkit/architect`.

## بناء الـ builder {#building-the-builder}

يشير `implementation` في `builders.json` إلى `./dist/my-builder.js`، ولذلك يجب تصريف (compile) شيفرة TypeScript المصدرية إلى JavaScript قبل أن يتمكن الـ builder من العمل.
ثبّت `@angular-devkit/architect` و`@angular-devkit/core`، اللتين يستوردهما الـ builder، بوصفهما dependencies للـ builder، وثبّت `typescript` و`@types/node` بوصفهما development dependencies.

```shell

npm install @angular-devkit/architect @angular-devkit/core
npm install --save-dev typescript @types/node

```

ثم أضف ملف `tsconfig.json` يكتب المخرجات إلى `dist`، ويستثني ملفات الاختبار.

```json {header: "tsconfig.json"}
{
  "compilerOptions": {
    "target": "es2022",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "rootDir": "src",
    "types": ["node"]
  },
  "include": ["src/**/*.ts"],
  "exclude": ["src/**/*.spec.ts"]
}
```

ثم صرِّف الـ builder من داخل مجلده.

```shell

npx tsc

```

أعد تصريف الـ builder بعد كل تغيير.
إذا لم يكن `dist/my-builder.js` موجودًا، يفشل `ng run` بالخطأ `Cannot find module`.

## الجدولة والتشغيل {#schedule-and-run}

تشغّل أداة Architect الـ builders بشكل غير متزامن (asynchronous).
لاستدعاء builder، تجدول مهمة تُشغَّل عند اكتمال تحديد جميع الإعدادات.

لا تُنفَّذ الدالة (function) الخاصة بالـ builder إلا بعد أن يُرجع المجدول كائن التحكم `BuilderRun`.
وعادةً ما يجدول الـ CLI المهام باستدعاء الدالة `context.scheduleTarget()`، ثم يحدد خيارات المُدخلات باستخدام تعريف الهدف في ملف `angular.json`.

تحدد أداة Architect خيارات المُدخلات لهدف معيّن بأخذ كائن (object) الخيارات الافتراضية، ثم الكتابة فوقه بالقيم من الإعدادات، ثم الكتابة فوقه أيضًا بالقيم من كائن التجاوزات الممرَّر إلى `context.scheduleTarget()`.
وفي Angular CLI، يُبنى كائن التجاوزات من وسائط (argument) سطر الأوامر.

تُجري Architect التحقق (validation) من قيم الخيارات الناتجة وفق الـ schema الخاص بالـ builder.
وإذا كانت المُدخلات صالحة، تنشئ Architect السياق وتنفّذ الـ builder.

لمزيد من المعلومات، راجع [إعدادات الـ workspace](reference/configs/workspace-config).

HELPFUL: يمكنك أيضًا استدعاء builder مباشرةً من builder آخر أو من اختبار، باستدعاء `context.scheduleBuilder()`.
تمرّر كائن `options` إلى الدالة مباشرةً، ويجري التحقق من قيم هذه الخيارات وفق الـ schema الخاص بالـ builder دون أي تعديل إضافي.

الدالة `context.scheduleTarget()` هي وحدها التي تحدد الإعدادات والتجاوزات عبر ملف `angular.json`.

### إعدادات architect الافتراضية {#default-architect-configuration}

لننشئ ملف `angular.json` بسيطًا يضع إعدادات الأهداف في سياقها.

يمكنك نشر الـ builder على npm (راجع [نشر مكتبتك](tools/libraries/creating-libraries#publishing-your-library))، ثم تثبيته باستخدام الأمر التالي:

```shell

npm install @example/copy-file

```

لتجربة الـ builder دون نشره، راجع [استخدام builder غير منشور](#using-an-unpublished-builder).

إذا أنشأت مشروعًا جديدًا باستخدام `ng new builder-test`، فسيكون ملف `angular.json` المولَّد شبيهًا بهذا، مع إعدادات الـ builders الافتراضية فقط.

```json {header: "angular.json"}
{
  "projects": {
    "builder-test": {
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "outputPath": "dist/builder-test",
            "index": "src/index.html",
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json"
          },
          "configurations": {
            "production": {
              "optimization": true,
              "aot": true
            }
          }
        }
      }
    }
  }
}
```

### إضافة هدف {#adding-a-target}

أضف هدفًا جديدًا يشغّل الـ builder لدينا لنسخ ملف.
يطلب هذا الهدف من الـ builder نسخ الملف `package.json`.

- سنضيف قسم هدف جديدًا إلى الكائن `architect` في مشروعنا
- يستخدم الهدف المسمى `copy-package` الـ builder لدينا، `@example/copy-file:copy`. إذا لم يكن الـ builder منشورًا على npm، فراجع [استخدام builder غير منشور](#using-an-unpublished-builder).
- يوفّر كائن (object) الخيارات قيمًا افتراضية للمُدخلين اللذين عرّفتهما.
  - `source` - الملف الموجود الذي تنسخه.
  - `destination` - المسار الذي تريد النسخ إليه.

```json {header: "angular.json"}
{
  "projects": {
    "builder-test": {
      "architect": {
        "copy-package": {
          "builder": "@example/copy-file:copy",
          "options": {
            "source": "package.json",
            "destination": "package-copy.json"
          }
        }
        // Existing targets...
      }
    }
  }
}
```

### تشغيل الـ builder {#running-the-builder}

لتشغيل الـ builder لدينا بالإعدادات الافتراضية للهدف الجديد، استخدم أمر CLI التالي.

```shell

ng run builder-test:copy-package

```

ينسخ هذا الأمر الملف `package.json` إلى `package-copy.json`.

استخدم وسائط (argument) سطر الأوامر لتجاوز القيم الافتراضية المضبوطة.
على سبيل المثال، للتشغيل بقيمة مختلفة لـ `destination`، استخدم أمر CLI التالي.

```shell

ng run builder-test:copy-package --destination=package-other.json

```

ينسخ هذا الأمر الملف إلى `package-other.json` بدلًا من `package-copy.json`.
ولأنك لم تتجاوز الخيار _source_، فسيظل النسخ من الملف الافتراضي `package.json`.

### استخدام builder غير منشور {#using-an-unpublished-builder}

لا يلزمك نشر الـ builder لتجربته.
بعد [تصريفه](#building-the-builder)، يمكنك استخدامه من مجلد محلي بإحدى الطريقتين التاليتين.

#### الإشارة إلى مجلد الـ builder {#reference-the-folder-of-the-builder}

استخدم مسارًا نسبيًا (يبدأ بـ `./` أو `../`) من جذر الـ workspace إلى المجلد الذي يحتوي على `package.json` الخاص بالـ builder، بدلًا من اسم الـ package.
لـ builder في المجلد `my-builder`، يكون الهدف على هذا النحو.

```json {header: "angular.json"}
{
  "projects": {
    "builder-test": {
      "architect": {
        "copy-package": {
          "builder": "./my-builder:copy",
          "options": {
            "source": "package.json",
            "destination": "package-copy.json"
          }
        }
      }
    }
  }
}
```

#### تثبيت الـ builder من مجلده {#install-the-builder-from-its-folder}

ثبّته باستخدام `npm`، وأشر إليه باسم الـ package الخاص به كما لو كان منشورًا.

```shell

npm install --save-dev ./my-builder

```

يستخدم الهدف بعد ذلك `"builder": "@example/copy-file:copy"`، كما هو موضح في [إضافة هدف](#adding-a-target).

وفي الحالتين، شغّل الـ builder باستخدام `ng run builder-test:copy-package`.

## اختبار الـ builder {#testing-a-builder}

استخدم اختبارات التكامل (integration test) للـ builder، بحيث تستطيع استخدام مجدول Architect لإنشاء سياق، كما في هذا [المثال](https://github.com/mgechev/cli-builders-demo).
في مجلد مصدر الـ builder، أنشئ ملف اختبار جديدًا `my-builder.spec.ts`. ينشئ الاختبار نسخًا جديدة من `JsonSchemaRegistry` (للتحقق من الـ schema)، و`TestingArchitectHost` (تنفيذ لـ `ArchitectHost` داخل الذاكرة)، و`Architect`.

إليك مثالًا على اختبار يشغّل builder نسخ الملفات.
يستخدم الاختبار الـ builder لنسخ الملف `package.json`، ويتحقق من أن محتويات الملف المنسوخ مطابقة للملف المصدر.

<docs-code header="src/my-builder.spec.ts" path="adev/src/content/examples/cli-builder/src/my-builder.spec.ts"/>

HELPFUL: عند تشغيل هذا الاختبار في مستودعك، ستحتاج إلى الـ package [`ts-node`](https://github.com/TypeStrong/ts-node).
ويمكنك تجنّب ذلك بإعادة تسمية `my-builder.spec.ts` إلى `my-builder.spec.js`.

### وضع المراقبة {#watch-mode}

تعمل معظم الـ builders مرة واحدة ثم تُرجع نتيجتها. غير أن هذا السلوك لا يتوافق تمامًا مع builder يراقب التغييرات (مثل خادم التطوير على سبيل المثال).
تستطيع Architect دعم وضع المراقبة، لكن هناك بعض الأمور التي يجب الانتباه إليها.

- لاستخدام دالة معالج الـ builder (handler function) في وضع المراقبة، ينبغي أن تُرجع `Observable`.
  تعمل Architect subscribe في `Observable` إلى أن يكتمل، وقد تعيد استخدامه إذا جُدول الـ builder مرة أخرى بالوسائط (argument) نفسها.

- ينبغي أن يُصدر الـ builder دائمًا كائن `BuilderOutput` بعد كل تنفيذ.
  وبعد تنفيذه، يمكنه الدخول في وضع المراقبة، إلى أن يُطلقه حدث (event) خارجي.
  وإذا أطلقه حدث لإعادة التشغيل، فينبغي أن ينفّذ الـ builder الدالة `context.reportRunning()` لإبلاغ Architect بأنه يعمل من جديد.
  وهذا يمنع Architect من إيقاف الـ builder إذا كان هناك تشغيل آخر مجدول.

عندما يستدعي الـ builder `BuilderRun.stop()` للخروج من وضع المراقبة، تلغي Architect الـ subscription في `Observable` الخاص بالـ builder، وتستدعي منطق الإنهاء في الـ builder للتنظيف.
ويسمح هذا السلوك أيضًا بإيقاف عمليات البناء طويلة التشغيل وتنظيفها.

وعمومًا، إذا كان الـ builder لديك يراقب حدثًا خارجيًا، فينبغي أن تقسّم التشغيل إلى ثلاث مراحل.

| المراحل    | التفاصيل                                                                                                                                                                                                                                                  |
| :--------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| التشغيل    | المهمة التي يجري تنفيذها، مثل استدعاء مصرِّف (compiler). تنتهي هذه المرحلة عندما يفرغ المصرِّف من عمله ويُصدر الـ builder كائن `BuilderOutput`.                                                                                                                       |
| المراقبة   | بين تشغيلين، يُراقَب stream من الأحداث الخارجية. على سبيل المثال، راقب نظام الملفات لرصد أي تغييرات. تنتهي هذه المرحلة عندما يُعاد تشغيل المصرِّف، ويُستدعى `context.reportRunning()`.                                                                           |
| الاكتمال   | إما أن تكون المهمة قد اكتملت تمامًا، كمصرِّف يحتاج إلى العمل عددًا من المرات، أو أن تشغيل الـ builder قد أُوقف (باستخدام `BuilderRun.stop()`). تنفّذ Architect منطق الإنهاء وتلغي الـ subscription في `Observable` الخاص بالـ builder.                         |

## ملخص {#summary}

يوفّر الـ CLI Builder API وسيلة لتغيير سلوك Angular CLI باستخدام الـ builders لتنفيذ منطق مخصص.

- يمكن أن تكون الـ builders متزامنة (synchronous) أو غير متزامنة (asynchronous)، وأن تُنفَّذ مرة واحدة أو تراقب أحداثًا (event) خارجية، ويمكنها جدولة builders أو أهداف أخرى.
- للـ builders قيم خيارات افتراضية محددة في ملف الإعدادات `angular.json`، يمكن الكتابة فوقها بإعدادات بديلة للهدف، ثم الكتابة فوقها أيضًا بخيارات سطر الأوامر (flag)
- يوصي فريق Angular باستخدام اختبارات التكامل (integration test) لاختبار الـ Architect builders. استخدم اختبارات الوحدة (unit test) للتحقق (validation) من المنطق الذي ينفّذه الـ builder.
- إذا كان الـ builder لديك يُرجع `Observable`، فينبغي أن ينظّف الـ builder في منطق الإنهاء الخاص بكائن `Observable` ذاك.
