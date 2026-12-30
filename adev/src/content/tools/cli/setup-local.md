# إعداد البيئة المحلية والـ workspace

يشرح هذا الدليل كيفية إعداد بيئتك لتطوير Angular باستخدام [Angular CLI](cli 'مرجع أوامر CLI').
ويتضمن معلومات عن تثبيت CLI، وإنشاء workspace أولي وتطبيق ابتدائي، وتشغيل ذلك التطبيق محليًا للتحقق من إعدادك.

<docs-callout title="جرّب Angular دون إعداد محلي">

إذا كنت جديدًا على Angular، فقد ترغب في البدء بصفحة [جرّبه الآن!](tutorials/learn-angular)، التي تعرّفك بأساسيات Angular في متصفحك.
يستفيد هذا الدرس التعليمي المستقل من بيئة [StackBlitz](https://stackblitz.com) التفاعلية للتطوير عبر الإنترنت.
لا تحتاج إلى إعداد بيئتك المحلية حتى تصبح جاهزًا.

</docs-callout>

## قبل أن تبدأ {#before-you-start}

لاستخدام Angular CLI، ينبغي أن تكون ملمًّا بما يلي:

<docs-pill-row>
  <docs-pill href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" title="JavaScript"/>
  <docs-pill href="https://developer.mozilla.org/en-US/docs/Web/HTML" title="HTML"/>
  <docs-pill href="https://developer.mozilla.org/en-US/docs/Web/CSS" title="CSS"/>
</docs-pill-row>

ينبغي أيضًا أن تكون معتادًا على استخدام أدوات سطر الأوامر (CLI) وأن يكون لديك فهم عام لصدفات الأوامر.
ومعرفة [TypeScript](https://www.typescriptlang.org) مفيدة، لكنها ليست شرطًا.

## الـ dependencies {#dependencies}

لتثبيت Angular CLI على جهازك المحلي، تحتاج إلى تثبيت [Node.js](https://nodejs.org/).
يستخدم Angular CLI بيئة Node والـ package manager المرتبط بها، npm، لتثبيت أدوات JavaScript وتشغيلها خارج المتصفح.

[نزّل Node.js وثبّته](https://nodejs.org/en/download)، وسيتضمن أيضًا أداة `npm` التي تعمل من سطر الأوامر.
يتطلب Angular إصدارًا من Node.js يكون [LTS نشطًا أو LTS في مرحلة الصيانة](https://nodejs.org/en/about/previous-releases).
راجع دليل [توافق إصدارات Angular](reference/versions) لمزيد من المعلومات.

## تثبيت Angular CLI {#install-the-angular-cli}

لتثبيت Angular CLI، افتح نافذة طرفية ونفّذ الأمر التالي:

<docs-code-multifile>
   <docs-code
     header="npm"
     language="shell"
     >
     npm install -g @angular/cli
     </docs-code>
   <docs-code
     header="pnpm"
     language="shell"
     >
     pnpm install -g @angular/cli
     </docs-code>
   <docs-code
     header="yarn"
     language="shell"
     >
     yarn global add @angular/cli
     </docs-code>
   <docs-code
     header="bun"
     language="shell"
     >
     bun install -g @angular/cli
     </docs-code>

 </docs-code-multifile>

### سياسة تنفيذ Powershell {#powershell-execution-policy}

في أجهزة Windows العميلة، يكون تنفيذ سكربتات PowerShell معطّلًا افتراضيًا، لذا قد يفشل الأمر أعلاه بخطأ.
للسماح بتنفيذ سكربتات PowerShell، وهو أمر لازم للملفات التنفيذية العامة في npm، يجب عليك ضبط <a href="https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies" target="_blank">سياسة التنفيذ</a> التالية:

```sh

Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

```

اقرأ بعناية الرسالة التي تظهر بعد تنفيذ الأمر واتبع التعليمات. وتأكد من أنك تفهم ما يترتب على ضبط سياسة التنفيذ.

### أذونات Unix {#unix-permissions}

في بعض الأنظمة الشبيهة بـ Unix، قد تكون السكربتات العامة مملوكة للمستخدم الجذر (root)، ولذلك قد يفشل الأمر أعلاه بخطأ في الأذونات.
نفّذ الأمر باستخدام `sudo` لتشغيله بصفة المستخدم الجذر، وأدخل كلمة المرور عندما يُطلب منك ذلك:

<docs-code-multifile>
   <docs-code
     header="npm"
     language="shell"
     >
     sudo npm install -g @angular/cli
     </docs-code>
   <docs-code
     header="pnpm"
     language="shell"
     >
     sudo pnpm install -g @angular/cli
     </docs-code>
   <docs-code
     header="yarn"
     language="shell"
     >
     sudo yarn global add @angular/cli
     </docs-code>
   <docs-code
     header="bun"
     language="shell"
     >
     sudo bun install -g @angular/cli
     </docs-code>

 </docs-code-multifile>

تأكد من أنك تفهم ما يترتب على تنفيذ الأوامر بصفة المستخدم الجذر.

## إنشاء workspace وتطبيق أولي {#create-a-workspace-and-initial-application}

تُطوَّر التطبيقات في سياق **workspace** في Angular.

لإنشاء workspace جديد وتطبيق ابتدائي، نفّذ أمر CLI `ng new` وأعطِه الاسم `my-app`، كما هو موضح هنا، ثم أجب عن الأسئلة المتعلقة بالميزات المراد تضمينها:

```shell

ng new my-app

```

يثبّت Angular CLI الـ packages اللازمة لـ Angular من npm والـ dependencies الأخرى.
وقد يستغرق ذلك بضع دقائق.

ينشئ الـ CLI workspace جديدًا وتطبيق ترحيب صغيرًا في مجلد جديد يحمل اسم الـ workspace نفسه، جاهزًا للتشغيل.
انتقل إلى المجلد الجديد حتى تستخدم الأوامر اللاحقة هذا الـ workspace.

```shell

cd my-app

```

## تشغيل التطبيق {#run-the-application}

يتضمن Angular CLI خادم تطوير (development server) يتيح لك بناء تطبيقك وتشغيله محليًا. نفّذ الأمر التالي:

```shell

ng serve --open

```

يشغّل الأمر `ng serve` الخادم، ويراقب ملفاتك، ويعيد بناء التطبيق وتحميل المتصفح كلما أجريت تغييرات على تلك الملفات.

يفتح الخيار `--open` (أو `-o` اختصارًا) متصفحك تلقائيًا على `http://localhost:4200/` لعرض التطبيق المولَّد.

## الـ workspaces وملفات المشروع {#workspaces-and-project-files}

ينشئ الأمر [`ng new`](cli/new) مجلد [Angular workspace](reference/configs/workspace-config) ويولّد تطبيقًا جديدًا داخله.
يمكن أن يحتوي الـ workspace على عدة تطبيقات ومكتبات.
ويكون التطبيق الأولي الذي ينشئه الأمر [`ng new`](cli/new) في المجلد الجذر للـ workspace.
وعندما تولّد تطبيقًا أو مكتبة إضافية في workspace موجود، يوضع افتراضيًا في المجلد الفرعي `projects/`.

يحتوي التطبيق المولَّد حديثًا على ملفات المصدر لـ component جذر ولـ template.
ولكل تطبيق مجلد `src` يحتوي على الـ components الخاصة به وبياناته وأصوله.

يمكنك تعديل الملفات المولَّدة مباشرةً، أو الإضافة إليها وتعديلها باستخدام أوامر CLI.
استخدم الأمر [`ng generate`](cli/generate) لإضافة ملفات جديدة لمزيد من الـ components والـ directives والـ pipes والـ services وغيرها.
يجب تنفيذ أوامر مثل [`ng add`](cli/add) و[`ng generate`](cli/generate)، التي تنشئ التطبيقات والمكتبات أو تعمل عليها،
من داخل workspace. وفي المقابل، يجب تنفيذ أوامر مثل `ng new` _خارج_ الـ workspace لأنها ستنشئ workspace جديدًا.

## الخطوات التالية {#next-steps}

- تعرّف أكثر على [بنية الملفات](reference/configs/file-structure) و[إعدادات](reference/configs/workspace-config) الـ workspace المولَّد.

- اختبر تطبيقك الجديد باستخدام [`ng test`](cli/test).

- ولّد الـ boilerplate مثل الـ components والـ directives والـ pipes باستخدام [`ng generate`](cli/generate).

- انشر تطبيقك الجديد وأتحه للمستخدمين الحقيقيين باستخدام [`ng deploy`](cli/deploy).

- أعدّ اختبارات شاملة (end-to-end test) لتطبيقك وشغّلها باستخدام [`ng e2e`](cli/e2e).
