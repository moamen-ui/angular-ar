# تأليف الـ schematics

يمكنك إنشاء الـ schematics الخاصة بك للعمل على مشاريع Angular.
وعادةً ما يحزّم مطورو المكتبات الـ schematics مع مكتباتهم لدمجها مع Angular CLI.
ويمكنك أيضًا إنشاء schematics مستقلة للتعامل مع الملفات والبُنى في تطبيقات Angular، وذلك لتخصيصها لبيئة التطوير لديك وجعلها متوافقة مع معاييرك وقيودك.
ويمكن ربط الـ schematics في سلسلة، بحيث تشغّل schematics أخرى لتنفيذ عمليات معقدة.

التعامل مع الشيفرة في أي تطبيق قد يكون بالغ القوة، وبالقدر نفسه بالغ الخطورة.
فمثلًا، يُعدّ إنشاء ملف موجود بالفعل خطأً، ولو طُبّق فورًا لأدى إلى التخلص من كل التغييرات الأخرى المطبقة حتى تلك اللحظة.
تحمي أدوات Angular Schematics من الـ side effects والأخطاء بإنشاء نظام ملفات افتراضي.
يصف الـ schematic سلسلة من التحويلات التي يمكن تطبيقها على نظام الملفات الافتراضي.
وعند تشغيل schematic، تُسجَّل التحويلات في الذاكرة، ولا تُطبَّق على نظام الملفات الحقيقي إلا بعد التأكد من صحتها.

## مفاهيم الـ schematics {#schematics-concepts}

يعرّف الـ API العام للـ schematics أصنافًا (class) تمثل المفاهيم الأساسية.

- يُمثَّل نظام الملفات الافتراضي بـ `Tree`.
  تحتوي بنية البيانات `Tree` على جزأين: _قاعدة_ \(مجموعة من الملفات الموجودة بالفعل\)، ثم _منطقة تجهيز_ \(قائمة بالتغييرات المراد تطبيقها على القاعدة\).
  وعند إجراء تعديلات، فإنك لا تغيّر القاعدة فعليًا، بل تضيف تلك التعديلات إلى منطقة التجهيز.

- يعرّف الكائن `Rule` دالة (function) تأخذ `Tree`، وتطبّق التحويلات، وتعيد `Tree` جديدة.
  ويعرّف الملف الرئيسي للـ schematic، `index.ts`، مجموعة من القواعد التي تنفّذ منطق الـ schematic.

- يُمثَّل التحويل بـ `Action`.
  وهناك أربعة أنواع من الإجراءات: `Create` و`Rename` و`Overwrite` و`Delete`.

- يعمل كل schematic ضمن سياق، يمثّله الكائن `SchematicContext`.

يوفر كائن (object) السياق الممرَّر إلى القاعدة وصولًا إلى الدوال المساعدة والـ metadata الذي قد يحتاج الـ schematic إلى العمل معها، ومنها API خاص بالتسجيل يساعد في تصحيح الأخطاء.
ويعرّف السياق أيضًا _استراتيجية دمج_ تحدد كيفية دمج التغييرات من الشجرة (tree) المجهَّزة في الشجرة الأساسية.
ويمكن قبول التغيير أو تجاهله أو إطلاق استثناء بسببه.

### تعريف القواعد والإجراءات {#defining-rules-and-actions}

عندما تنشئ schematic فارغًا جديدًا باستخدام [Schematics CLI](#schematics-cli)، تكون دالة (function) الدخول المولَّدة _rule factory_.
ويعرّف الكائن `RuleFactory` دالة عالية الرتبة تنشئ `Rule`.

```ts {header: "index.ts"}
import {Rule, SchematicContext, Tree} from '@angular-devkit/schematics';

// You don't have to export the function as default.
// You can also have more than one rule factory per file.
export function helloWorld(_options: any): Rule {
  return (tree: Tree, _context: SchematicContext) => {
    return tree;
  };
}
```

يمكن لقواعدك إجراء تغييرات على مشاريعك باستدعاء أدوات خارجية وتنفيذ منطق.
فأنت تحتاج مثلًا إلى قاعدة تحدد كيفية دمج الـ template الموجود في الـ schematic ضمن المشروع المضيف.

ويمكن للقواعد الاستفادة من الأدوات المساعدة المتوفرة في الـ package `@schematics/angular`.
ابحث عن الدوال المساعدة للعمل مع الـ modules، والـ dependencies، وTypeScript، وAST، وJSON، والـ workspaces والمشاريع في Angular CLI، وغير ذلك.

```ts {header: "index.ts"}
import {
  JsonAstObject,
  JsonObject,
  JsonValue,
  Path,
  normalize,
  parseJsonAst,
  strings,
} from '@angular-devkit/core';
```

### تعريف خيارات المُدخلات باستخدام الـ schema والواجهات {#defining-input-options-with-a-schema-and-interfaces}

يمكن للقواعد جمع قيم الخيارات من المستدعي وحقنها في الـ templates.
وتُعرَّف الخيارات المتاحة لقواعدك، مع قيمها المسموح بها وقيمها الافتراضية، في ملف الـ JSON schema الخاص بالـ schematic، وهو `<schematic>/schema.json`.
عرّف أنواع البيانات المتغيرة أو التعدادية للـ schema باستخدام واجهات (interface) TypeScript.

يعرّف الـ schema أنواع المتغيرات (variable) المستخدمة في الـ schematic وقيمها الافتراضية.
فمثلًا، قد يكون للـ schematic المفترَض "Hello World" الـ schema التالي.

```json {header: "schema.json"}
{
  "properties": {
    "name": {
      "type": "string",
      "minLength": 1,
      "default": "world"
    },
    "useColor": {
      "type": "boolean"
    }
  }
}
```

اطّلع على أمثلة لملفات الـ schema الخاصة بـ schematics أوامر Angular CLI في [`@schematics/angular`](https://github.com/angular/angular-cli/blob/main/packages/schematics/angular/application/schema.json).

### المطالبات في الـ schematics {#schematic-prompts}

تضيف _المطالبات_ (prompts) تفاعل المستخدم إلى تنفيذ الـ schematic.
اضبط خيارات الـ schematic لعرض سؤال قابل للتخصيص على المستخدم.
وتُعرض المطالبات قبل تنفيذ الـ schematic، ثم يستخدم الـ schematic الإجابة بوصفها قيمة الخيار.
ويتيح ذلك للمستخدمين توجيه عمل الـ schematic دون الحاجة إلى معرفة متعمقة بكامل طيف الخيارات المتاحة.

فقد يسأل الـ schematic "Hello World" المستخدم عن اسمه مثلًا، ويعرض ذلك الاسم بدلًا من الاسم الافتراضي "world".
ولتعريف مطالبة كهذه، أضف الخاصية `x-prompt` إلى الـ schema الخاص بالمتغير `name`.

وبالمثل، يمكنك إضافة مطالبة تتيح للمستخدم أن يقرر ما إذا كان الـ schematic سيستخدم الألوان عند تنفيذ إجراء التحية.
ويكون الـ schema الذي يتضمن المطالبتين على النحو التالي.

```json {header: "schema.json"}
{
  "properties": {
    "name": {
      "type": "string",
      "minLength": 1,
      "default": "world",
      "x-prompt": "What is your name?"
    },
    "useColor": {
      "type": "boolean",
      "x-prompt": "Would you like the response in color?"
    }
  }
}
```

#### الصياغة المختصرة للمطالبات {#prompt-short-form-syntax}

تستخدم هذه الأمثلة صياغة (syntax) مختصرة للمطالبات (prompt)، لا تقدّم سوى نص السؤال.
وفي معظم الحالات، يكون هذا كل ما هو مطلوب.
لكن لاحظ أن المطالبتين تتوقعان نوعين مختلفين من المُدخلات.
فعند استخدام الصياغة المختصرة، يُختار النوع الأنسب تلقائيًا بناءً على الـ schema الخاص بالخاصية (property).
في المثال، تستخدم مطالبة `name` النوع `input` لأنها خاصية نصية.
أما مطالبة `useColor` فتستخدم النوع `confirmation` لأنها خاصية منطقية (Boolean).
وفي هذه الحالة، تقابل "yes" القيمة `true` وتقابل "no" القيمة `false`.

هناك ثلاثة أنواع مُدخلات مدعومة.

| نوع المُدخل  | التفاصيل                                             |
| :----------- | :--------------------------------------------------- |
| confirmation | سؤال إجابته نعم أو لا؛ وهو مثالي للخيارات المنطقية.  |
| input        | إدخال نصي؛ وهو مثالي للخيارات النصية أو العددية.     |
| list         | مجموعة محددة مسبقًا من القيم المسموح بها.            |

في الصياغة المختصرة، يُستنتج النوع من نوع الخاصية وقيودها.

| الـ schema الخاص بالخاصية | نوع المطالبة                                     |
| :------------------------ | :----------------------------------------------- |
| "type": "boolean"         | confirmation \("yes"=`true`, "no"=`false`\)      |
| "type": "string"          | input                                            |
| "type": "number"          | input \(لا تُقبل إلا الأرقام الصالحة\)           |
| "type": "integer"         | input \(لا تُقبل إلا الأرقام الصالحة\)           |
| "enum": […]               | list \(تصبح عناصر التعداد خيارات في القائمة\)    |

في المثال التالي، تأخذ الخاصية قيمة تعدادية، ولذلك يختار الـ schematic تلقائيًا نوع القائمة، وينشئ قائمة من القيم الممكنة.

```json {header: "schema.json"}
{
  "style": {
    "description": "The file extension or preprocessor to use for style files.",
    "type": "string",
    "default": "css",
    "enum": ["css", "scss", "sass", "less", "styl"],
    "x-prompt": "Which stylesheet format would you like to use?"
  }
}
```

تتحقق بيئة تشغيل المطالبات تلقائيًا من الإجابة المقدَّمة وفق القيود المحددة في الـ JSON schema.
وإذا لم تكن القيمة مقبولة، يُطلب من المستخدم إدخال قيمة جديدة.
ويضمن ذلك أن أي قيم تُمرَّر إلى الـ schematic تستوفي توقعات تنفيذ الـ schematic، فلا تحتاج إلى إضافة فحوصات إضافية داخل شيفرة الـ schematic.

#### الصياغة الطويلة للمطالبات {#prompt-long-form-syntax}

تدعم صياغة (syntax) الحقل `x-prompt` صياغة طويلة للحالات التي تحتاج فيها إلى تخصيص إضافي وتحكم أكبر في المطالبة (prompt).
وفي هذه الصياغة، تكون قيمة الحقل `x-prompt` كائنًا (object) JSON ذا حقول فرعية تخصّص سلوك المطالبة.

| الحقل   | قيمة البيانات                                                           |
| :------ | :---------------------------------------------------------------------- |
| type    | `confirmation` أو `input` أو `list` \(يُختار تلقائيًا في الصياغة المختصرة\) |
| message | نص \(مطلوب\)                                                             |
| items   | نص و/أو كائن من زوج label/value \(صالح فقط مع النوع `list`\)             |

المثال التالي للصياغة الطويلة مأخوذ من الـ JSON schema الخاص بالـ schematic الذي يستخدمه الـ CLI [لتوليد التطبيقات](https://github.com/angular/angular-cli/blob/ba8a6ea59983bb52a6f1e66d105c5a77517f062e/packages/schematics/angular/application/schema.json#L56).
وهو يعرّف المطالبة التي تتيح للمستخدمين اختيار المعالج المسبق للأنماط الذي يريدون استخدامه في التطبيق الجاري إنشاؤه.
وباستخدام الصياغة الطويلة، يمكن للـ schematic توفير تنسيق أكثر صراحةً لخيارات القائمة.

```json {header: "schema.json"}
{
  "style": {
    "description": "The file extension or preprocessor to use for style files.",
    "type": "string",
    "default": "css",
    "enum": ["css", "scss", "sass", "less"],
    "x-prompt": {
      "message": "Which stylesheet format would you like to use?",
      "type": "list",
      "items": [
        {"value": "css", "label": "CSS"},
        {"value": "scss", "label": "SCSS [ https://sass-lang.com/documentation/syntax#scss ]"},
        {
          "value": "sass",
          "label": "Sass [ https://sass-lang.com/documentation/syntax#the-indented-syntax ]"
        },
        {"value": "less", "label": "Less [ https://lesscss.org/ ]"}
      ]
    }
  }
}
```

#### الـ schema الخاص بـ x-prompt {#x-prompt-schema}

يدعم الـ JSON schema الذي يعرّف خيارات الـ schematic امتدادات تتيح التعريف التصريحي (declarative) للمطالبات (prompt) وسلوك كل منها.
ولا يلزم أي منطق إضافي أو تغييرات في شيفرة الـ schematic لدعم المطالبات.
والـ JSON schema التالي وصف كامل للصياغة (syntax) الطويلة للحقل `x-prompt`.

```json {header: "x-prompt schema"}
{
  "oneOf": [
    {
      "type": "string"
    },
    {
      "type": "object",
      "properties": {
        "type": {
          "type": "string"
        },
        "message": {
          "type": "string"
        },
        "items": {
          "type": "array",
          "items": {
            "oneOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "label": {
                    "type": "string"
                  },
                  "value": {}
                },
                "required": ["value"]
              }
            ]
          }
        }
      },
      "required": ["message"]
    }
  ]
}
```

## Schematics CLI

تأتي الـ schematics مع أداة سطر أوامر خاصة بها.
ثبّت أداة سطر الأوامر Schematics تثبيتًا عامًّا:

```shell

npm install -g @angular-devkit/schematics-cli

```

يثبّت هذا الأمر الملف التنفيذي `schematics`، الذي يمكنك استخدامه لإنشاء مجموعة schematics (collection) جديدة في مجلد مشروع خاص بها، أو إضافة schematic جديد إلى مجموعة موجودة، أو توسيع schematic موجود.

في الأقسام التالية، ستنشئ مجموعة schematics جديدة باستخدام CLI، للتعرف على الملفات وبنيتها وبعض المفاهيم الأساسية.

غير أن الاستخدام الأكثر شيوعًا للـ schematics هو دمج مكتبة Angular مع Angular CLI.
ويتم ذلك بإنشاء ملفات الـ schematic مباشرةً داخل مشروع المكتبة في الـ workspace الخاص بـ Angular، دون استخدام Schematics CLI.
راجع [الـ schematics للمكتبات](tools/cli/schematics-for-libraries).

### إنشاء مجموعة schematics {#creating-a-schematics-collection}

ينشئ الأمر التالي schematic جديدًا باسم `hello-world` في مجلد مشروع جديد يحمل الاسم نفسه.

```shell

schematics blank --name=hello-world

```

يوفر Schematics CLI الـ schematic `blank`.
ينشئ الأمر مجلد مشروع جديدًا \(المجلد الجذر للمجموعة\) إضافةً إلى schematic أولي مسمّى في المجموعة (collection).

انتقل إلى مجلد المجموعة، وثبّت الـ dependencies الخاصة بـ npm، وافتح مجموعتك الجديدة في محررك المفضل لترى الملفات المولَّدة.
فمثلًا، إذا كنت تستخدم VS Code:

```shell

cd hello-world
npm install
npm run build
code .

```

يأخذ الـ schematic الأولي الاسم نفسه لمجلد المشروع، ويُولَّد في `src/hello-world`.
أضف schematics ذات صلة إلى هذه المجموعة، وعدّل شيفرة الهيكل المولَّدة لتعريف وظيفة الـ schematic.
ويجب أن يكون اسم كل schematic فريدًا داخل المجموعة.

### تشغيل schematic {#running-a-schematic}

استخدم الأمر `schematics` لتشغيل schematic مسمّى.
مرّر مسار مجلد المشروع، واسم الـ schematic، وأي خيارات إلزامية، بالصياغة التالية.

```shell

schematics <path-to-schematics-project>:<schematics-name> --<required-option>=<value>

```

يمكن أن يكون المسار مطلقًا أو نسبيًا إلى مجلد العمل الحالي الذي يُنفَّذ فيه الأمر.
فمثلًا، لتشغيل الـ schematic الذي ولّدته للتو \(وليس له خيارات مطلوبة\)، استخدم الأمر التالي.

```shell

schematics .:hello-world

```

### إضافة schematic إلى مجموعة {#adding-a-schematic-to-a-collection}

لإضافة schematic إلى مجموعة (collection) موجودة، استخدم الأمر نفسه الذي تستخدمه لبدء مشروع schematics جديد، لكن نفّذه داخل مجلد المشروع.

```shell

cd hello-world
schematics blank --name=goodbye-world

```

يولّد الأمر الـ schematic المسمّى الجديد داخل مجموعتك، مع ملف رئيسي `index.ts` وملف مواصفات الاختبار المرتبط به.
ويضيف أيضًا اسم الـ schematic الجديد ووصفه ودالة الـ factory الخاصة به إلى الـ schema الخاص بالمجموعة في الملف `collection.json`.

## محتويات المجموعة {#collection-contents}

يحتوي المستوى الأعلى من المجلد الجذر لمشروع المجموعة (collection) على ملفات الإعدادات، ومجلد `node_modules`، ومجلد `src/`.
ويحتوي المجلد `src/` على مجلدات فرعية للـ schematics المسمّاة في المجموعة، وعلى الـ schema `collection.json` الذي يصف الـ schematics المجمَّعة.
ويُنشأ كل schematic باسم ووصف ودالة الـ factory.

```json
{
  "$schema": "../node_modules/@angular-devkit/schematics/collection-schema.json",
  "schematics": {
    "hello-world": {
      "description": "A blank schematic.",
      "factory": "./hello-world/index#helloWorld"
    }
  }
}
```

- تحدد الخاصية `$schema` الـ JSON schema الذي يستخدمه الـ CLI للتحقق (validation).
- تسرد الخاصية `schematics` الـ schematics المسمّاة التي تنتمي إلى هذه المجموعة.
  ولكل schematic وصف بنص عادي، ويشير إلى دالة (function) الدخول المولَّدة في الملف الرئيسي.

- تشير الخاصية `factory` إلى دالة الدخول المولَّدة.
  وفي هذا المثال، تستدعي الـ schematic `hello-world` باستدعاء دالة الـ factory `helloWorld()`.

- تشير الخاصية (property) الاختيارية `schema` إلى ملف الـ JSON schema الذي يعرّف خيارات سطر الأوامر المتاحة للـ schematic.
- تحدد المصفوفة (array) الاختيارية `aliases` نصًّا أو أكثر يمكن استخدامه لاستدعاء الـ schematic.
  فمثلًا، لـ schematic الأمر "generate" في Angular CLI اسم بديل "g"، يتيح لك استخدام الأمر `ng g`.

### الـ schematics المسمّاة {#named-schematics}

عندما تستخدم Schematics CLI لإنشاء مشروع schematics فارغ، يكون الـ schematic الفارغ الجديد أول عضو في المجموعة (collection)، ويحمل اسمها نفسه.
وعندما تضيف schematic مسمّى جديدًا إلى هذه المجموعة، يُضاف تلقائيًا إلى الـ schema `collection.json`.

وإضافةً إلى الاسم والوصف، لكل schematic خاصية `factory` تحدد نقطة دخوله.
وفي المثال، تستدعي الوظيفة المعرّفة للـ schematic باستدعاء الدالة `helloWorld()` في الملف الرئيسي `hello-world/index.ts`.

<img alt="نظرة عامة" src="assets/images/guide/schematics/collection-files.gif">

يتكون كل schematic مسمّى في المجموعة من الأجزاء الرئيسية التالية.

| الأجزاء       | التفاصيل                                             |
| :------------ | :--------------------------------------------------- |
| `index.ts`    | الشيفرة التي تعرّف منطق التحويل لـ schematic مسمّى.  |
| `schema.json` | تعريف متغيرات الـ schematic.                         |
| `schema.d.ts` | متغيرات الـ schematic.                               |
| `files/`      | ملفات component/template اختيارية لنسخها.           |

من الممكن أن يوفر الـ schematic كل منطقه في الملف `index.ts`، دون templates إضافية.
لكن يمكنك إنشاء schematics ديناميكية لـ Angular بتوفير الـ components والـ templates في المجلد `files`، مثل تلك الموجودة في مشاريع Angular المستقلة.
ويضبط المنطق الموجود في ملف index هذه الـ templates بتعريف قواعد تحقن البيانات وتعدّل المتغيرات (variable).
