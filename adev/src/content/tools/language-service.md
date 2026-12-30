# Angular Language Service

يوفّر Angular Language Service لمحررات الشيفرة وسيلة للحصول على الإكمال التلقائي والأخطاء والتلميحات والتنقل داخل الـ templates في Angular.
وهو يعمل مع الـ templates الخارجية في ملفات HTML منفصلة، ومع الـ templates المضمّنة (inline) أيضًا.

## ضبط خيارات المصرِّف لـ Angular Language Service {#configuring-compiler-options-for-the-angular-language-service}

لتفعيل أحدث ميزات الـ Language Service، اضبط الخيار `strictTemplates` في `tsconfig.json` بتعيين `strictTemplates` إلى `true`، كما في المثال التالي:

```json

"angularCompilerOptions": {
  "strictTemplates": true
}

```

لمزيد من المعلومات، راجع دليل [خيارات مصرِّف (compiler) Angular](reference/configs/angular-compiler-options).

## الميزات {#features}

يكتشف محررك تلقائيًا أنك تفتح ملف Angular.
ثم يستخدم Angular Language Service لقراءة ملف `tsconfig.json`، والعثور على جميع الـ templates الموجودة في تطبيقك، وبعدها يقدّم الـ language services لأي template تفتحه.

تشمل الـ language services:

- قوائم الإكمال
- رسائل تشخيص AOT
- المعلومات السريعة
- الانتقال إلى التعريف

### الإكمال التلقائي {#autocompletion}

يمكن للإكمال التلقائي أن يسرّع عملية التطوير بتقديم الاحتمالات والتلميحات المناسبة للسياق أثناء الكتابة.
يُظهر هذا المثال الإكمال التلقائي داخل الـ interpolation.
أثناء الكتابة، يمكنك الضغط على مفتاح tab للإكمال.

<img alt="الإكمال التلقائي" src="assets/images/guide/language-service/language-completion.gif">

هناك أيضًا إكمال داخل العناصر (element).
سيظهر في قائمة الإكمال أي عنصر لديك يُستخدم كـ selector لـ component.

### التحقق من الأخطاء {#error-checking}

يمكن لـ Angular Language Service أن ينبّهك مسبقًا إلى الأخطاء في شيفرتك.
في هذا المثال، لا يعرف Angular ما هو `orders` ولا من أين يأتي.

<img alt="التحقق من الأخطاء" src="assets/images/guide/language-service/language-error.gif">

### المعلومات السريعة والتنقل {#quick-info-and-navigation}

تتيح لك ميزة المعلومات السريعة تمرير المؤشر لمعرفة مصدر الـ components والـ directives والـ modules.
ويمكنك بعد ذلك النقر على "Go to definition" أو الضغط على F12 للانتقال مباشرة إلى التعريف.

<img alt="التنقل" src="assets/images/guide/language-service/language-navigation.gif">

## Angular Language Service في محررك {#angular-language-service-in-your-editor}

يتوفر Angular Language Service حاليًا في صورة إضافة لكل من [Visual Studio Code](https://code.visualstudio.com) و[WebStorm](https://www.jetbrains.com/webstorm) و[Sublime Text](https://www.sublimetext.com) و[Zed](https://zed.dev) و[Neovim](https://neovim.io) و[Eclipse IDE](https://www.eclipse.org/eclipseide).

NOTE: يتولى فريق Angular صيانة إضافة Visual Studio Code وتوزيعها، وهي مدعومة في Visual Studio Code والمحررات المبنية على VS Code مثل Cursor وAntigravity. أما التكاملات مع المحررات الأخرى فيتولى صيانتها مورّدو تلك المحررات أو المجتمع. أبلغ القائمين على صيانتها بالمشكلات الخاصة بتلك التكاملات.

### Visual Studio Code

في [Visual Studio Code](https://code.visualstudio.com)، ثبّت الإضافة من [Extensions: Marketplace](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template).
افتح المتجر من المحرر باستخدام أيقونة Extensions في لوحة القائمة اليسرى، أو استخدم VS Quick Open \(⌘+P على Mac، وCTRL+P على Windows\) واكتب "? ext".
ابحث في المتجر عن إضافة Angular Language Service، ثم انقر على زر **Install**.

يتولى فريق Angular صيانة تكامل Visual Studio Code مع Angular Language Service وتوزيعه.

### Visual Studio

في [Visual Studio](https://visualstudio.microsoft.com)، ثبّت الإضافة من [Extensions: Marketplace](https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.AngularLanguageService).
افتح المتجر من المحرر باختيار Extensions من لوحة القائمة العلوية، ثم اختيار Manage Extensions.
ابحث في المتجر عن إضافة Angular Language Service، ثم انقر على زر **Install**.

تتولى Microsoft صيانة تكامل Visual Studio مع Angular Language Service وتوزيعه بمساعدة من فريق Angular.
اطّلع على المشروع [هنا](https://github.com/microsoft/vs-ng-language-service).

### WebStorm

في [WebStorm](https://www.jetbrains.com/webstorm)، فعّل الـ plugin [Angular and AngularJS](https://plugins.jetbrains.com/plugin/6971-angular-and-angularjs).

منذ WebStorm 2019.1، لم يعد الـ package `@angular/language-service` مطلوبًا، وينبغي إزالته من ملف `package.json`.

### Sublime Text

في [Sublime Text](https://www.sublimetext.com)، لا يدعم الـ Language Service سوى الـ templates المضمّنة (inline) عند تثبيته كـ plugin.
تحتاج إلى plugin مخصص لـ Sublime \(أو إلى تعديلات على الـ plugin الحالي\) للحصول على الإكمال في ملفات HTML.

لاستخدام الـ Language Service مع الـ templates المضمّنة، يجب أولًا أن تثبّت إضافة تتيح استخدام TypeScript، ثم تثبّت الـ plugin الخاص بـ Angular Language Service.
بدءًا من TypeScript 2.3، صار لدى TypeScript نموذج plugins يمكن لـ language service استخدامه.

1. ثبّت أحدث إصدار من TypeScript في مجلد `node_modules` محلي:

   ```shell
   npm install --save-dev typescript
   ```

1. ثبّت الـ package الخاص بـ Angular Language Service في الموقع نفسه:

   ```shell

   npm install --save-dev @angular/language-service

   ```

1. بعد تثبيت الـ package، أضف ما يلي إلى القسم `"compilerOptions"` في ملف `tsconfig.json` الخاص بمشروعك.

   ```json {header:"tsconfig.json"}
   "plugins": [
     {"name": "@angular/language-service"}
   ]
   ```

1. في تفضيلات المستخدم في محررك \(`Cmd+,` أو `Ctrl+,`\)، أضف ما يلي:

   ```json {header:"Sublime Text user preferences"}

   "typescript-tsdk": "<path to your folder>/node_modules/typescript/lib"

   ```

يتيح هذا لـ Angular Language Service تقديم رسائل التشخيص والإكمال في ملفات `.ts`.

### Eclipse IDE

إما أن تثبّت مباشرة package "Eclipse IDE for Web and JavaScript developers" الذي يأتي متضمنًا Angular Language Server، أو، إن كنت تستخدم package آخر من الـ packages الخاصة بـ Eclipse IDE، أن تستخدم Help > Eclipse Marketplace للعثور على [Eclipse Wild Web Developer](https://marketplace.eclipse.org/content/wild-web-developer-html-css-javascript-typescript-nodejs-angular-json-yaml-kubernetes-xml) وتثبيته.

### Neovim

#### Conquer of Completion مع Node.js {#conquer-of-completion-with-nodejs}

يستخدم Angular Language Service الخادم tsserver، وهو لا يتبع مواصفات LSP بدقة. لذلك إذا كنت تستخدم neovim أو vim مع JavaScript أو TypeScript أو Angular، فقد تجد أن [Conquer of Completion](https://github.com/neoclide/coc.nvim) (COC) يقدّم أكمل تنفيذ لـ Angular Language Service وtsserver. وذلك لأن COC ينقل تنفيذ VSCode الخاص بـ tsserver، وهو التنفيذ الذي يراعي طريقة عمل tsserver.

1. [أعِدّ coc.nvim](https://github.com/neoclide/coc.nvim)

2. اضبط Angular Language Service

   بعد التثبيت، شغّل أمر سطر أوامر vim المسمى `CocConfig` لفتح ملف الإعدادات `coc-settings.json`، ثم أضف الخاصية (property) angular.

   احرص على استبدال المسارات بالمسارات الصحيحة لمجلدات `node_modules` العامة لديك، بحيث تشير إلى المجلدات التي تحتوي على `tsserver` و`ngserver` على التوالي.

   ```json {header:"CocConfig example file coc-settings.json"}
   {
     "languageserver": {
       "angular": {
         "command": "ngserver",
         "args": [
           "--stdio",
           "--tsProbeLocations",
           "/usr/local/lib/node_modules/typescript/lib/CHANGE/THIS/TO/YOUR/GLOBAL/NODE_MODULES",
           "--ngProbeLocations",
           "/usr/local/lib/node_modules/@angular/language-server/bin/CHANGE/THIS/TO/YOUR/GLOBAL/NODE_MODULES"
         ],
         "filetypes": ["ts", "typescript", "html"],
         "trace.server.verbosity": "verbose"
       }
     }
   }
   ```

HELPFUL: ينبغي أن يشير المساران `/usr/local/lib/node_modules/typescript/lib` و`/usr/local/lib/node_modules/@angular/language-server/bin` أعلاه إلى موقع الـ node modules العامة لديك، وقد يكون مختلفًا.

#### دعم LSP المدمج في Neovim {#built-in-neovim-lsp}

يمكن استخدام Angular Language Service مع Neovim باستخدام الـ plugin [nvim-lspconfig](https://github.com/neovim/nvim-lspconfig).

1. [ثبّت nvim-lspconfig](https://github.com/neovim/nvim-lspconfig?tab=readme-ov-file#install)

2. [اضبط angularls في nvim-lspconfig](https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#angularls)

### Zed

في [Zed](https://zed.dev)، ثبّت الإضافة التي يتولى المجتمع صيانتها من [Extensions: Marketplace](https://zed.dev/extensions/angular).

## كيف يعمل الـ Language Service {#how-the-language-service-works}

عندما تستخدم محررًا مزوّدًا بـ language service، يشغّل المحرر عملية منفصلة لـ language service ويتواصل معها عبر [RPC](https://en.wikipedia.org/wiki/Remote_procedure_call)، باستخدام [Language Server Protocol](https://microsoft.github.io/language-server-protocol).
وعندما تكتب في المحرر، يرسل المحرر المعلومات إلى عملية الـ language service لتتبّع حالة (state) مشروعك.

عندما تستدعي قائمة إكمال داخل template، يحلل المحرر الـ template أولًا إلى [abstract syntax tree (AST)](https://en.wikipedia.org/wiki/Abstract_syntax_tree) خاص بـ HTML.
يفسّر مصرِّف (compiler) Angular تلك الشجرة (tree) لتحديد السياق: الـ module الذي ينتمي إليه الـ template، والنطاق الحالي، والـ selector الخاص بالـ component، وموضع المؤشر في الـ AST الخاص بالـ template.
وعندئذٍ يمكنه تحديد الرموز التي يُحتمل أن تأتي في ذلك الموضع.

يصبح الأمر أكثر تعقيدًا قليلًا إذا كنت داخل الـ interpolation.
فإذا كان لديك الـ interpolation `{{data.---}}` داخل `div` وتحتاج إلى قائمة الإكمال بعد `data.---`، فلن يستطيع المصرِّف استخدام الـ AST الخاص بـ HTML للعثور على الإجابة.
إذ لا يستطيع الـ AST الخاص بـ HTML أن يخبر المصرِّف إلا بوجود نص يحتوي على المحارف "`{{data.---}}`".
وهنا ينتج الـ template parser شجرة AST للتعبير (expression)، وتكون موجودة داخل الـ AST الخاص بالـ template.
ثم ينظر Angular Language Service إلى `data.---` ضمن سياقه، ويسأل TypeScript Language Service عن أعضاء `data`، ويعيد قائمة الاحتمالات.

## مزيد من المعلومات {#more-information}

- للحصول على معلومات أعمق حول التنفيذ، راجع [الشيفرة المصدرية لـ Angular Language Service](https://github.com/angular/angular/blob/main/packages/language-service/src)
- للمزيد عن اعتبارات التصميم ومقاصده، راجع [توثيق التصميم هنا](https://github.com/angular/vscode-ng-language-service/wiki/Design)
