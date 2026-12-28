# إعداد البيئة المحلية ومساحة العمل

يشرح هذا الدليل كيفية إعداد بيئتك لتطوير Angular باستخدام [Angular CLI](cli 'مرجع أوامر CLI').
ويتضمن معلومات عن تثبيت CLI، وإنشاء مساحة عمل (workspace) أولية وتطبيق ابتدائي، وتشغيل ذلك التطبيق محليًا للتحقق من إعدادك.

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

## التبعيات {#dependencies}

لتثبيت Angular CLI على جهازك المحلي، تحتاج إلى تثبيت [Node.js](https://nodejs.org/).
يستخدم Angular CLI بيئة Node ومدير الحزم المرتبط بها، npm، لتثبيت أدوات JavaScript وتشغيلها خارج المتصفح.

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

## إنشاء مساحة عمل وتطبيق أولي {#create-a-workspace-and-initial-application}

تُطوَّر التطبيقات في سياق **مساحة عمل** في Angular.

لإنشاء مساحة عمل جديدة وتطبيق ابتدائي، نفّذ أمر CLI `ng new` وأعطِه الاسم `my-app`، كما هو موضح هنا، ثم أجب عن الأسئلة المتعلقة بالميزات المراد تضمينها:

```shell

ng new my-app

```

تثبّت Angular CLI حزم Angular اللازمة من npm والتبعيات الأخرى.
وقد يستغرق ذلك بضع دقائق.

تنشئ CLI مساحة عمل جديدة وتطبيق ترحيب صغيرًا في مجلد جديد يحمل اسم مساحة العمل نفسه، جاهزًا للتشغيل.
انتقل إلى المجلد الجديد حتى تستخدم الأوامر اللاحقة مساحة العمل هذه.

```shell

cd my-app

```

## تشغيل التطبيق {#run-the-application}

يتضمن Angular CLI خادم تطوير يتيح لك بناء تطبيقك وتشغيله محليًا. نفّذ الأمر التالي:

```shell

ng serve --open

```

يشغّل الأمر `ng serve` الخادم، ويراقب ملفاتك، ويعيد بناء التطبيق وتحميل المتصفح كلما أجريت تغييرات على تلك الملفات.

يفتح الخيار `--open` (أو `-o` اختصارًا) متصفحك تلقائيًا على `http://localhost:4200/` لعرض التطبيق المولَّد.

## مساحات العمل وملفات المشروع {#workspaces-and-project-files}

ينشئ الأمر [`ng new`](cli/new) مجلد [مساحة عمل Angular](reference/configs/workspace-config) ويولّد تطبيقًا جديدًا داخله.
يمكن أن تحتوي مساحة العمل على عدة تطبيقات ومكتبات.
ويكون التطبيق الأولي الذي ينشئه الأمر [`ng new`](cli/new) في المجلد الجذر لمساحة العمل.
وعندما تولّد تطبيقًا أو مكتبة إضافية في مساحة عمل موجودة، يوضع افتراضيًا في المجلد الفرعي `projects/`.

يحتوي التطبيق المولَّد حديثًا على ملفات المصدر لمكوّن (component) جذر وقالب (template).
ولكل تطبيق مجلد `src` يحتوي على مكوّناته وبياناته وأصوله.

يمكنك تعديل الملفات المولَّدة مباشرةً، أو الإضافة إليها وتعديلها باستخدام أوامر CLI.
استخدم الأمر [`ng generate`](cli/generate) لإضافة ملفات جديدة لمزيد من المكوّنات والموجّهات (directives) والأنابيب (pipes) والخدمات (services) وغيرها.
يجب تنفيذ أوامر مثل [`ng add`](cli/add) و[`ng generate`](cli/generate)، التي تنشئ التطبيقات والمكتبات أو تعمل عليها،
من داخل مساحة عمل. وفي المقابل، يجب تنفيذ أوامر مثل `ng new` _خارج_ مساحة العمل لأنها ستنشئ مساحة عمل جديدة.

## الخطوات التالية {#next-steps}

- تعرّف أكثر على [بنية الملفات](reference/configs/file-structure) و[إعدادات](reference/configs/workspace-config) مساحة العمل المولَّدة.

- اختبر تطبيقك الجديد باستخدام [`ng test`](cli/test).

- ولّد الشيفرة المتكررة مثل المكوّنات والموجّهات والأنابيب باستخدام [`ng generate`](cli/generate).

- انشر تطبيقك الجديد وأتحه للمستخدمين الحقيقيين باستخدام [`ng deploy`](cli/deploy).

- أعدّ اختبارات من طرف إلى طرف لتطبيقك وشغّلها باستخدام [`ng e2e`](cli/e2e).
