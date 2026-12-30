# إنشاء المكتبات

تقدم هذه الصفحة نظرة عامة مفاهيمية على كيفية إنشاء مكتبات جديدة ونشرها لتوسيع وظائف Angular.

إذا وجدت أنك تحتاج إلى حل المشكلة نفسها في أكثر من تطبيق \(أو أردت مشاركة حلك مع مطورين آخرين\)، فلديك ما يصلح أن يكون مكتبة.
من الأمثلة البسيطة زر ينقل المستخدمين إلى موقع شركتك، ويُضمَّن في جميع التطبيقات التي تبنيها شركتك.

## البدء {#getting-started}

استخدم Angular CLI لتوليد هيكل مكتبة جديدة في workspace جديد بالأوامر التالية.

```shell

ng new my-workspace --no-create-application
cd my-workspace
ng generate library my-lib

```

<docs-callout title="تسمية مكتبتك">

عليك توخي الحذر الشديد عند اختيار اسم مكتبتك إذا كنت تريد نشرها لاحقًا في سجل packages عام مثل npm.
راجع [نشر مكتبتك](tools/libraries/creating-libraries#publishing-your-library).

تجنب استخدام اسم يبدأ بالبادئة `ng-`، مثل `ng-library`.
فالبادئة `ng-` كلمة محجوزة يستخدمها إطار العمل (framework) Angular ومكتباته.
وتُفضَّل البادئة `ngx-` بوصفها اصطلاحًا يدل على أن المكتبة صالحة للاستخدام مع Angular.
وهي أيضًا علامة ممتازة لمستخدمي السجل للتمييز بين مكتبات أطر عمل JavaScript المختلفة.

</docs-callout>

ينشئ أمر `ng generate` المجلد `projects/my-lib` في الـ workspace، وهو يحتوي على component.

HELPFUL: لمزيد من التفاصيل عن بنية مشروع المكتبة، راجع قسم [ملفات مشروع المكتبة](reference/configs/file-structure#library-project-files) في [دليل بنية ملفات المشروع](reference/configs/file-structure).

استخدم نموذج المستودع الأحادي (monorepo) لاستخدام الـ workspace نفسه لعدة مشاريع.
راجع [الإعداد لـ workspace متعدد المشاريع](reference/configs/file-structure#multiple-projects).

عند توليد مكتبة جديدة، يُحدَّث ملف إعدادات الـ workspace `angular.json` بمشروع من النوع `library`.

```json

"projects": {
  …
  "my-lib": {
    "root": "projects/my-lib",
    "sourceRoot": "projects/my-lib",
    "projectType": "library",
    "prefix": "lib",
    "architect": {
      "build": {
        "builder": "@angular/build:library",
        …

```

ابنِ المشروع واختبره وافحصه (lint) بأوامر CLI:

```shell

ng build my-lib --configuration development
ng test my-lib
ng lint my-lib

```

لاحظ أن الـ builder المضبوط للمشروع يختلف عن الـ builder الافتراضي لمشاريع التطبيقات.
يضمن هذا الـ builder، من بين أمور أخرى، أن تُبنى المكتبة دائمًا باستخدام [مصرِّف AOT (AOT compiler)](tools/cli/aot-compiler).

لجعل شيفرة المكتبة قابلة لإعادة الاستخدام، يجب أن تعرّف لها API عام.
تحدد «طبقة المستخدم» هذه ما هو متاح لمستهلكي مكتبتك.
ينبغي أن يتمكن مستخدم مكتبتك من الوصول إلى الوظائف العامة \(مثل service providers ودوال (function) الأدوات العامة\) من خلال مسار استيراد واحد.

يُدار الـ API العام لمكتبتك في ملف `public-api.ts` داخل مجلد المكتبة.
وكل ما يُصدَّر من هذا الملف يصبح عامًا عند استيراد مكتبتك في تطبيق.

ينبغي أن توفر مكتبتك توثيقًا \(عادةً ملف README\) للتثبيت والصيانة.

## نقاط الدخول {#entry-points}

_نقطة الدخول_ (entry point) هي module specifier يستورد منه المستهلكون، مع الـ API العام الذي يكشفه ذلك الـ specifier.
لكل مكتبة _نقطة دخول أساسية_ واحدة، ويمكنك إضافة أي عدد من _نقاط الدخول الثانوية_.

تضبط نقاط الدخول في ملف `package.json` الخاص بالمكتبة باستخدام الحقل `"exports"`.
يعرّف المفتاح `"."` نقطة الدخول الأساسية، ويشير إلى ملف TypeScript الذي يصدّر الـ API العام الخاص بها:

```json {header: "projects/my-lib/package.json"}
{
  "name": "my-lib",
  "version": "0.0.1",
  "exports": {
    ".": "./src/public-api.ts"
  },
  …
}
```

يستورد المستهلكون نقطة الدخول الأساسية باسم الـ package:

```ts
import {ThemeService} from 'my-lib';
```

نقطة الدخول الثانوية مفتاح مسار فرعي إضافي في `"exports"` يشير إلى ملف الـ API العام الخاص بها.
فمثلًا، تصدير `"./button"` يجعل `my-lib/button` متاحًا للمستهلكين:

```ts
import {ButtonComponent} from 'my-lib/button';
```

تستخدم الـ packages في Angular البنية نفسها.
فمثلًا، `@angular/core` هي نقطة الدخول الأساسية و`@angular/core/testing` نقطة دخول ثانوية للـ package نفسه.

HELPFUL: للاطلاع على نظرة معمارية عامة على كيفية تفعيل نقاط الدخول لتقسيم الشيفرة وتحديد حدود القطع (chunk) في Angular Package Format، راجع [نقاط الدخول وتقسيم الشيفرة](tools/libraries/angular-package-format#entrypoints-and-code-splitting).

### إضافة نقطة دخول ثانوية {#adding-a-secondary-entry-point}

استخدم [الـ schematic `entry-point`](cli/generate/entry-point) لتوليد نقطة دخول ثانوية جديدة في مكتبتك:

```shell
ng generate entry-point button --project my-lib
```

يمكنك أيضًا توليد مسارات فرعية متداخلة (nested)، مثل `testing/harness`:

```shell
ng generate entry-point testing/harness --project my-lib
```

ينفّذ تشغيل `ng generate entry-point button --project my-lib` الخطوات التالية:

1. ينشئ مجلد `button/src/` داخل المكتبة مع ملف `public-api.ts` خاص به وملفات الـ component الأولية:

   ```text
   projects/my-lib/
   ├── package.json
   ├── src/
   │   ├── public-api.ts         (primary entry point: my-lib)
   │   └── lib/
   │       ├── my-lib.spec.ts
   │       └── my-lib.ts
   └── button/
       └── src/
           ├── button.spec.ts
           ├── button.ts
           └── public-api.ts     (secondary entry point: my-lib/button)
   ```

1. يسجّل المسار الفرعي `"./button"` في ملف `package.json` الخاص بالمكتبة:

   ```json {header: "projects/my-lib/package.json"}
   {
     "name": "my-lib",
     "version": "0.0.1",
     "exports": {
       ".": "./src/public-api.ts",
       "./button": "./button/src/public-api.ts"
     },
     …
   }
   ```

1. يضيف ربط مسار بنمط البدل `"my-lib/*"` في ملف `tsconfig.json` للـ workspace (إذا لم يكن موجودًا)، حتى تتمكن التطبيقات في الـ workspace نفسه من العثور على نقاط الدخول الثانوية في ناتج بناء المكتبة:

   ```json {header: "tsconfig.json"}
   {
     "compilerOptions": {
       "paths": {
         "my-lib": ["./dist/my-lib"],
         "my-lib/*": ["./dist/my-lib/*"]
       }
     }
   }
   ```

   ولأن `"my-lib/*"` نمط بدل، فإنه يُضاف في المرة الأولى التي تولّد فيها نقطة دخول ثانوية، ويشمل تلقائيًا جميع نقاط الدخول الثانوية الحالية والمستقبلية دون تحديثات أخرى على `tsconfig.json`.

أثناء البناء، يكتشف `@angular/build:library` جميع نقاط الدخول من الحقل `"exports"` في `projects/my-lib/package.json`، ويصرّف كل نقطة دخول ويحزّمها، ثم يكتب شرطي التصدير `types` و`default` المقابلين في `dist/my-lib/package.json`.

## إعادة هيكلة أجزاء من تطبيق لتصبح مكتبة {#refactoring-parts-of-an-application-into-a-library}

لجعل حلك قابلًا لإعادة الاستخدام، عليك تعديله بحيث لا يعتمد على شيفرة خاصة بالتطبيق.
فيما يلي بعض الأمور التي ينبغي مراعاتها عند انتقال وظائف التطبيق إلى مكتبة.

- ينبغي تصميم التصريحات (declaration) مثل الـ components والـ pipes بحيث تكون عديمة الحالة، أي أنها لا تعتمد على متغيرات (variable) خارجية ولا تغيّرها.
  وإذا كنت تعتمد على الحالة (state)، فعليك تقييم كل موضع وتحديد ما إذا كانت حالة تخص التطبيق أم حالة ستديرها المكتبة.

- أي observables تعمل الـ components subscribe فيها داخليًا ينبغي تنظيفها والتخلص منها خلال دورة حياة (lifecycle) تلك الـ components
- ينبغي أن تكشف الـ components تفاعلاتها من خلال الـ inputs لتوفير السياق، والـ outputs لإيصال الأحداث (event) إلى الـ components الأخرى

- افحص جميع الـ dependencies الداخلية.
  - بالنسبة إلى الأصناف (class) أو الواجهات (interface) المخصصة المستخدمة في الـ components أو الـ service، تحقق مما إذا كانت تعتمد على أصناف أو واجهات إضافية تحتاج هي أيضًا إلى الانتقال إلى المكتبة
  - وبالمثل، إذا كانت شيفرة مكتبتك تعتمد على service، فيجب أن ينتقل ذلك الـ service إلى المكتبة
  - إذا كانت شيفرة مكتبتك أو الـ templates الخاصة بها تعتمد على مكتبات أخرى \(مثل Angular Material على سبيل المثال\)، فيجب أن تضبط مكتبتك بتلك الـ dependencies

- فكّر في كيفية تقديم الـ services لتطبيقات العميل (client).
  - ينبغي أن تصرّح الـ services عن الـ providers الخاصة بها بنفسها، بدلًا من التصريح عن الـ providers في NgModule أو في component.
    فالتصريح عن provider يجعل ذلك الـ service _tree-shakable_.
    تتيح هذه الممارسة للمصرِّف (compiler) استبعاد الـ service من الـ bundle إذا لم يُحقن قط في التطبيق الذي يستورد المكتبة.
    لمزيد من المعلومات، راجع [Tree-shakable providers](guide/di/lightweight-injection-tokens).

  - إذا سجّلت service providers عامة، فاكشف دالة (function) provider على هيئة `provideXYZ()`.
  - إذا كانت مكتبتك توفر services اختيارية قد لا تستخدمها كل تطبيقات العميل، فادعم الـ tree shaking بشكل صحيح في هذه الحالة باستخدام [نمط تصميم الـ lightweight token](guide/di/lightweight-injection-tokens)

## التكامل مع الـ CLI باستخدام الـ schematics الخاصة بتوليد الشيفرة {#integrating-with-the-cli-using-code-generation-schematics}

تتضمن المكتبة عادةً _شيفرة قابلة لإعادة الاستخدام_ تعرّف الـ components والـ services وعناصر Angular أخرى \(الـ pipes والـ directives\) تستوردها في مشروع.
تُحزَّم المكتبة في npm package للنشر والمشاركة.
ويمكن أن يتضمن هذا الـ package أيضًا schematics توفر تعليمات لتوليد الشيفرة أو تحويلها مباشرةً في مشروعك، بالطريقة نفسها التي ينشئ بها الـ CLI component عامًا جديدًا باستخدام `ng generate component`.
ويمكن للـ schematic المحزَّم مع مكتبة، على سبيل المثال، أن يزوّد Angular CLI بالمعلومات التي يحتاج إليها لتوليد component يضبط ويستخدم ميزة معينة أو مجموعة ميزات معرَّفة في تلك المكتبة.
من أمثلة ذلك [الـ schematic الخاص بالتنقل في Angular Material](https://material.angular.dev/guide/schematics#navigation-schematic) الذي يضبط [BreakpointObserver](https://material.angular.dev/cdk/layout/overview#breakpointobserver) من CDK ويستخدمه مع الـ components [MatSideNav](https://material.angular.dev/components/sidenav/overview) و[MatToolbar](https://material.angular.dev/components/toolbar/overview) من Material.

أنشئ الأنواع التالية من الـ schematics وضمّنها:

- ضمّن schematic للتثبيت حتى يتمكن `ng add` من إضافة مكتبتك إلى مشروع
- ضمّن في مكتبتك schematics للتوليد حتى يتمكن `ng generate` من توليد هياكل العناصر التي عرّفتها \(الـ components والـ services والاختبارات\) في مشروع
- ضمّن schematic للتحديث حتى يتمكن `ng update` من تحديث الـ dependencies الخاصة بمكتبتك وتوفير الـ migrations للتغييرات الكاسرة (breaking change) في الإصدارات الجديدة

يعتمد ما تضمّنه في مكتبتك على مهمتك.
فمثلًا، يمكنك تعريف schematic ينشئ قائمة منسدلة معبأة مسبقًا ببيانات جاهزة لتوضيح كيفية إضافتها إلى تطبيق.
وإذا أردت قائمة منسدلة تحتوي في كل مرة على قيم مختلفة تُمرَّر إليها، فيمكن لمكتبتك تعريف schematic ينشئها بإعدادات معينة.
ويمكن للمطورين عندئذٍ استخدام `ng generate` لضبط نسخة لتطبيقهم الخاص.

افترض أنك تريد قراءة ملف إعدادات ثم توليد نموذج بناءً على تلك الإعدادات.
إذا كان ذلك النموذج يحتاج إلى تخصيص إضافي من المطور الذي يستخدم مكتبتك، فقد يكون من الأنسب تقديمه على هيئة schematic.
أما إذا كان النموذج سيبقى دائمًا على حاله ولا يحتاج إلى كثير من التخصيص من المطورين، فيمكنك إنشاء component ديناميكي يأخذ الإعدادات ويولّد النموذج.
وبوجه عام، كلما كان التخصيص أكثر تعقيدًا، كان أسلوب الـ schematics أكثر فائدة.

لمزيد من المعلومات، راجع [نظرة عامة على الـ schematics](tools/cli/schematics) و[الـ schematics للمكتبات](tools/cli/schematics-for-libraries).

## نشر مكتبتك {#publishing-your-library}

استخدم Angular CLI ومدير الـ packages npm لبناء مكتبتك ونشرها على هيئة npm package.

يستخدم Angular CLI الـ builder `@angular/build:library` لتصريف شيفرتك إلى packages وفق صيغة [Angular Package Format](tools/libraries/angular-package-format) يمكنك نشرها على npm.
راجع [نشر المكتبات](tools/libraries/creating-libraries#publishing-libraries) للاطلاع على معلومات عن صيغ التوزيع المدعومة وإرشادات حول كيفية اختيار الصيغة المناسبة لمكتبتك.

ينبغي أن تبني المكتبات المعدّة للتوزيع دائمًا باستخدام إعداد `production` (وهو الإعداد الافتراضي لـ `ng build`).
يضمن هذا أن يستخدم الناتج المولَّد التحسينات المناسبة وصيغة الـ package الصحيحة لـ npm.

```shell

ng build my-lib
cd dist/my-lib
npm publish

```

## إدارة الأصول في المكتبة {#managing-assets-in-a-library}

في مكتبة Angular، يمكن أن يتضمن الناتج القابل للتوزيع أصولًا إضافية، مثل ملفات السمات المظهرية، أو Sass mixins، أو التوثيق \(مثل سجل التغييرات\).
ينسخ الـ builder الخاص بالمكتبات افتراضيًا ملفات `README.md` و`LICENSE*` من جذر مكتبتك إلى مجلد الناتج، ويضمِّن الأصول المشار إليها بمسارات `url()` نسبية في أوراق أنماط الـ components بوصفها عناوين بيانات (data URL).
لنسخ ملفات إضافية ضمن البناء، اضبط [خيار `assets`](reference/configs/workspace-config#assets-configuration) في هدف `build` الخاص بمكتبتك في `angular.json`:

```json {header: "angular.json"}
{
  "projects": {
    "my-lib": {
      "architect": {
        "build": {
          "builder": "@angular/build:library",
          "options": {
            "tsConfig": "projects/my-lib/tsconfig.lib.json",
            "assets": [
              "projects/my-lib/CHANGELOG.md",
              "projects/my-lib/_index.scss",
              "projects/my-lib/prebuilt-themes",
              {
                "glob": "**/*.scss",
                "input": "projects/my-lib/src/theming",
                "output": "theming"
              }
            ]
          }
        }
      }
    }
  }
}
```

IMPORTANT: عند تضمين أصول إضافية مثل Sass mixins أو CSS المصرَّفة مسبقًا، اكشفها في الحقل [`"exports"`](tools/libraries/angular-package-format#exports) في ملف `package.json` الخاص بمكتبتك.

يدمج الـ builder الخاص بالمكتبات المسارات الفرعية والشروط المخصصة في `"exports"` مع صادرات نقاط الدخول المولَّدة، ما يتيح لك كشف أوراق الأنماط أو الشروط المخصصة إلى جانب نقاط دخول TypeScript:

```json {header: "projects/my-lib/package.json"}
{
  "exports": {
    ".": {
      "sass": "./_index.scss",
      "default": "./src/public-api.ts"
    },
    "./theming": {
      "sass": "./theming/_theming.scss"
    },
    "./prebuilt-themes/indigo-pink.css": {
      "style": "./prebuilt-themes/indigo-pink.css"
    }
  }
}
```

## الـ peer dependencies {#peer-dependencies}

ينبغي أن تدرج مكتبات Angular أي dependencies `@angular/*` تعتمد عليها المكتبة بوصفها peer dependencies.
يضمن هذا أنه عندما تطلب الـ modules Angular، فإنها جميعًا تحصل على الـ module نفسه تمامًا.
وإذا أدرجت مكتبة `@angular/core` في `dependencies` بدلًا من `peerDependencies`، فقد تحصل على module Angular مختلف، ما يؤدي إلى تعطل تطبيقك.

## استخدام مكتبتك الخاصة في التطبيقات {#using-your-own-library-in-applications}

لست مضطرًا إلى نشر مكتبتك على مدير الـ packages npm لاستخدامها في الـ workspace نفسه، لكن عليك بناؤها أولًا.

لاستخدام مكتبتك الخاصة في تطبيق:

- ابنِ المكتبة.
  لا يمكنك استخدام مكتبة قبل بنائها.

```shell
  ng build my-lib
```

- في تطبيقاتك، استورد من المكتبة باسمها:

```ts
import {myExport} from 'my-lib';
```

### بناء مكتبتك وإعادة بنائها {#building-and-rebuilding-your-library}

خطوة البناء مهمة إذا لم تنشر مكتبتك على هيئة npm package ثم تثبّت الـ package مجددًا في تطبيقك من npm.
فمثلًا، إذا استنسخت مستودع git الخاص بك وشغّلت `npm install`، فسيعرض المحرر استيرادات `my-lib` على أنها مفقودة إذا لم تكن قد بنيت مكتبتك بعد.

HELPFUL: عندما تستورد شيئًا من مكتبة في تطبيق Angular، يبحث Angular عن ربط بين اسم المكتبة وموقع على القرص.
عندما تثبّت الـ package الخاص بمكتبة، يكون هذا الربط في المجلد `node_modules`.
أما عندما تبني مكتبتك الخاصة، فعليه أن يعثر على الربط في مسارات `tsconfig`.

توليد مكتبة باستخدام Angular CLI يضيف مسارها تلقائيًا إلى ملف `tsconfig`.
ويستخدم Angular CLI مسارات `tsconfig` ليخبر نظام البناء بمكان العثور على المكتبة.

لمزيد من المعلومات، راجع [نظرة عامة على ربط المسارات](https://www.typescriptlang.org/docs/handbook/module-resolution.html#path-mapping).

يمكنك إعادة بناء مكتبتك كلما أجريت تغييرات عليها، لكن هذه الخطوة الإضافية تستغرق وقتًا.
تحسّن وظيفة _البناء التزايدي_ (incremental build) تجربة تطوير المكتبات.
ففي كل مرة يتغير فيها ملف، يُنفَّذ بناء جزئي يُخرج الملفات المعدَّلة.

يمكن تشغيل عمليات البناء التزايدي على هيئة عملية في الخلفية في بيئة التطوير لديك.
للاستفادة من هذه الميزة، أضف خيار سطر الأوامر `--watch` إلى أمر البناء:

```shell

ng build my-lib --watch

```

IMPORTANT: يستخدم أمر `build` في الـ CLI builder للمكتبات (`@angular/build:library`) يختلف عن ذلك الذي يستخدمه للتطبيقات (`@angular/build:application`).

تُصرَّف المكتبات وتُحزَّم وفق صيغة [Angular Package Format](tools/libraries/angular-package-format)، ما يعني أن شيفرة TypeScript المصدرية تنتج في المكتبة المبنية ناتجًا مختلفًا عما تنتجه في التطبيق المبني.

لهذا السبب، ينبغي ألا يستخدم التطبيق المعتمد على مكتبة إلا ربط مسارات TypeScript يشير إلى _المكتبة المبنية_.
وينبغي _ألا_ يشير ربط مسارات TypeScript إلى ملفات `.ts` المصدرية للمكتبة.

### ربط المكتبات للتطوير المحلي {#linking-libraries-for-local-development}

يشرح هذا القسم كيفية استخدام ميزة الربط المحلي في مدير الـ packages لديك
(مثل [`npm link`](https://docs.npmjs.com/cli/v11/commands/npm-link) أو [`pnpm link`](https://pnpm.io/cli/link)) لاختبار مكتبة Angular مستقلة مع تطبيق خارجي أثناء
التطوير المحلي، دون الاعتماد على بنية الـ workspace الخاص بالمستودع الأحادي (monorepo) أو النشر في سجل npm.

NOTE: إذا كانت مكتبتك وتطبيقك في الـ workspace نفسه الخاص بـ Angular (إعداد المستودع الأحادي)، فإن سير العمل القياسي للمستودع الأحادي يتولى الربط تلقائيًا، وهو أكثر كفاءة بوجه عام. ويكون أسلوب الربط المحلي هذا هو الأنسب عندما:

- تطوّر مكتبة مستقلة وتحتاج إلى اختبار التغييرات مع تطبيق خارجي يستهلكها.
- تختبر تغييرات المكتبة في تطبيق مستهلك خارج الـ workspace الخاص بالمستودع الأحادي.

#### إعداد التطبيق المستهلك {#configuring-the-consuming-application}

لاستخدام المكتبات المربوطة، تحتاج إلى ضبط ملف `angular.json` في تطبيقك بالإعدادات التالية:

```json
{
  "projects": {
    "your-app": {
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "preserveSymlinks": true
          },
          "configurations": {
            "development": {
              "sourceMap": {
                "scripts": true,
                "styles": true,
                "vendor": true
              }
            }
          }
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "options": {
            "prebundle": {
              "exclude": ["my-lib"]
            }
          }
        }
      }
    }
  }
}
```

**شرح خيارات الإعداد:**

- `preserveSymlinks: true`: يوجّه نظام البناء إلى اتباع الروابط الرمزية (symlink) التي أنشأها أمر الربط في مدير الـ packages، بدلًا من تتبعها إلى الموقع الأصلي للرابط. وهذا ضروري لتجنب وجود نسخ متعددة من الـ node packages التابعة.
- `sourceMap.vendor`: تفعيل خرائط المصدر الخاصة بالشيفرة الخارجية (vendor) (وخصوصًا `vendor: true`) لتسهيل تصحيح أخطاء شيفرة المكتبة المربوطة.
- `prebundle.exclude`: يستطيع Angular CLI افتراضيًا تحزيم جميع الـ node dependencies مسبقًا. ويضمن استبعاد مكتبتك مراقبة الشيفرة المصدرية المربوطة وإعادة بنائها بشكل صحيح عند حدوث تغييرات.

## نشر المكتبات {#publishing-libraries}

هناك صيغتا توزيع يمكن استخدامهما عند نشر مكتبة:

| صيغ التوزيع                  | التفاصيل                                                                                                                                                                                                                                                                                                                                                                                                                   |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Partial-Ivy \(موصى بها\)     | تحتوي على شيفرة قابلة للنقل يمكن لتطبيقات Ivy المبنية بأي إصدار من Angular ابتداءً من v12 استهلاكها.                                                                                                                                                                                                                                                                                                                      |
| Full-Ivy                     | تحتوي على تعليمات Angular Ivy داخلية (private). الـ ABI الخاص بالمصرِّف (أي الـ APIs الداخلية لوقت التشغيل التي تستدعيها هذه التعليمات) مستقر عبر إصدارات التصحيح (patch)، لكنه قد يتغير بين الإصدارات الفرعية (minor). تتطلب هذه الصيغة أن تُبنى المكتبة والتطبيق بالإصدار الفرعي نفسه من Angular. وهي مفيدة في البيئات التي تُبنى فيها كل شيفرة المكتبات والتطبيق من المصدر أو تُشارَك في معمارية الواجهات المصغّرة (microfrontend). |

للنشر على npm، استخدم صيغة partial-Ivy لأنها مستقرة بين إصدارات التصحيح من Angular.

تجنب تصريف المكتبات إلى شيفرة full-Ivy إذا كنت تنشرها على npm، لأن تعليمات Ivy المولَّدة تعتمد على الـ ABI الخاص بالمصرِّف (compiler)، الذي قد يتغير بين الإصدارات الفرعية.

## ضمان توافق إصدارات المكتبة {#ensuring-library-version-compatibility}

ينبغي أن يكون إصدار Angular المستخدم لبناء تطبيق مساويًا دائمًا لإصدارات Angular المستخدمة لبناء أي من المكتبات التي يعتمد عليها أو أحدث منها.
فمثلًا، إذا كانت لديك مكتبة تستخدم إصدار Angular 13، فيجب أن يستخدم التطبيق المعتمد عليها إصدار Angular 13 أو أحدث.
لا يدعم Angular استخدام إصدار أقدم للتطبيق.

إذا كنت تنوي نشر مكتبتك على npm، فابنِها باستخدام إعداد `production`، الذي يضبط `"compilationMode": "partial"` افتراضيًا لإصدار شيفرة partial-Ivy.
هذه الصيغة الجزئية مستقرة بين إصدارات Angular المختلفة، ولذلك فهي آمنة للنشر على npm.
تُعالَج الشيفرة المكتوبة بهذه الصيغة أثناء بناء التطبيق باستخدام الإصدار نفسه من مصرِّف (compiler) Angular، ما يضمن أن يستخدم التطبيق وجميع مكتباته إصدارًا واحدًا من Angular.

تجنب تصريف المكتبات إلى شيفرة full-Ivy إذا كنت تنشرها على npm، لأن تعليمات Ivy المولَّدة تعتمد على الـ ABI الخاص بالمصرِّف، الذي قد يتغير بين الإصدارات الفرعية.

إذا لم يسبق لك نشر package في npm، فيجب أن تنشئ حساب مستخدم.
اقرأ المزيد في [نشر الـ npm packages](https://docs.npmjs.com/getting-started/publishing-npm-packages).

## استهلاك شيفرة partial-Ivy خارج Angular CLI {#consuming-partial-ivy-code-outside-the-angular-cli}

يثبّت التطبيق العديد من مكتبات Angular من npm في مجلد `node_modules` الخاص به.
لكن لا يمكن تحزيم الشيفرة في هذه المكتبات مباشرةً مع التطبيق المبني لأنها غير مصرَّفة بالكامل.
لإكمال التصريف، استخدم رابط Angular (Angular linker).

بالنسبة إلى التطبيقات التي لا تستخدم Angular CLI، يتوفر الرابط على هيئة plugin لـ [Babel](https://babeljs.io).
يُستورد الـ plugin من `@angular/compiler-cli/linker/babel`.

يدعم Babel plugin الخاص برابط Angular الـ caching للبناء، ما يعني أن المكتبات لا تحتاج إلى أن يعالجها الرابط إلا مرة واحدة، بصرف النظر عن عمليات npm الأخرى.

مثال على دمج الـ plugin في بناء [webpack](https://webpack.js.org) مخصص بتسجيل الرابط على هيئة plugin لـ [Babel](https://babeljs.io) باستخدام [babel-loader](https://webpack.js.org/loaders/babel-loader/#options).

<docs-code header="webpack.config.mjs" path="adev/src/content/examples/angular-linker-plugin/webpack.config.mjs" region="webpack-config"/>

HELPFUL: يدمج Angular CLI الـ plugin الخاص بالرابط تلقائيًا، لذلك إذا كان مستهلكو مكتبتك يستخدمون الـ CLI، فيمكنهم تثبيت المكتبات المبنية أصلًا على Ivy (Ivy-native) من npm دون أي إعداد إضافي.
