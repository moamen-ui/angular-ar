# بناء تطبيقات Angular

يمكنك بناء تطبيق أو مكتبة Angular CLI باستخدام الأمر `ng build`.
سيترجم هذا الأمر شيفرة TypeScript إلى JavaScript، كما سيحسّن المخرجات ويجمّعها في bundles ويصغّرها بحسب الحاجة.

لا ينفّذ `ng build` إلا الـ builder الخاص بالهدف `build` في المشروع الافتراضي كما هو محدد في `angular.json`.
يتضمن Angular CLI أربعة من الـ builders تُستخدم عادةً في أهداف `build`:

| الـ builder                                     | الغرض                                                                                                                                                                                                                                          |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@angular/build:application`                    | يبني تطبيقًا يتضمن bundle من جهة العميل (client) وخادم Node (server)، إضافةً إلى الـ routes التي تخضع للـ prerendering وقت البناء (build time)، باستخدام [esbuild](https://esbuild.github.io/).                                                                                                           |
| `@angular/build:library`                        | يبني مكتبة Angular متوافقة مع [تنسيق Angular Package Format](tools/libraries/angular-package-format).                                                                                                                                                    |
| `@angular-devkit/build-angular:browser-esbuild` | يجمّع تطبيقًا من جهة العميل لاستخدامه في المتصفح باستخدام [esbuild](https://esbuild.github.io/). راجع [توثيق `browser-esbuild`](tools/cli/build-system-migration#manual-migration-to-the-compatibility-builder) لمزيد من المعلومات. |
| `@angular-devkit/build-angular:browser`         | يجمّع تطبيقًا من جهة العميل لاستخدامه في المتصفح باستخدام [webpack](https://webpack.js.org/).                                                                                                                                                |

تستخدم التطبيقات التي يولّدها `ng new` الـ builder `@angular/build:application` افتراضيًا.
وتستخدم المكتبات التي يولّدها `ng generate library` الـ builder `@angular/build:library` افتراضيًا.

يمكنك تحديد الـ builder المستخدم في مشروع معيّن بالبحث عن الهدف `build` لذلك المشروع.

```json
{
  "projects": {
    "my-app": {
      "architect": {
        // `ng build` invokes the Architect target named `build`.
        "build": {
          "builder": "@angular/build:application",
          …
        },
        "serve": { … }
        "test": { … }
        …
      }
    }
  }
}
```

تتناول هذه الصفحة استخدام `@angular/build:application` وخياراته.

## مجلد المخرجات {#output-directory}

تُكتب نتيجة عملية البناء هذه في مجلد (`dist/${PROJECT_NAME}` افتراضيًا).

## ضبط ميزانيات الحجم {#configuring-size-budgets}

كلما ازدادت وظائف التطبيقات، ازداد حجمها أيضًا.
يتيح لك الـ CLI تعيين حدود للحجم في الإعدادات، لضمان بقاء أجزاء تطبيقك ضمن الحدود التي تعرّفها.

عرّف حدود الحجم في ملف إعدادات الـ CLI، وهو `angular.json`، ضمن قسم `budgets` لكل [بيئة مضبوطة](tools/cli/environments).

```json
{
  …
  "configurations": {
    "production": {
      …
      "budgets": [
        {
          "type": "initial",
          "maximumWarning": "250kb",
          "maximumError": "500kb"
        },
      ]
    }
  }
}
```

يمكنك تحديد ميزانيات حجم للتطبيق كله، ولأجزاء معيّنة منه.
يضبط كل عنصر في الميزانيات ميزانيةً من نوع (type) محدد.
على سبيل المثال، تقيس الميزانية `initial` ملفات JavaScript وCSS المستخدمة لعمل bootstrap للتطبيق، وهو ما يقابل القيمة `Initial Total` الظاهرة في ملخص مخرجات البناء.
حدّد قيم الحجم بالتنسيقات التالية:

| قيمة الحجم      | التفاصيل                                                                    |
| :-------------- | :-------------------------------------------------------------------------- |
| `123` أو `123b` | الحجم بالبايت.                                                              |
| `123kb`         | الحجم بالكيلوبايت.                                                          |
| `123mb`         | الحجم بالميغابايت.                                                          |
| `12%`           | نسبة مئوية من الحجم قياسًا إلى خط الأساس (baseline). \(غير صالحة لقيم خط الأساس.\) |

عندما تضبط ميزانية، يُصدر الـ builder تحذيرًا أو يبلّغ عن خطأ عندما يبلغ جزء معيّن من التطبيق حدّ الحجم الذي عيّنته أو يتجاوزه.

كل عنصر ميزانية هو كائن (object) JSON له الخصائص (property) التالية:

| الخاصية        | القيمة                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| type           | نوع الميزانية. إحدى القيم التالية: <table> <thead> <tr> <th> القيمة </th> <th> التفاصيل </th> </tr> </thead> <tbody> <tr> <td> <code>bundle</code> </td> <td> حجم bundle محدد. استخدم هذا النوع مع <code>name</code> لتعيين ميزانية لـ bundle محدد، بما في ذلك الـ bundle الذي يُحمَّل بأسلوب lazy. </td> </tr> <tr> <td> <code>initial</code> </td> <td> حجم ملفات JavaScript وCSS اللازمة لعمل bootstrap للتطبيق. وهو يقابل القيمة <code>Initial Total</code> الظاهرة في ملخص مخرجات البناء. تكون القيمة الافتراضية تحذيرًا عند 500kb وخطأ عند 1mb. </td> </tr> <tr> <td> <code>allScript</code> </td> <td> حجم جميع السكربتات. </td> </tr> <tr> <td> <code>all</code> </td> <td> حجم التطبيق كاملًا. </td> </tr> <tr> <td> <code>anyComponentStyle</code> </td> <td> حجم ورقة أنماط أي component بمفرده. تكون القيمة الافتراضية تحذيرًا عند 4kb وخطأ عند 8kb. </td> </tr> <tr> <td> <code>anyScript</code> </td> <td> حجم أي سكربت بمفرده. </td> </tr> <tr> <td> <code>any</code> </td> <td> حجم أي ملف. </td> </tr> </tbody> </table> |
| name           | اسم الـ bundle عندما يكون `type=bundle`. وهو اسم الـ bundle الذي يبلّغ عنه الـ builder، وليس اسم الملف الناتج المولَّد.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| baseline       | حجم خط الأساس المستخدم للمقارنة. إذا لم يُعيَّن، فقيمته الافتراضية `0`، وتُحسب قيم الحدود قياسًا إلى خط الأساس هذا.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| maximumWarning | الحد الأقصى للتحذير قياسًا إلى خط الأساس.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| maximumError   | الحد الأقصى للخطأ قياسًا إلى خط الأساس.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| minimumWarning | الحد الأدنى للتحذير قياسًا إلى خط الأساس.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| minimumError   | الحد الأدنى للخطأ قياسًا إلى خط الأساس.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| warning        | حد التحذير قياسًا إلى خط الأساس (الأدنى والأقصى).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| error          | حد الخطأ قياسًا إلى خط الأساس (الأدنى والأقصى).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

لضبط ميزانية لـ bundle يُحمَّل بأسلوب lazy، استخدم `type: "bundle"` وعيّن `name` إلى اسم ذلك الـ bundle.

```json
{
  "budgets": [
    {
      "type": "bundle",
      "name": "admin",
      "maximumWarning": "250kb",
      "maximumError": "300kb"
    }
  ]
}
```

يطابق الحقل `name` اسم الـ bundle لا اسم الملف الصادر، ولذلك لا يستخدم أنماط الأحرف البديلة أو التعابير النمطية (regular expression) مثل `admin.*.js`.

يعرض المثال التالي ميزانية تستخدم خط أساس:

```json
{
  "type": "bundle",
  "name": "main",
  "baseline": "200kb",
  "maximumWarning": "10%",
  "maximumError": "20%"
}
```

في هذا المثال، يُصدر الـ builder تحذيرًا عندما يتجاوز حجم الـ bundle `220kb`، ويبلّغ عن خطأ عندما يتجاوز `240kb`.

## ضبط الـ dependencies من نوع CommonJS {#configuring-commonjs-dependencies}

فضّل دائمًا استخدام [ECMAScript modules](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/import) (ESM) الأصلية في تطبيقك كله وفي الـ dependencies الخاصة به.
ESM معيار ويب محدد المواصفات بالكامل وميزة في لغة JavaScript تدعم التحليل الثابت (static analysis) دعمًا قويًا. وهذا يجعل تحسين الـ bundles أكثر فاعلية مما هو عليه مع تنسيقات الـ modules الأخرى.

يدعم Angular CLI أيضًا استيراد الـ dependencies من نوع [CommonJS](https://nodejs.org/api/modules.html) إلى مشروعك، وسيضمّنها في الـ bundles تلقائيًا.
ومع ذلك، قد تمنع الـ CommonJS modules الـ bundlers وأدوات التصغير من تحسين تلك الـ modules بفاعلية، مما يؤدي إلى أحجام أكبر للـ bundles.
لمزيد من المعلومات، راجع [كيف تجعل CommonJS الـ bundles أكبر](https://web.dev/commonjs-larger-bundles).

يُصدر Angular CLI تحذيرات إذا اكتشف أن تطبيق المتصفح لديك يعتمد على CommonJS modules.
عندما تصادف dependency من نوع CommonJS، فكّر في أن تطلب من القائم على صيانته دعم ECMAScript modules، أو أن تساهم في إضافة هذا الدعم بنفسك، أو أن تستخدم dependency بديلًا يلبّي احتياجاتك.
وإذا كان الخيار الأفضل هو استخدام dependency من نوع CommonJS، فيمكنك تعطيل هذه التحذيرات بإضافة اسم الـ CommonJS module إلى الخيار `allowedCommonJsDependencies` ضمن خيارات `build` الموجودة في `angular.json`.

```json
"build": {
  "builder": "@angular/build:application",
  "options": {
     "allowedCommonJsDependencies": [
        "lodash"
     ]
     …
   }
   …
},
```

## ضبط التوافق مع المتصفحات {#configuring-browser-compatibility}

يستخدم Angular CLI أداة [Browserslist](https://github.com/browserslist/browserslist) لضمان التوافق مع إصدارات المتصفحات المختلفة.
بناءً على المتصفحات المدعومة، سيحوّل Angular تلقائيًا بعض ميزات JavaScript وCSS لضمان ألا يستخدم التطبيق المبني ميزة لم ينفّذها متصفح مدعوم. لكن Angular CLI لن يضيف تلقائيًا polyfills لسدّ النقص في الـ Web APIs. استخدم الخيار `polyfills` في `angular.json` لإضافتها.

افتراضيًا، يستخدم Angular CLI إعدادات `browserslist` التي [تطابق المتصفحات التي يدعمها Angular](reference/versions#browser-support) في الإصدار الرئيسي الحالي.

لتجاوز الإعدادات الداخلية، نفّذ [`ng generate config browserslist`](cli/generate/config)، الذي يولّد ملف إعدادات `.browserslistrc` في مجلد المشروع مطابقًا للمتصفحات التي يدعمها Angular.

راجع [مستودع browserslist](https://github.com/browserslist/browserslist) لمزيد من الأمثلة حول كيفية استهداف متصفحات وإصدارات محددة.
تجنّب توسيع هذه القائمة لتشمل متصفحات أكثر. فحتى لو كانت شيفرة تطبيقك متوافقة على نطاق أوسع، قد لا يكون Angular نفسه كذلك.
لا ينبغي لك سوى _تقليص_ مجموعة المتصفحات أو الإصدارات في هذه القائمة.

HELPFUL: استخدم [browsersl.ist](https://browsersl.ist) لعرض المتصفحات المتوافقة مع استعلام `browserslist`.

## ضبط Tailwind {#configuring-tailwind}

يدعم Angular [Tailwind CSS](https://tailwindcss.com/)، وهو إطار عمل (framework) CSS يعتمد على الأصناف المساعدة أولًا.

لدمج Tailwind CSS مع Angular CLI، راجع [استخدام Tailwind CSS مع Angular](guide/tailwind)

## تضمين CSS الحرج {#critical-css-inlining}

يستطيع Angular تضمين تعريفات CSS الحرجة لتطبيقك داخل الصفحة لتحسين مقياس [First Contentful Paint (FCP)](https://web.dev/first-contentful-paint).
هذا الخيار مفعّل افتراضيًا. يمكنك تعطيل هذا التضمين من [خيارات تخصيص `styles`](reference/configs/workspace-config#styles-optimization-options).

يستخرج هذا التحسين شيفرة CSS اللازمة لعرض الـ viewport الأولي ويضمّنها مباشرةً في HTML المولَّد، فيتمكن المتصفح من إظهار المحتوى بسرعة أكبر دون انتظار تحميل أوراق الأنماط كاملة. ثم تُحمَّل بقية CSS تحميلًا غير متزامن (asynchronous) في الخلفية. يستخدم Angular CLI أداة [Beasties](https://github.com/danielroe/beasties) لتحليل HTML وأنماط تطبيقك.
