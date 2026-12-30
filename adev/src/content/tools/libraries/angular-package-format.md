# صيغة الـ package في Angular

يصف هذا المستند صيغة الـ package في Angular (Angular Package Format، واختصارها APF).
APF مواصفة خاصة بـ Angular لبنية الـ npm packages وصيغتها، وتستخدمها جميع الـ packages الرسمية في Angular \(`@angular/core` و`@angular/material` وغيرهما\) ومعظم مكتبات Angular الخارجية.

تتيح APF للـ package أن يعمل بسلاسة في معظم السيناريوهات الشائعة التي تستخدم Angular.
الـ packages التي تستخدم APF متوافقة مع الأدوات التي يقدمها فريق Angular، ومع منظومة JavaScript الأوسع.
يُوصى بأن يتبع مطورو المكتبات الخارجية صيغة الـ npm package نفسها.

HELPFUL: تُرقَّم إصدارات APF مع بقية Angular، ويحسّن كل إصدار رئيسي صيغة الـ package.
يمكنك العثور على إصدارات المواصفة السابقة لـ v13 في [مستند Google](https://docs.google.com/document/d/1CZC2rcpxffTDfRDs6p1cfbmKNLA6x5O-NtkJglDaBVs/preview) هذا.

## لماذا نحدد صيغة للـ package؟ {#why-specify-a-package-format}

في بيئة JavaScript اليوم، يستهلك المطورون الـ packages بطرق مختلفة كثيرة، وباستخدام سلاسل أدوات مختلفة كثيرة \(webpack وRollup وRolldown وesbuild وغيرها\).
قد تفهم هذه الأدوات مُدخلات مختلفة وتتطلبها؛ فبعضها قد يستطيع معالجة أحدث إصدار من لغة ES، بينما قد يستفيد بعضها الآخر من استهلاك إصدار أقدم من ES مباشرةً.

تدعم صيغة توزيع Angular جميع أدوات التطوير وأساليب العمل الشائعة، وتركّز إضافةً إلى ذلك على التحسينات التي تؤدي إما إلى تصغير حجم ما يُنقل من التطبيق، وإما إلى تسريع دورة التطوير المتكررة، أي وقت البناء (build time).

يمكن للمطورين الاعتماد على Angular CLI لإنتاج packages بصيغة الـ package في Angular.
راجع دليل [إنشاء المكتبات](tools/libraries/creating-libraries) لمزيد من التفاصيل.

## تخطيط الملفات {#file-layout}

يوضح المثال التالي نسخة مبسطة من تخطيط ملفات الـ package `@angular/core`، مع شرح لكل ملف في الـ package.

```markdown
node_modules/@angular/core
├── README.md
├── package.json
├── fesm2022
│ ├── core.mjs
│ ├── core.mjs.map
│ ├── testing.mjs
│ └── testing.mjs.map
└── types
│ ├── core.d.ts
│ ├── testing.d.ts
```

يصف هذا الجدول تخطيط الملفات ضمن `node_modules/@angular/core` مع شروح لغرض الملفات والمجلدات:

| الملفات                                                                                                                                                   | الغرض                                                                                                                                                                                                               |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `README.md`                                                                                                                                               | ملف README الخاص بالـ package، وتستخدمه واجهة الويب في npmjs.                                                                                                                                                            |
| `package.json`                                                                                                                                            | ملف `package.json` الأساسي، ويصف الـ package نفسه وجميع نقاط الدخول (entry points) وصيغ الشيفرة المتاحة. يحتوي هذا الملف على ربط "exports" الذي تستخدمه بيئات التشغيل والأدوات لتنفيذ الـ module resolution. |
| `fesm2022/` <br /> &nbsp;&nbsp;─ `core.mjs` <br /> &nbsp;&nbsp;─ `core.mjs.map` <br /> &nbsp;&nbsp;─ `testing.mjs` <br /> &nbsp;&nbsp;─ `testing.mjs.map` | شيفرة جميع نقاط الدخول بصيغة ES2022 المسطَّحة \(FESM\)، مع خرائط المصدر.                                                                                                                                            |
| `types/` <br /> &nbsp;&nbsp;─ `core.d.ts` <br /> &nbsp;&nbsp;─ `testing.d.ts`                                                                             | تعريفات أنواع TypeScript التي عُمل لها bundle لجميع نقاط الدخول العامة.                                                                                                                                                        |

### `package.json`

يحتوي ملف `package.json` الأساسي على metadata مهمة للـ package، منها ما يلي:

- [يصرّح](#esm-declaration) بأن الـ package بصيغة EcmaScript modules \(ESM\)
- يحتوي على الحقل `"exports"` الذي يعرّف صيغ الشيفرة المصدرية المتاحة لجميع نقاط الدخول
- يحتوي على [مفاتيح](#legacy-resolution-keys) تعرّف صيغ الشيفرة المصدرية المتاحة لنقطة الدخول الأساسية `@angular/core`، للأدوات التي لا تفهم `"exports"`.
  تُعد هذه المفاتيح مهملة (deprecated)، وقد تُزال مع انتشار دعم `"exports"` في المنظومة.

- يصرّح بما إذا كان الـ package يحتوي على [side effects](#side-effects)

### التصريح عن ESM {#esm-declaration}

يحتوي ملف `package.json` في المستوى الأعلى على المفتاح:

```js
{
  "type": "module"
}
```

يُعلِم هذا الـ resolvers بأن الشيفرة داخل الـ package تستخدم EcmaScript modules، لا CommonJS modules.

### `"exports"`

للحقل `"exports"` البنية التالية:

```js
"exports": {
  "./schematics/*": {
    "default": "./schematics/*.js"
  },
  "./package.json": {
    "default": "./package.json"
  },
  ".": {
    "types": "./types/core.d.ts",
    "default": "./fesm2022/core.mjs"
  },
  "./testing": {
    "types": "./types/testing.d.ts",
    "default": "./fesm2022/testing.mjs"
  }
}
```

أهم ما يعنينا هنا المفتاحان `"."` و`"./testing"`، وهما يعرّفان صيغ الشيفرة المتاحة لنقطة الدخول الأساسية `@angular/core` ونقطة الدخول الثانوية `@angular/core/testing` على الترتيب.
والصيغ المتاحة لكل نقطة دخول هي:

| الصيغ                               | التفاصيل                                                               |
| :---------------------------------- | :--------------------------------------------------------------------- |
| تعريفات الأنواع \(ملفات `.d.ts`\)   | يستخدم TypeScript ملفات `.d.ts` عند الاعتماد على package معين.           |
| `default`                           | شيفرة ES2022 مسطَّحة في مصدر واحد.                                     |

يمكن للأدوات التي تعرف هذه المفاتيح أن تختار من `"exports"` صيغة الشيفرة المفضَّلة لديها.

قد ترغب أيضًا في كشف ملفات ثابتة (static) إضافية، مثل Sass mixins أو CSS المصرَّفة مسبقًا، لا تُعد جزءًا من نقاط الدخول القائمة على JavaScript.

لمزيد من المعلومات، راجع [إدارة الأصول في المكتبة](tools/libraries/creating-libraries#managing-assets-in-a-library).

### مفاتيح الـ module resolution القديمة {#legacy-resolution-keys}

إضافةً إلى `"exports"`، يعرّف ملف `package.json` في المستوى الأعلى أيضًا مفاتيح قديمة لـ module resolution، للـ resolvers التي لا تدعم `"exports"`.
وهذه المفاتيح بالنسبة إلى `@angular/core` هي:

```js
{
  "module": "./fesm2022/core.mjs",
  "typings": "./types/core.d.ts",
}
```

كما يظهر في المقطع السابق، يمكن لـ module resolver استخدام هذه المفاتيح لتحميل صيغة شيفرة معينة.

### الـ side effects {#side-effects}

الوظيفة الأخيرة لملف `package.json` هي التصريح بما إذا كانت للـ package [side effects](#sideeffects-flag).

```js
{
  "sideEffects": false
}
```

ينبغي ألا تعتمد معظم الـ packages في Angular على side effects في المستوى الأعلى، ولذلك ينبغي أن تتضمن هذا التصريح.

### نقاط الدخول وتقسيم الشيفرة {#entrypoints-and-code-splitting}

تحتوي الـ packages المبنية بصيغة Angular Package Format على نقطة دخول أساسية واحدة، وصفر أو أكثر من نقاط الدخول الثانوية \(مثل `@angular/common/http`\).
تؤدي نقاط الدخول عدة وظائف.

1. تعرّف الـ module specifiers التي يستورد منها المستخدمون الشيفرة \(مثل `@angular/core` و`@angular/core/testing`\).

   يرى المستخدمون عادةً أن نقاط الدخول هذه مجموعات متمايزة من الرموز (symbols)، لكل منها أغراض أو قدرات مختلفة.

   وقد تُستخدم نقاط دخول معينة لأغراض خاصة فقط، مثل الاختبار.
   ويمكن فصل مثل هذه الـ APIs عن نقطة الدخول الأساسية لتقليل احتمال استخدامها عن طريق الخطأ أو بشكل غير صحيح.

1. تعرّف مستوى الدقة الذي يمكن عنده تحميل الشيفرة بأسلوب lazy.

   كثير من أدوات البناء الحديثة لا تستطيع «تقسيم الشيفرة» (code splitting) \(أي الـ lazy loading\) إلا على مستوى الـ ES module.
   تستخدم Angular Package Format في المقام الأول ES module «مسطَّحًا» واحدًا لكل نقطة دخول. ويعني ذلك أن معظم أدوات البناء لا تستطيع تقسيم الشيفرة ذات نقطة الدخول الواحدة إلى عدة قطع (chunks) في الناتج.

القاعدة العامة للـ packages التي تتبع APF هي استخدام نقاط الدخول لأصغر مجموعات ممكنة من الشيفرة المترابطة منطقيًا.
فمثلًا، ينشر الـ package الخاص بـ Angular Material كل component منطقي أو مجموعة من الـ components على هيئة نقطة دخول منفصلة: واحدة لـ Button وواحدة لـ Tabs وهكذا.
يتيح هذا تحميل كل component من Material بأسلوب lazy على حدة، إذا رغبت في ذلك.

لا تحتاج كل المكتبات إلى هذه الدقة.
ينبغي أن تُنشر معظم المكتبات ذات الغرض المنطقي الواحد بنقطة دخول واحدة.
فمثلًا، يستخدم `@angular/core` نقطة دخول واحدة لوقت التشغيل (runtime)، لأن وقت تشغيل Angular يُستخدم عمومًا بوصفه كيانًا واحدًا.

#### الـ module resolution لنقاط الدخول الثانوية {#resolution-of-secondary-entry-points}

تعتمد الـ module resolvers على الحقل `"exports"` في ملف `package.json` الخاص بالـ package للوصول إلى نقاط الدخول الثانوية.

لمعرفة كيفية ضبط نقاط الدخول الثانوية في مكتبة، راجع [نقاط الدخول](tools/libraries/creating-libraries#entry-points).

### README.md

ملف README بصيغة Markdown، ويُستخدم لعرض وصف الـ package على npm وGitHub.

مثال على محتوى README للـ package @angular/core:

```html
Angular &equals;&equals;&equals;&equals;&equals;&equals;&equals; The sources for this package are in
the main [Angular](https://github.com/angular/angular) repo.Please file issues and pull requests
against that repo. License: MIT
```

## التصريف للمكتبات وتحسينات الـ packages {#library-compilation-and-package-optimizations}

يصف هذا القسم عملية التصريف (compilation) للمكتبات، والتحسينات التي تُطبَّق على الـ npm package قبل نشر الناتج في سجل.

### التصريف الجزئي {#partial-compilation}

يجب أن تُنشر المكتبات المبنية بصيغة Angular Package Format في وضع «التصريف الجزئي» (partial compilation).
وهو وضع تصريف في `ngc` ينتج شيفرة Angular مصرَّفة غير مرتبطة بإصدار معين من وقت تشغيل (runtime) Angular، خلافًا للتصريف الكامل المستخدم للتطبيقات، الذي يجب فيه أن يتطابق إصدارا مصرِّف (compiler) Angular ووقت التشغيل تمامًا.

لتصريف شيفرة Angular تصريفًا جزئيًا، استخدم الخيار `compilationMode` في الخاصية `angularCompilerOptions` في ملف `tsconfig.json`:

```js
{
  …
  "angularCompilerOptions": {
    "compilationMode": "partial",
  }
}
```

بعد ذلك يحوّل Angular CLI شيفرة المكتبة المصرَّفة جزئيًا إلى شيفرة مصرَّفة بالكامل أثناء عملية بناء التطبيق.

إذا كان مسار البناء لديك لا يستخدم Angular CLI، فراجع دليل [استهلاك شيفرة partial-Ivy خارج Angular CLI](tools/libraries/creating-libraries#consuming-partial-ivy-code-outside-the-angular-cli).

### تسطيح الـ ES modules {#flattening-of-es-modules}

تنص Angular Package Format على نشر الشيفرة بصيغة ES module «مسطَّح».
يقلل هذا بدرجة كبيرة من وقت بناء (build time) تطبيقات Angular، ومن وقت تنزيل الـ bundle النهائي للتطبيق وتحليله.
اطّلع على المقال الممتاز ["The cost of small modules"](https://nolanlawson.com/2016/08/15/the-cost-of-small-modules) بقلم Nolan Lawson.

FESM صيغة ملفات تُنشأ بتسطيح جميع الـ ES modules التي يمكن الوصول إليها من نقطة دخول في ES module واحد.
وتتكوّن بتتبع جميع الاستيرادات من package ونسخ تلك الشيفرة في ملف واحد، مع الحفاظ على جميع صادرات ES العامة وإزالة جميع الاستيرادات الخاصة.
لكن في بعض الحالات، قد تعتمد FESM على قطع مشتركة بين عدة نقاط دخول.

الاسم المختصر FESM، ويُنطق _phe-som_، يمكن أن يتبعه رقم، مثل FESM2022.
يشير الرقم إلى مستوى لغة JavaScript داخل الـ module.
وعليه فإن ملف FESM2022 هو ESM+ES2022، ويتضمن عبارات (statements) import/export وشيفرة ES2022 مصدرية.

عند البناء باستخدام Angular CLI (`@angular/build:library`)، يصرّف الـ builder مكتبتك باستخدام `ngc`، ويستخدم Rolldown لعمل bundle لكل نقطة دخول مباشرةً في ES2022 modules مسطَّحة في المجلد `fesm2022/`.

### الخيار "sideEffects" {#sideeffects-flag}

افتراضيًا، تُعد EcmaScript modules ذات side effects: فالاستيراد من module يضمن تشغيل أي شيفرة في المستوى الأعلى من ذلك الـ module.
وكثيرًا ما يكون هذا غير مرغوب، لأن معظم الشيفرة ذات الـ side effects في الـ modules المعتادة ليست ذات side effects فعلًا، بل تؤثر في رموز معينة فقط.
فإذا لم تُستورد تلك الرموز ولم تُستخدم، فغالبًا ما يُرغب في إزالتها ضمن عملية تحسين تُعرف بالـ tree shaking، ويمكن للشيفرة ذات الـ side effects أن تمنع ذلك.

تدعم أدوات بناء مثل webpack خيارًا يتيح للـ packages التصريح بأنها لا تعتمد على شيفرة ذات side effects في المستوى الأعلى من الـ modules الخاصة بها، ما يمنح الأدوات حرية أكبر في عمل tree shaking للشيفرة من الـ package.
ينبغي أن تكون النتيجة النهائية لهذه التحسينات حجمًا أصغر للـ bundle وتوزيعًا أفضل للشيفرة في قطع الـ bundle بعد تقسيم الشيفرة.
يمكن لهذا التحسين أن يعطّل شيفرتك إذا كانت تحتوي على side effects غير محلية، غير أن هذا ليس شائعًا في تطبيقات Angular، وهو في العادة علامة على تصميم سيئ.
والتوصية هي أن تصرّح جميع الـ packages خلوّها من الـ side effects بضبط الخاصية `sideEffects` على `false`، وأن يتبع المطورون [دليل أسلوب Angular](/style-guide) الذي يؤدي بطبيعته إلى شيفرة خالية من الـ side effects غير المحلية.

لمزيد من المعلومات: [توثيق webpack عن الـ side effects](https://github.com/webpack/webpack/tree/main/examples/side-effects)

### مستوى لغة ES2022 {#es2022-language-level}

مستوى لغة ES2022 هو الآن مستوى اللغة الافتراضي الذي يستهلكه Angular CLI وغيره من الأدوات.
يخفض Angular CLI مستوى لغة الـ bundle أثناء بناء التطبيق إلى مستوى تدعمه جميع المتصفحات المستهدفة.

### تسطيح تعريفات الأنواع (الـ bundling لملفات `.d.ts`) {#flattening-of-type-definitions-dts-bundling}

ابتداءً من APF v8، يُوصى بعمل bundling لتعريفات TypeScript.
يمكن للـ bundling الخاص بتعريفات الأنواع أن يسرّع التصريف لدى المستخدمين بدرجة كبيرة، وخصوصًا إذا كانت في مكتبتك ملفات `.ts` مصدرية منفردة كثيرة.

يستخدم Angular الـ plugin [`rolldown-plugin-dts`](https://github.com/sxzz/rolldown-plugin-dts) لتسطيح ملفات `.d.ts` (باستخدام `rolldown`، بطريقة مشابهة لإنشاء ملفات FESM).

استخدام rolldown لعمل bundling لملفات `.d.ts` مفيد لأنه يدعم تقسيم الشيفرة بين نقاط الدخول.
فمثلًا، إذا كانت لديك عدة نقاط دخول تعتمد على النوع المشترك نفسه، فسيُنشأ ملف `.d.ts` مشترك إلى جانب ملفات `.d.ts` المسطَّحة الأكبر.
وهذا مرغوب فيه، ويجنّبك تكرار الأنواع.

### Tslib

ابتداءً من APF v10، يُوصى بإدراج `tslib` كـ dependency مباشر لمكتبتك كلما كان ناتجها المصرَّف يستورد دوال مساعدة لوقت التشغيل (runtime) من `tslib`.
وذلك لأن إصدار `tslib` مرتبط بإصدار TypeScript المستخدم لتصريف مكتبتك.
عند البناء باستخدام `@angular/build:library`، يضيف الـ builder `tslib` تلقائيًا إلى `dependencies` في ملف `package.json` المولَّد إذا كانت الشيفرة المصرَّفة تستورد `tslib`.

## أمثلة {#examples}

الـ npm packages الخاصة بإطار العمل (framework) Angular مرجع جيد لـ packages المكتبات المتوافقة مع APF.
تصفّح تخطيط الملفات والـ npm package على UNPKG:

<docs-pill-row>
  <docs-pill href="https://app.unpkg.com/@angular/core@latest" title="الـ package @angular/core"/>
  <docs-pill href="https://app.unpkg.com/@angular/material@latest" title="الـ package @angular/material"/>
</docs-pill-row>

## تعريف المصطلحات {#definition-of-terms}

تُستخدم المصطلحات التالية في هذا المستند عن قصد.
وفي هذا القسم تعريفاتها جميعًا لمزيد من الوضوح.

### الـ package {#package}

أصغر مجموعة من الملفات تُنشر على npm وتُثبَّت معًا، مثل `@angular/core`.
يتضمن هذا الـ package ملف بيان (manifest) يسمى package.json، وشيفرة مصدرية مصرَّفة، وملفات تعريف أنواع typescript، وخرائط المصدر، وmetadata، وغير ذلك.
يُثبَّت الـ package باستخدام `npm install @angular/core`.

### الرمز {#symbol}

صنف (class) أو دالة (function) أو ثابت (constant) أو متغير (variable) موجود في module، ويُجعل اختياريًا مرئيًا للعالم الخارجي عبر تصدير من الـ module.

### الـ module {#module}

اختصار لـ ECMAScript Modules.
وهي ملف يحتوي على عبارات (statements) تستورد الرموز وتصدّرها.
وهذا مطابق لتعريف الـ modules في مواصفة ECMAScript.

### ESM

اختصار لـ ECMAScript Modules \(انظر أعلاه\).

### FESM

اختصار لـ Flattened ES Modules، وهي صيغة ملفات تُنشأ بتسطيح جميع الـ ES Modules التي يمكن الوصول إليها من نقطة دخول في ES Module واحد.
لاحظ أن FESM تكون عادةً ملفًا واحدًا، لكنها قد تعتمد على قطعة مشتركة مع ملفات FESM أخرى.

### الـ module ID {#module-id}

معرِّف الـ module المستخدم في عبارات (statements) الاستيراد \(مثل `@angular/core`\).
كثيرًا ما يقابل المعرِّف مسارًا في نظام الملفات مباشرةً، لكن الأمر ليس كذلك دائمًا بسبب تعدد استراتيجيات الـ module resolution.

### الـ module specifier {#module-specifier}

معرِّف module \(انظر أعلاه\).

### الـ module resolution strategy {#module-resolution-strategy}

خوارزمية تُستخدم لتحويل الـ module IDs إلى مسارات في نظام الملفات.
لدى Node.js استراتيجية محددة جيدًا وواسعة الاستخدام، ويدعم TypeScript عدة استراتيجيات لـ module resolution، ولدى [Closure Compiler](https://developers.google.com/closure/compiler) استراتيجية أخرى كذلك.

### الـ module format {#module-format}

مواصفة لصياغة (syntax) الـ modules تشمل على الأقل صياغة الاستيراد من ملف والتصدير منه.
ومن صيغ الـ modules الشائعة CommonJS \(CJS، وتُستخدم عادةً في تطبيقات Node.js\) وECMAScript Modules \(ESM\).
تشير صيغة الـ module إلى طريقة تغليف الـ modules المنفردة فقط، لا إلى ميزات لغة JavaScript المستخدمة في محتوى الـ module.
ولهذا السبب، كثيرًا ما يستخدم فريق Angular محدِّد مستوى اللغة لاحقةً لصيغة الـ module، \(فمثلًا، تعني ESM+ES2022 أن الـ module بصيغة ESM وتحتوي على شيفرة ES2022\).

### الـ bundle {#bundle}

ناتج على هيئة ملف JS واحد، تنتجه أداة بناء \(مثل [webpack](https://webpack.js.org) أو [Rollup](https://rollupjs.org)\)، ويحتوي على رموز مصدرها module واحد أو أكثر.
الـ bundles حل التفافي خاص بالمتصفحات يقلل من الضغط على الشبكة الذي كان سيحدث لو بدأت المتصفحات بتنزيل مئات الملفات، إن لم يكن عشرات الآلاف منها.
لا يستخدم Node.js الـ bundles عادةً.
ومن صيغها الشائعة UMD وSystem.register.

### مستوى اللغة {#language-level}

لغة الشيفرة \(ES2022\).
وهو مستقل عن صيغة الـ module.

### نقطة الدخول {#entry-point}

هي module يُقصد أن يستورده المستخدم.
يُشار إليه بمعرِّف module فريد، ويصدّر الـ API العام المشار إليه بذلك المعرِّف.
ومن أمثلتها `@angular/core` أو `@angular/core/testing`.
كلتا نقطتي الدخول موجودتان في الـ package `@angular/core`، لكنهما تصدّران رموزًا مختلفة.
ويمكن أن يحتوي الـ package على نقاط دخول كثيرة.

### الاستيراد العميق {#deep-import}

عملية جلب رموز من modules ليست نقاط دخول.
تُعد معرِّفات هذه الـ modules عادةً APIs خاصة، يمكن أن تتغير خلال عمر المشروع أو أثناء إنشاء الـ bundle الخاص بالـ package المعني.

### استيراد المستوى الأعلى {#top-level-import}

استيراد آتٍ من نقطة دخول.
استيرادات المستوى الأعلى المتاحة هي ما يعرّف الـ API العام، وتُكشف في الـ modules "@angular/name"، مثل `@angular/core` أو `@angular/common`.

### الـ tree shaking {#tree-shaking}

عملية تحديد الشيفرة التي لا يستخدمها التطبيق وإزالتها، وتُعرف أيضًا بإزالة الشيفرة الميتة (dead code elimination).
وهي تحسين شامل يُنفَّذ على مستوى التطبيق باستخدام أدوات مثل [Rollup](https://rollupjs.org) أو [Rolldown](https://rolldown.rs/) أو [Closure Compiler](https://developers.google.com/closure/compiler) أو [Terser](https://github.com/terser/terser).

### مصرِّف AOT {#aot-compiler}

المصرِّف (compiler) المسبق (Ahead of Time) الخاص بـ Angular.

### تعريفات الأنواع المسطَّحة {#flattened-type-definitions}

تعريفات TypeScript التي عُمل لها bundle، والمولَّدة باستخدام أدوات مثل [API Extractor](https://api-extractor.com) أو [`rolldown-plugin-dts`](https://github.com/sxzz/rolldown-plugin-dts).
