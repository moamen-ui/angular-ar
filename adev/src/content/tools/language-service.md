# خدمة لغة Angular

توفّر خدمة لغة Angular (Angular Language Service) لمحررات الشيفرة وسيلة للحصول على الإكمال التلقائي والأخطاء والتلميحات والتنقل داخل قوالب (templates) Angular.
وهي تعمل مع القوالب الخارجية في ملفات HTML منفصلة، ومع القوالب المضمّنة أيضًا.

## ضبط خيارات المصرِّف لخدمة لغة Angular {#configuring-compiler-options-for-the-angular-language-service}

لتفعيل أحدث ميزات خدمة اللغة، اضبط الخيار `strictTemplates` في `tsconfig.json` بتعيين `strictTemplates` إلى `true`، كما في المثال التالي:

```json

"angularCompilerOptions": {
  "strictTemplates": true
}

```

لمزيد من المعلومات، راجع دليل [خيارات مصرِّف Angular](reference/configs/angular-compiler-options).

## الميزات {#features}

يكتشف محررك تلقائيًا أنك تفتح ملف Angular.
ثم يستخدم خدمة لغة Angular لقراءة ملف `tsconfig.json`، والعثور على جميع القوالب الموجودة في تطبيقك، وبعدها يقدّم خدمات اللغة لأي قالب تفتحه.

تشمل خدمات اللغة:

- قوائم الإكمال
- رسائل تشخيص AOT
- المعلومات السريعة
- الانتقال إلى التعريف

### الإكمال التلقائي {#autocompletion}

يمكن للإكمال التلقائي أن يسرّع عملية التطوير بتقديم الاحتمالات والتلميحات المناسبة للسياق أثناء الكتابة.
يُظهر هذا المثال الإكمال التلقائي داخل استيفاء نصي (interpolation).
أثناء الكتابة، يمكنك الضغط على مفتاح tab للإكمال.

<img alt="الإكمال التلقائي" src="assets/images/guide/language-service/language-completion.gif">

هناك أيضًا إكمال داخل العناصر.
سيظهر في قائمة الإكمال أي عنصر لديك يُستخدم محدِّدًا (selector) لمكوّن (component).

### التحقق من الأخطاء {#error-checking}

يمكن لخدمة لغة Angular أن تنبّهك مسبقًا إلى الأخطاء في شيفرتك.
في هذا المثال، لا يعرف Angular ما هو `orders` ولا من أين يأتي.

<img alt="التحقق من الأخطاء" src="assets/images/guide/language-service/language-error.gif">

### المعلومات السريعة والتنقل {#quick-info-and-navigation}

تتيح لك ميزة المعلومات السريعة تمرير المؤشر لمعرفة مصدر المكوّنات والموجّهات (directives) والوحدات (modules).
ويمكنك بعد ذلك النقر على "Go to definition" أو الضغط على F12 للانتقال مباشرة إلى التعريف.

<img alt="التنقل" src="assets/images/guide/language-service/language-navigation.gif">

## خدمة لغة Angular في محررك {#angular-language-service-in-your-editor}

تتوفر خدمة لغة Angular حاليًا في صورة إضافة لكل من [Visual Studio Code](https://code.visualstudio.com) و[WebStorm](https://www.jetbrains.com/webstorm) و[Sublime Text](https://www.sublimetext.com) و[Zed](https://zed.dev) و[Neovim](https://neovim.io) و[Eclipse IDE](https://www.eclipse.org/eclipseide).

NOTE: يتولى فريق Angular صيانة إضافة Visual Studio Code وتوزيعها، وهي مدعومة في Visual Studio Code والمحررات المبنية على VS Code مثل Cursor وAntigravity. أما التكاملات مع المحررات الأخرى فيتولى صيانتها مورّدو تلك المحررات أو المجتمع. أبلغ القائمين على صيانتها بالمشكلات الخاصة بتلك التكاملات.

### Visual Studio Code

في [Visual Studio Code](https://code.visualstudio.com)، ثبّت الإضافة من [Extensions: Marketplace](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template).
افتح المتجر من المحرر باستخدام أيقونة Extensions في لوحة القائمة اليسرى، أو استخدم VS Quick Open \(⌘+P على Mac، وCTRL+P على Windows\) واكتب "? ext".
ابحث في المتجر عن إضافة Angular Language Service، ثم انقر على زر **Install**.

يتولى فريق Angular صيانة تكامل Visual Studio Code مع خدمة لغة Angular وتوزيعه.

### Visual Studio

في [Visual Studio](https://visualstudio.microsoft.com)، ثبّت الإضافة من [Extensions: Marketplace](https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.AngularLanguageService).
افتح المتجر من المحرر باختيار Extensions من لوحة القائمة العلوية، ثم اختيار Manage Extensions.
ابحث في المتجر عن إضافة Angular Language Service، ثم انقر على زر **Install**.

تتولى Microsoft صيانة تكامل Visual Studio مع خدمة لغة Angular وتوزيعه بمساعدة من فريق Angular.
اطّلع على المشروع [هنا](https://github.com/microsoft/vs-ng-language-service).

### WebStorm

في [WebStorm](https://www.jetbrains.com/webstorm)، فعّل الإضافة [Angular and AngularJS](https://plugins.jetbrains.com/plugin/6971-angular-and-angularjs).

منذ WebStorm 2019.1، لم تعد الحزمة `@angular/language-service` مطلوبة، وينبغي إزالتها من ملف `package.json`.

### Sublime Text

في [Sublime Text](https://www.sublimetext.com)، لا تدعم خدمة اللغة سوى القوالب المضمّنة عند تثبيتها كإضافة.
تحتاج إلى إضافة Sublime مخصصة \(أو إلى تعديلات على الإضافة الحالية\) للحصول على الإكمال في ملفات HTML.

لاستخدام خدمة اللغة مع القوالب المضمّنة، يجب أولًا أن تثبّت إضافة تتيح استخدام TypeScript، ثم تثبّت إضافة خدمة لغة Angular.
بدءًا من TypeScript 2.3، صار لدى TypeScript نموذج إضافات يمكن لخدمة اللغة استخدامه.

1. ثبّت أحدث إصدار من TypeScript في مجلد `node_modules` محلي:

   ```shell
   npm install --save-dev typescript
   ```

1. ثبّت حزمة خدمة لغة Angular في الموقع نفسه:

   ```shell

   npm install --save-dev @angular/language-service

   ```

1. بعد تثبيت الحزمة، أضف ما يلي إلى القسم `"compilerOptions"` في ملف `tsconfig.json` الخاص بمشروعك.

   ```json {header:"tsconfig.json"}
   "plugins": [
     {"name": "@angular/language-service"}
   ]
   ```

1. في تفضيلات المستخدم في محررك \(`Cmd+,` أو `Ctrl+,`\)، أضف ما يلي:

   ```json {header:"Sublime Text user preferences"}

   "typescript-tsdk": "<path to your folder>/node_modules/typescript/lib"

   ```

يتيح هذا لخدمة لغة Angular تقديم رسائل التشخيص والإكمال في ملفات `.ts`.

### Eclipse IDE

إما أن تثبّت مباشرة حزمة "Eclipse IDE for Web and JavaScript developers" التي تأتي متضمنةً Angular Language Server، أو، إن كنت تستخدم حزمة أخرى من حزم Eclipse IDE، أن تستخدم Help > Eclipse Marketplace للعثور على [Eclipse Wild Web Developer](https://marketplace.eclipse.org/content/wild-web-developer-html-css-javascript-typescript-nodejs-angular-json-yaml-kubernetes-xml) وتثبيته.

### Neovim

#### Conquer of Completion مع Node.js {#conquer-of-completion-with-nodejs}

تستخدم خدمة لغة Angular الخادم tsserver، وهو لا يتبع مواصفات LSP بدقة. لذلك إذا كنت تستخدم neovim أو vim مع JavaScript أو TypeScript أو Angular، فقد تجد أن [Conquer of Completion](https://github.com/neoclide/coc.nvim) (COC) يقدّم أكمل تنفيذ لخدمة لغة Angular وtsserver. وذلك لأن COC ينقل تنفيذ VSCode الخاص بـ tsserver، وهو التنفيذ الذي يراعي طريقة عمل tsserver.

1. [أعِدّ coc.nvim](https://github.com/neoclide/coc.nvim)

2. اضبط خدمة لغة Angular

   بعد التثبيت، شغّل أمر سطر أوامر vim المسمى `CocConfig` لفتح ملف الإعدادات `coc-settings.json`، ثم أضف الخاصية angular.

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

HELPFUL: ينبغي أن يشير المساران `/usr/local/lib/node_modules/typescript/lib` و`/usr/local/lib/node_modules/@angular/language-server/bin` أعلاه إلى موقع وحدات node العامة لديك، وقد يكون مختلفًا.

#### دعم LSP المدمج في Neovim {#built-in-neovim-lsp}

يمكن استخدام خدمة لغة Angular مع Neovim باستخدام الإضافة [nvim-lspconfig](https://github.com/neovim/nvim-lspconfig).

1. [ثبّت nvim-lspconfig](https://github.com/neovim/nvim-lspconfig?tab=readme-ov-file#install)

2. [اضبط angularls في nvim-lspconfig](https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#angularls)

### Zed

في [Zed](https://zed.dev)، ثبّت الإضافة التي يتولى المجتمع صيانتها من [Extensions: Marketplace](https://zed.dev/extensions/angular).

## كيف تعمل خدمة اللغة {#how-the-language-service-works}

عندما تستخدم محررًا مزوّدًا بخدمة لغة، يشغّل المحرر عملية منفصلة لخدمة اللغة ويتواصل معها عبر [RPC](https://en.wikipedia.org/wiki/Remote_procedure_call)، باستخدام [Language Server Protocol](https://microsoft.github.io/language-server-protocol).
وعندما تكتب في المحرر، يرسل المحرر المعلومات إلى عملية خدمة اللغة لتتبّع حالة مشروعك.

عندما تستدعي قائمة إكمال داخل قالب، يحلل المحرر القالب أولًا إلى [شجرة صياغة مجردة (AST)](https://en.wikipedia.org/wiki/Abstract_syntax_tree) خاصة بـ HTML.
يفسّر مصرِّف Angular تلك الشجرة لتحديد السياق: الوحدة التي ينتمي إليها القالب، والنطاق الحالي، ومحدِّد المكوّن، وموضع المؤشر في شجرة AST للقالب.
وعندئذٍ يمكنه تحديد الرموز التي يُحتمل أن تأتي في ذلك الموضع.

يصبح الأمر أكثر تعقيدًا قليلًا إذا كنت داخل استيفاء نصي.
فإذا كان لديك الاستيفاء `{{data.---}}` داخل `div` وتحتاج إلى قائمة الإكمال بعد `data.---`، فلن يستطيع المصرِّف استخدام شجرة AST الخاصة بـ HTML للعثور على الإجابة.
إذ لا تستطيع شجرة AST الخاصة بـ HTML أن تخبر المصرِّف إلا بوجود نص يحتوي على المحارف "`{{data.---}}`".
وهنا ينتج محلل القوالب شجرة AST للتعبير، تكون موجودة داخل شجرة AST للقالب.
ثم تنظر خدمة لغة Angular إلى `data.---` ضمن سياقه، وتسأل خدمة لغة TypeScript عن أعضاء `data`، وتعيد قائمة الاحتمالات.

## مزيد من المعلومات {#more-information}

- للحصول على معلومات أعمق حول التنفيذ، راجع [الشيفرة المصدرية لخدمة لغة Angular](https://github.com/angular/angular/blob/main/packages/language-service/src)
- للمزيد عن اعتبارات التصميم ومقاصده، راجع [توثيق التصميم هنا](https://github.com/angular/vscode-ng-language-service/wiki/Design)
