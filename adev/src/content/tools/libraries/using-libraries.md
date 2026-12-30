# استخدام مكتبات Angular المنشورة على npm

عند بناء تطبيق Angular، استفد من المكتبات الرسمية (first-party) المتطورة، ومن منظومة غنية من مكتبات الجهات الخارجية.
[Angular Material][AngularMaterialMain] مثال على مكتبة رسمية متطورة.

## تثبيت المكتبات {#install-libraries}

تُنشر المكتبات على هيئة [npm packages][GuideNpmPackages]، وتأتي عادةً مع الـ schematics التي تدمجها مع Angular CLI.
لدمج شيفرة مكتبة قابلة لإعادة الاستخدام في تطبيق، تحتاج إلى تثبيت الـ package واستيراد الوظائف التي توفرها في الموضع الذي تستخدمها فيه.
لمعظم مكتبات Angular المنشورة، استخدم أمر Angular CLI `ng add <lib_name>`.

يستخدم أمر Angular CLI `ng add` مدير الـ packages لتثبيت الـ package الخاص بالمكتبة، ثم يستدعي الـ schematics المضمَّنة في الـ package لتوليد هياكل أولية أخرى داخل شيفرة المشروع.
من أمثلة مديري الـ packages [npm][NpmjsMain] و[yarn][YarnpkgMain].
وتشمل الهياكل الأولية الإضافية داخل شيفرة المشروع عبارات الاستيراد (import statement) والخطوط والسمات المظهرية (themes).

توفر المكتبة المنشورة عادةً ملف `README` أو توثيقًا آخر يشرح كيفية إضافتها إلى تطبيقك.
للاطلاع على مثال، راجع توثيق [Angular Material][AngularMaterialMain].

### تعريفات أنواع المكتبة {#library-typings}

تتضمن الـ packages الخاصة بالمكتبات عادةً تعريفات الأنواع (typings) في ملفات `.d.ts`؛ راجع الأمثلة في `node_modules/@angular/material`.
إذا لم يتضمن الـ package الخاص بمكتبتك تعريفات أنواع وأظهر الـ IDE أخطاء بسبب ذلك، فقد تحتاج إلى تثبيت الـ package `@types/<lib_name>` مع المكتبة.

فمثلًا، افترض أن لديك مكتبة اسمها `d3`:

```shell

npm install d3 --save
npm install @types/d3 --save-dev

```

الأنواع المعرَّفة في الـ package `@types/` لمكتبة مثبَّتة في الـ workspace تُضاف تلقائيًا إلى إعدادات TypeScript للمشروع الذي يستخدم تلك المكتبة.
يبحث TypeScript افتراضيًا عن الأنواع في المجلد `node_modules/@types`، لذلك لا تحتاج إلى إضافة كل package للأنواع على حدة.

إذا لم تتوفر لمكتبة تعريفات أنواع في `@types/`، فيمكنك استخدامها بإضافة تعريفات أنواعها يدويًا.
للقيام بذلك:

1. أنشئ ملف `typings.d.ts` في مجلد `src/`.
   يُضمَّن هذا الملف تلقائيًا بوصفه ملف تعريفات أنواع عامًا.

1. أضف الشيفرة التالية في `src/typings.d.ts`:

   ```ts
   declare module 'host' {
     export interface Host {
       protocol?: string;
       hostname?: string;
       pathname?: string;
     }
     export function parse(url: string, queryString?: string): Host;
   }
   ```

1. في الـ component أو الملف الذي يستخدم المكتبة، أضف الشيفرة التالية:

   ```ts
   import * as host from 'host';
   const parsedUrl = host.parse('https://angular.dev');
   console.log(parsedUrl.hostname);
   ```

عرّف المزيد من الأنواع حسب الحاجة.

## تحديث المكتبات {#updating-libraries}

يستطيع ناشر المكتبة تحديثها، كما أن لها dependencies خاصة بها يجب إبقاؤها محدَّثة.
للتحقق من وجود تحديثات لمكتباتك المثبَّتة، استخدم أمر Angular CLI [`ng update`][CliUpdate].

استخدم أمر Angular CLI `ng update <lib_name>` لتحديث إصدارات المكتبات كلٍّ على حدة.
يتحقق Angular CLI من أحدث إصدار منشور للمكتبة، فإذا كان أحدث من الإصدار المثبَّت لديك، نزّله وحدّث ملف `package.json` ليطابق أحدث إصدار.

عند تحديث Angular إلى إصدار جديد، عليك التأكد من أن المكتبات التي تستخدمها محدَّثة.
وإذا كانت بين المكتبات dependencies متبادلة، فقد تضطر إلى تحديثها بترتيب معين.
راجع [دليل تحديث Angular][AngularUpdateMain] للمساعدة.

## إضافة مكتبة إلى النطاق العام لوقت التشغيل {#adding-a-library-to-the-runtime-global-scope}

إذا لم تكن مكتبة JavaScript قديمة مستوردة في تطبيق، فيمكنك إضافتها إلى النطاق العام (global scope) لوقت التشغيل (runtime) وتحميلها كما لو أُضيفت في وسم script.
اضبط Angular CLI ليفعل ذلك في وقت البناء (build time) باستخدام الخيارين `scripts` و`styles` لهدف البناء في ملف إعدادات البناء للـ workspace [`angular.json`][GuideWorkspaceConfig].

فمثلًا، لاستخدام مكتبة [Bootstrap 4][GetbootstrapDocs40GettingStartedIntroduction]

1. ثبّت المكتبة والـ dependencies المرتبطة بها باستخدام مدير الـ packages npm:

   ```shell
     npm install jquery --save
     npm install popper.js --save
     npm install bootstrap --save
   ```

1. في ملف الإعدادات `angular.json`، أضف ملفات السكربت المرتبطة إلى المصفوفة `scripts`:

   ```json
     "scripts": [
         "node_modules/jquery/dist/jquery.slim.js",
         "node_modules/popper.js/dist/umd/popper.js",
         "node_modules/bootstrap/dist/js/bootstrap.js"
       ],
   ```

1. أضف ملف CSS `bootstrap.css` إلى المصفوفة `styles`:

   ```json
     "styles": [
         "node_modules/bootstrap/dist/css/bootstrap.css",
         "src/styles.css"
     ],
   ```

1. شغّل أمر Angular CLI `ng serve` أو أعد تشغيله لترى Bootstrap 4 يعمل في تطبيقك.

### استخدام مكتبات النطاق العام لوقت التشغيل داخل تطبيقك {#using-runtime-global-libraries-inside-your-app}

بعد استيراد مكتبة باستخدام المصفوفة (array) "scripts"، **لا** تستوردها بعبارة استيراد (import statement) في شيفرة TypeScript.
المقطع التالي مثال على عبارة استيراد.

```ts
import * as $ from 'jquery';
```

إذا استوردتها بعبارات استيراد، فستحصل على نسختين مختلفتين من المكتبة: واحدة مستوردة بوصفها مكتبة عامة، وأخرى مستوردة بوصفها module.
وهذا سيئ على وجه الخصوص للمكتبات ذات الـ plugins، مثل jQuery، لأن كل نسخة تتضمن plugins مختلفة.

بدلًا من ذلك، شغّل `npm install @types/jquery` لتنزيل تعريفات الأنواع لمكتبتك، وأضف `"jquery"` إلى المصفوفة `types` في `tsconfig.app.json`، ثم اتبع خطوات تثبيت المكتبة.
يمنحك هذا الوصول إلى المتغيرات (variable) العامة التي تكشفها تلك المكتبة.

### تعريف أنواع مكتبات النطاق العام لوقت التشغيل {#defining-typings-for-runtime-global-libraries}

إذا لم تكن للمكتبة العامة التي تحتاج إليها تعريفات أنواع عامة، فيمكنك التصريح بها يدويًا بالنوع `any` في `src/typings.d.ts`.

على سبيل المثال:

```ts
declare var libraryName: any;
```

توسّع بعض السكربتات مكتبات أخرى؛ كما هو الحال مع jQuery plugins:

```ts
$('.test').myPlugin();
```

في هذه الحالة، لا يتضمن الـ package `@types/jquery` المثبَّت `myPlugin`، لذلك تحتاج إلى إضافة واجهة (interface) في `src/typings.d.ts`.
على سبيل المثال:

```ts
interface JQuery {
  myPlugin(options?: any): any;
}
```

إذا لم تضف الواجهة الخاصة بالامتداد المعرَّف في السكربت، فسيعرض الـ IDE خطأً:

```text

[TS][Error] Property 'myPlugin' does not exist on type 'JQuery'

```

[CliUpdate]: cli/update 'ng update | CLI |Angular'
[GuideNpmPackages]: reference/configs/npm-packages 'Workspace npm dependencies | Angular'
[GuideWorkspaceConfig]: reference/configs/workspace-config 'Angular workspace configuration | Angular'
[Resources]: resources 'Explore Angular Resources | Angular'
[AngularMaterialMain]: https://material.angular.dev 'Angular Material | Angular'
[AngularUpdateMain]: /update-guide 'Angular Update Guide | Angular'
[GetbootstrapDocs40GettingStartedIntroduction]: https://getbootstrap.com/docs/4.0/getting-started/introduction 'Introduction | Bootstrap'
[NpmjsMain]: https://www.npmjs.com 'npm'
[YarnpkgMain]: https://yarnpkg.com ' Yarn'
