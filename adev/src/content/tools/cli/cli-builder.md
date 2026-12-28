# أدوات البناء في Angular CLI

ينفّذ عدد من أوامر Angular CLI عملية معقدة على شيفرتك، مثل بناء تطبيقك أو اختباره أو تشغيله على خادم.
تستخدم هذه الأوامر أداة داخلية تسمى Architect لتشغيل _أدوات بناء CLI_ (builders)، التي تستدعي بدورها أداة أخرى (أداة تحزيم (bundler)، أو مشغّل اختبارات، أو خادمًا) لإنجاز المهمة المطلوبة.
ويمكن لأدوات البناء المخصصة أن تنفّذ مهمة جديدة كليًا، أو أن تغيّر أداة الطرف الثالث التي يستخدمها أمر موجود.

يشرح هذا المستند كيف تتكامل أدوات بناء CLI مع ملف إعدادات مساحة العمل (workspace)، ويبيّن كيف يمكنك إنشاء أداة بناء خاصة بك.

HELPFUL: تجد شيفرة الأمثلة المستخدمة هنا في [مستودع GitHub](https://github.com/mgechev/cli-builders-demo) هذا.

## أدوات بناء CLI {#cli-builders}

تفوّض أداة Architect الداخلية العمل إلى دوال معالجة تسمى _أدوات البناء_.
تستقبل دالة معالج أداة البناء وسيطين:

| الوسيط    | النوع            |
| :-------- | :--------------- |
| `options` | `JSONObject`     |
| `context` | `BuilderContext` |

الفصل بين المسؤوليات هنا هو نفسه المتّبع في [مخططات التوليد (schematics)](tools/cli/schematics-authoring)، التي تُستخدم لأوامر CLI الأخرى التي تمس شيفرتك (مثل `ng generate`).

- يأتي الكائن `options` من خيارات مستخدم CLI وإعداداته، بينما توفّر واجهة CLI Builder API الكائن `context` تلقائيًا.
- إضافةً إلى معلومات السياق، يتيح الكائن `context` أيضًا الوصول إلى دالة للجدولة هي `context.scheduleTarget()`.
  ينفّذ المجدول دالة معالج أداة البناء بإعدادات هدف (target) معيّنة.

يمكن أن تكون دالة معالج أداة البناء متزامنة (تُرجع قيمة)، أو غير متزامنة (تُرجع `Promise`)، أو أن تراقب وتُرجع عدة قيم (تُرجع `Observable`).
يجب أن تكون القيم المُرجعة دائمًا من النوع `BuilderOutput`.
يحتوي هذا الكائن على حقل منطقي `success` وحقل اختياري `error` يمكن أن يتضمن رسالة خطأ.

يوفّر Angular بعض أدوات البناء التي يستخدمها CLI لأوامر مثل `ng build` و`ng test`.
يمكنك العثور على إعدادات الأهداف الافتراضية لهذه الأدوات وغيرها من أدوات بناء CLI المدمجة، وضبطها، في قسم "architect" من [ملف إعدادات مساحة العمل](reference/configs/workspace-config)، وهو `angular.json`.
كما يمكنك توسيع Angular وتخصيصه بإنشاء أدوات بناء خاصة بك، تستطيع تشغيلها مباشرةً باستخدام [أمر `ng run` في CLI](cli/run).

### بنية مشروع أداة البناء {#builder-project-structure}

توجد أداة البناء في مجلد "مشروع" تشبه بنيته مساحة عمل Angular، مع ملفات إعدادات عامة في المستوى الأعلى، وإعدادات أكثر تحديدًا في مجلد مصدر يحتوي على ملفات الشيفرة التي تعرّف السلوك.
على سبيل المثال، قد يحتوي مجلدك `my-builder` على الملفات التالية.

| الملفات                  | الغرض                                                                                                      |
| :----------------------- | :--------------------------------------------------------------------------------------------------------- |
| `src/my-builder.ts`      | الملف المصدري الرئيسي لتعريف أداة البناء.                                                                  |
| `src/my-builder.spec.ts` | الملف المصدري للاختبارات.                                                                                  |
| `src/schema.json`        | تعريف خيارات مُدخلات أداة البناء.                                                                          |
| `builders.json`          | تعريف أدوات البناء.                                                                                        |
| `package.json`           | التبعيات. راجع [https://docs.npmjs.com/files/package.json](https://docs.npmjs.com/files/package.json).      |
| `tsconfig.json`          | [إعدادات TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html).                     |

يمكن نشر أدوات البناء على `npm`، راجع [نشر مكتبتك](tools/libraries/creating-libraries).

## إنشاء أداة بناء {#creating-a-builder}

على سبيل المثال، أنشئ أداة بناء تنسخ ملفًا إلى موقع جديد.
لإنشاء أداة بناء، استخدم دالة `createBuilder()` من CLI Builder، وأرجع كائنًا من النوع `Promise<BuilderOutput>`.

<docs-code header="src/my-builder.ts (هيكل أداة البناء)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="builder-skeleton"/>

لنُضِف الآن بعض المنطق إليها.
تستخرج الشيفرة التالية مساري الملف المصدر والملف الوجهة من خيارات المستخدم، وتنسخ الملف من المصدر إلى الوجهة \(باستخدام [نسخة Promise من دالة Node.js المدمجة `copyFile()`](https://nodejs.org/api/fs.html#fs_fspromises_copyfile_src_dest_mode)\).
وإذا فشلت عملية النسخ، تُرجع خطأً مع رسالة عن المشكلة الكامنة.

<docs-code header="src/my-builder.ts (أداة البناء)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="builder"/>

### التعامل مع المخرجات {#handling-output}

افتراضيًا، لا تطبع `copyFile()` أي شيء في المخرج القياسي للعملية أو مخرج الأخطاء.
وإذا حدث خطأ، فقد يصعب فهم ما كانت أداة البناء تحاول فعله بالضبط عند وقوع المشكلة.
أضف سياقًا إضافيًا بتسجيل معلومات إضافية باستخدام واجهة `Logger`.
ويسمح ذلك أيضًا بتنفيذ أداة البناء نفسها في عملية منفصلة، حتى لو كان المخرج القياسي ومخرج الأخطاء معطّلين.

يمكنك الحصول على نسخة (instance) من `Logger` من السياق.

<docs-code header="src/my-builder.ts (التعامل مع المخرجات)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="handling-output"/>

### الإبلاغ عن التقدم والحالة {#progress-and-status-reporting}

تتضمن واجهة CLI Builder API أدوات للإبلاغ عن التقدم والحالة، ويمكنها أن تقدّم تلميحات لبعض الدوال والواجهات.

للإبلاغ عن التقدم، استخدم الدالة `context.reportProgress()`، التي تستقبل وسائط هي قيمة حالية، وقيمة إجمالية اختيارية، ونص الحالة.
يمكن أن يكون الإجمالي أي رقم. فعلى سبيل المثال، إذا كنت تعرف عدد الملفات التي عليك معالجتها، فيمكن أن يكون الإجمالي عدد الملفات، والقيمة الحالية عدد ما عولج منها حتى الآن.
يبقى نص الحالة دون تغيير ما لم تمرّر قيمة نصية جديدة.

في مثالنا، إما أن تكون عملية النسخ قد انتهت أو ما تزال قيد التنفيذ، ولذلك لا حاجة إلى تقرير عن التقدم، لكن يمكنك الإبلاغ عن الحالة كي تعرف أداة البناء الأم التي استدعت أداتنا ما يجري.
استخدم الدالة `context.reportStatus()` لتوليد نص حالة بأي طول.

HELPFUL: لا يوجد ما يضمن عرض النص الطويل كاملًا؛ فقد يُقتطع ليلائم واجهة المستخدم التي تعرضه.

مرّر نصًا فارغًا لإزالة الحالة.

<docs-code header="src/my-builder.ts (الإبلاغ عن التقدم)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="progress-reporting"/>

## مُدخلات أداة البناء {#builder-input}

يمكنك استدعاء أداة البناء بشكل غير مباشر عبر أمر CLI مثل `ng build`، أو مباشرةً باستخدام أمر `ng run` في Angular CLI.
وفي كلتا الحالتين، يجب أن تقدّم المُدخلات المطلوبة، لكن يمكنك ترك المُدخلات الأخرى تأخذ قيمها الافتراضية المضبوطة مسبقًا من أجل _هدف_ معيّن، أو المحددة بواسطة [إعدادات](tools/cli/environments)، أو المعيّنة في سطر الأوامر.

### التحقق من المُدخلات {#input-validation}

تعرّف مُدخلات أداة البناء في بنية JSON (schema) مرتبطة بتلك الأداة.
وعلى غرار مخططات التوليد، تجمع أداة Architect قيم المُدخلات بعد تحديدها في كائن `options`، وتتحقق من أنواعها وفق بنية JSON قبل تمريرها إلى دالة أداة البناء.

في مثال أداة البناء لدينا، ينبغي أن يكون `options` كائنًا من النوع `JsonObject` بمفتاحين:
`source` و`destination`، وكل منهما نص.

يمكنك تقديم بنية JSON التالية للتحقق من نوع هاتين القيمتين.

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

HELPFUL: القيمة `$schema` معرِّف وليست رابطًا، ولا يتعرف عليها Angular CLI إلا مع `http`. يؤدي استخدام `https` إلى فشل أداة البناء بخطأ عند تحميل بنية JSON.

HELPFUL: هذا مثال مبسّط، لكن استخدام بنية JSON للتحقق يمكن أن يكون قويًا جدًا.
لمزيد من المعلومات، راجع [موقع JSON Schema](https://json-schema.org).

لربط تنفيذ أداة البناء لدينا ببنيتها (schema) واسمها، عليك إنشاء ملف _تعريف لأداة البناء_، ويمكنك الإشارة إليه في `package.json`.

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

في ملف `package.json`، أضف المفتاح `builders` الذي يخبر أداة Architect بمكان ملف تعريف أداة البناء.

```json {header: "package.json"}
{
  "name": "@example/copy-file",
  "version": "1.0.0",
  "description": "Builder for copying files",
  "builders": "builders.json"
}
```

الاسم الرسمي لأداة البناء لدينا الآن هو `@example/copy-file:copy`.
الجزء الأول منه هو اسم الحزمة، والجزء الثاني هو اسم أداة البناء كما هو محدد في ملف `builders.json`.

يمكن الوصول إلى هاتين القيمتين عبر `options.source` و`options.destination`.

<docs-code header="src/my-builder.ts (الإبلاغ عن الحالة)" path="adev/src/content/examples/cli-builder/src/my-builder.ts" region="report-status"/>

### إعدادات الهدف {#target-configuration}

يجب أن يكون لأداة البناء هدف معرَّف يربطها بإعدادات مُدخلات محددة وبمشروع.

تُعرَّف الأهداف في [ملف إعدادات CLI](reference/configs/workspace-config)، وهو `angular.json`.
يحدد الهدف أداة البناء المطلوب استخدامها، وإعدادات خياراتها الافتراضية، وإعدادات بديلة مسماة.
وتستخدم أداة Architect في Angular CLI تعريف الهدف لتحديد خيارات المُدخلات في كل تشغيل.

يحتوي ملف `angular.json` على قسم لكل مشروع، ويضبط قسم "architect" في كل مشروع أهداف أدوات البناء التي تستخدمها أوامر CLI مثل 'build' و'test' و'serve'.
فافتراضيًا، على سبيل المثال، يشغّل الأمر `ng build` أداة البناء `@angular/build:application` لتنفيذ مهمة البناء، ويمرّر إليها قيم الخيارات الافتراضية المحددة للهدف `build` في `angular.json`.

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

يمرّر الأمر إلى أداة البناء مجموعة الخيارات الافتراضية المحددة في قسم "options".
وإذا مرّرت الراية `--configuration=production`، فإنه يستخدم قيم التجاوز المحددة في إعدادات `production`.
ويمكنك تحديد تجاوزات إضافية للخيارات كلًا على حدة في سطر الأوامر.

#### نصوص الأهداف {#target-strings}

يأخذ أمر CLI العام `ng run` وسيطه الأول على شكل نص هدف بالصيغة التالية.

```shell

project:target[:configuration]

```

|               | التفاصيل                                                                                     |
| :------------ | :------------------------------------------------------------------------------------------- |
| project       | اسم مشروع Angular CLI الذي يرتبط به الهدف.                                                   |
| target        | إعدادات أداة بناء مسماة من قسم `architect` في ملف `angular.json`.                            |
| configuration | (اختياري) اسم تجاوز إعدادات محدد للهدف المعطى، كما هو معرَّف في ملف `angular.json`.          |

إذا كانت أداة البناء لديك تستدعي أداة بناء أخرى، فقد تحتاج إلى قراءة نص هدف ممرَّر.
حلّل هذا النص إلى كائن باستخدام الدالة المساعدة `targetFromTargetString()` من `@angular-devkit/architect`.

## بناء أداة البناء {#building-the-builder}

يشير `implementation` في `builders.json` إلى `./dist/my-builder.js`، ولذلك يجب تصريف (compile) شيفرة TypeScript المصدرية إلى JavaScript قبل أن تتمكن أداة البناء من العمل.
ثبّت `@angular-devkit/architect` و`@angular-devkit/core`، اللتين تستوردهما أداة البناء، تبعياتٍ لها، وثبّت `typescript` و`@types/node` تبعياتِ تطوير.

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

ثم صرِّف أداة البناء من داخل مجلدها.

```shell

npx tsc

```

أعد تصريف أداة البناء بعد كل تغيير.
إذا لم يكن `dist/my-builder.js` موجودًا، يفشل `ng run` بالخطأ `Cannot find module`.

## الجدولة والتشغيل {#schedule-and-run}

تشغّل أداة Architect أدوات البناء بشكل غير متزامن.
لاستدعاء أداة بناء، تجدول مهمة تُشغَّل عند اكتمال تحديد جميع الإعدادات.

لا تُنفَّذ دالة أداة البناء إلا بعد أن يُرجع المجدول كائن التحكم `BuilderRun`.
وعادةً ما يجدول CLI المهام باستدعاء الدالة `context.scheduleTarget()`، ثم يحدد خيارات المُدخلات باستخدام تعريف الهدف في ملف `angular.json`.

تحدد أداة Architect خيارات المُدخلات لهدف معيّن بأخذ كائن الخيارات الافتراضية، ثم الكتابة فوقه بالقيم من الإعدادات، ثم الكتابة فوقه أيضًا بالقيم من كائن التجاوزات الممرَّر إلى `context.scheduleTarget()`.
وفي Angular CLI، يُبنى كائن التجاوزات من وسائط سطر الأوامر.

تتحقق Architect من قيم الخيارات الناتجة وفق بنية JSON الخاصة بأداة البناء.
وإذا كانت المُدخلات صالحة، تنشئ Architect السياق وتنفّذ أداة البناء.

لمزيد من المعلومات، راجع [إعدادات مساحة العمل](reference/configs/workspace-config).

HELPFUL: يمكنك أيضًا استدعاء أداة بناء مباشرةً من أداة بناء أخرى أو من اختبار، باستدعاء `context.scheduleBuilder()`.
تمرّر كائن `options` إلى الدالة مباشرةً، ويجري التحقق من قيم هذه الخيارات وفق بنية JSON الخاصة بأداة البناء دون أي تعديل إضافي.

الدالة `context.scheduleTarget()` هي وحدها التي تحدد الإعدادات والتجاوزات عبر ملف `angular.json`.

### إعدادات architect الافتراضية {#default-architect-configuration}

لننشئ ملف `angular.json` بسيطًا يضع إعدادات الأهداف في سياقها.

يمكنك نشر أداة البناء على npm (راجع [نشر مكتبتك](tools/libraries/creating-libraries#publishing-your-library))، ثم تثبيتها باستخدام الأمر التالي:

```shell

npm install @example/copy-file

```

لتجربة أداة البناء دون نشرها، راجع [استخدام أداة بناء غير منشورة](#using-an-unpublished-builder).

إذا أنشأت مشروعًا جديدًا باستخدام `ng new builder-test`، فسيكون ملف `angular.json` المولَّد شبيهًا بهذا، مع إعدادات أدوات البناء الافتراضية فقط.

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

أضف هدفًا جديدًا يشغّل أداة البناء لدينا لنسخ ملف.
يطلب هذا الهدف من أداة البناء نسخ الملف `package.json`.

- سنضيف قسم هدف جديدًا إلى الكائن `architect` في مشروعنا
- يستخدم الهدف المسمى `copy-package` أداة البناء لدينا، `@example/copy-file:copy`. إذا لم تكن أداة البناء منشورة على npm، فراجع [استخدام أداة بناء غير منشورة](#using-an-unpublished-builder).
- يوفّر كائن الخيارات قيمًا افتراضية للمُدخلين اللذين عرّفتهما.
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

### تشغيل أداة البناء {#running-the-builder}

لتشغيل أداة البناء لدينا بالإعدادات الافتراضية للهدف الجديد، استخدم أمر CLI التالي.

```shell

ng run builder-test:copy-package

```

ينسخ هذا الأمر الملف `package.json` إلى `package-copy.json`.

استخدم وسائط سطر الأوامر لتجاوز القيم الافتراضية المضبوطة.
على سبيل المثال، للتشغيل بقيمة مختلفة لـ `destination`، استخدم أمر CLI التالي.

```shell

ng run builder-test:copy-package --destination=package-other.json

```

ينسخ هذا الأمر الملف إلى `package-other.json` بدلًا من `package-copy.json`.
ولأنك لم تتجاوز الخيار _source_، فسيظل النسخ من الملف الافتراضي `package.json`.

### استخدام أداة بناء غير منشورة {#using-an-unpublished-builder}

لا يلزمك نشر أداة البناء لتجربتها.
بعد [تصريفها](#building-the-builder)، يمكنك استخدامها من مجلد محلي بإحدى الطريقتين التاليتين.

#### الإشارة إلى مجلد أداة البناء {#reference-the-folder-of-the-builder}

استخدم مسارًا نسبيًا (يبدأ بـ `./` أو `../`) من جذر مساحة العمل إلى المجلد الذي يحتوي على `package.json` الخاص بأداة البناء، بدلًا من اسم الحزمة.
لأداة بناء في المجلد `my-builder`، يكون الهدف على هذا النحو.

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

#### تثبيت أداة البناء من مجلدها {#install-the-builder-from-its-folder}

ثبّتها باستخدام `npm`، وأشر إليها باسم حزمتها كما لو كانت منشورة.

```shell

npm install --save-dev ./my-builder

```

يستخدم الهدف بعد ذلك `"builder": "@example/copy-file:copy"`، كما هو موضح في [إضافة هدف](#adding-a-target).

وفي الحالتين، شغّل أداة البناء باستخدام `ng run builder-test:copy-package`.

## اختبار أداة البناء {#testing-a-builder}

استخدم اختبارات التكامل لأداة البناء، بحيث تستطيع استخدام مجدول Architect لإنشاء سياق، كما في هذا [المثال](https://github.com/mgechev/cli-builders-demo).
في مجلد مصدر أداة البناء، أنشئ ملف اختبار جديدًا `my-builder.spec.ts`. ينشئ الاختبار نسخًا جديدة من `JsonSchemaRegistry` (للتحقق من بنية JSON)، و`TestingArchitectHost` (تنفيذ لـ `ArchitectHost` داخل الذاكرة)، و`Architect`.

إليك مثالًا على اختبار يشغّل أداة بناء نسخ الملفات.
يستخدم الاختبار أداة البناء لنسخ الملف `package.json`، ويتحقق من أن محتويات الملف المنسوخ مطابقة للملف المصدر.

<docs-code header="src/my-builder.spec.ts" path="adev/src/content/examples/cli-builder/src/my-builder.spec.ts"/>

HELPFUL: عند تشغيل هذا الاختبار في مستودعك، ستحتاج إلى الحزمة [`ts-node`](https://github.com/TypeStrong/ts-node).
ويمكنك تجنّب ذلك بإعادة تسمية `my-builder.spec.ts` إلى `my-builder.spec.js`.

### وضع المراقبة {#watch-mode}

تعمل معظم أدوات البناء مرة واحدة ثم تُرجع نتيجتها. غير أن هذا السلوك لا يتوافق تمامًا مع أداة بناء تراقب التغييرات (مثل خادم التطوير على سبيل المثال).
تستطيع Architect دعم وضع المراقبة، لكن هناك بعض الأمور التي يجب الانتباه إليها.

- لاستخدام دالة معالج أداة البناء في وضع المراقبة، ينبغي أن تُرجع `Observable`.
  تشترك Architect في `Observable` إلى أن يكتمل، وقد تعيد استخدامه إذا جُدولت أداة البناء مرة أخرى بالوسائط نفسها.

- ينبغي أن تُصدر أداة البناء دائمًا كائن `BuilderOutput` بعد كل تنفيذ.
  وبعد تنفيذها، يمكنها الدخول في وضع المراقبة، إلى أن يحفّزها حدث خارجي.
  وإذا حفّزها حدث لإعادة التشغيل، فينبغي أن تنفّذ أداة البناء الدالة `context.reportRunning()` لإبلاغ Architect بأنها تعمل من جديد.
  وهذا يمنع Architect من إيقاف أداة البناء إذا كان هناك تشغيل آخر مجدول.

عندما تستدعي أداة البناء `BuilderRun.stop()` للخروج من وضع المراقبة، تلغي Architect اشتراكها في `Observable` الخاص بأداة البناء، وتستدعي منطق الإنهاء في الأداة للتنظيف.
ويسمح هذا السلوك أيضًا بإيقاف عمليات البناء طويلة التشغيل وتنظيفها.

وعمومًا، إذا كانت أداة البناء لديك تراقب حدثًا خارجيًا، فينبغي أن تقسّم التشغيل إلى ثلاث مراحل.

| المراحل    | التفاصيل                                                                                                                                                                                                                                                  |
| :--------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| التشغيل    | المهمة التي يجري تنفيذها، مثل استدعاء مصرِّف (compiler). تنتهي هذه المرحلة عندما يفرغ المصرِّف من عمله وتُصدر أداة البناء كائن `BuilderOutput`.                                                                                                                       |
| المراقبة   | بين تشغيلين، تُراقَب سلسلة أحداث خارجية. على سبيل المثال، راقب نظام الملفات لرصد أي تغييرات. تنتهي هذه المرحلة عندما يُعاد تشغيل المصرِّف، ويُستدعى `context.reportRunning()`.                                                                           |
| الاكتمال   | إما أن تكون المهمة قد اكتملت تمامًا، كمصرِّف يحتاج إلى العمل عددًا من المرات، أو أن تشغيل أداة البناء قد أُوقف (باستخدام `BuilderRun.stop()`). تنفّذ Architect منطق الإنهاء وتلغي اشتراكها في `Observable` الخاص بأداة البناء.                         |

## ملخص {#summary}

توفّر واجهة CLI Builder API وسيلة لتغيير سلوك Angular CLI باستخدام أدوات البناء لتنفيذ منطق مخصص.

- يمكن أن تكون أدوات البناء متزامنة أو غير متزامنة، وأن تُنفَّذ مرة واحدة أو تراقب أحداثًا خارجية، ويمكنها جدولة أدوات بناء أو أهداف أخرى.
- لأدوات البناء قيم خيارات افتراضية محددة في ملف الإعدادات `angular.json`، يمكن الكتابة فوقها بإعدادات بديلة للهدف، ثم الكتابة فوقها أيضًا برايات سطر الأوامر
- يوصي فريق Angular باستخدام اختبارات التكامل لاختبار أدوات بناء Architect. استخدم اختبارات الوحدة للتحقق من المنطق الذي تنفّذه أداة البناء.
- إذا كانت أداة البناء لديك تُرجع `Observable`، فينبغي أن تنظّف أداة البناء في منطق الإنهاء الخاص بكائن `Observable` ذاك.
