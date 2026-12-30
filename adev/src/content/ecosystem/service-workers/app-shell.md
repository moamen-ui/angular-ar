# نمط هيكل التطبيق

[نمط هيكل التطبيق](https://developer.chrome.com/blog/app-shell) (App shell pattern) طريقة لعرض جزء من تطبيقك باستخدام route في وقت البناء (build time).
ويمكنه تحسين تجربة المستخدم بالإطلاق السريع لصفحة ثابتة (static) ينتجها الـ prerendering (هيكل أولي مشترك بين جميع الصفحات)، بينما ينزّل المتصفح نسخة العميل (client) الكاملة ثم ينتقل إليها تلقائيًا بعد تحميل الشيفرة.

يمنح هذا المستخدمين أول رسم ذي معنى (meaningful first paint) لتطبيقك، ويظهر بسرعة لأن المتصفح يستطيع عرض HTML وCSS دون الحاجة إلى تهيئة أي شيفرة JavaScript.

<docs-workflow>
<docs-step title="جهّز التطبيق {#prepare-the-application}">
افعل ذلك باستخدام أمر Angular CLI التالي:

```shell
ng new my-app
```

في حالة تطبيق موجود بالفعل، عليك أن تضيف `Router` يدويًا وأن تعرّف `<router-outlet>` داخل تطبيقك.
</docs-step>
<docs-step title="أنشئ هيكل التطبيق {#create-the-application-shell}">
استخدم Angular CLI لإنشاء هيكل التطبيق (application shell) تلقائيًا.

```shell
ng generate app-shell
```

لمزيد من المعلومات عن هذا الأمر، راجع [أمر App shell](cli/generate/app-shell).

يحدّث الأمر شيفرة التطبيق ويضيف ملفات أخرى إلى بنية المشروع.

```text
src
├── app
│ ├── app.config.server.ts # server application configuration
│ ├── app.routes.server.ts # server routes configuration
│ └── app-shell # app-shell component
│   ├── app-shell.css
│   ├── app-shell.html
│   ├── app-shell.spec.ts
│   └── app-shell.ts
└── main.server.ts # main server application bootstrapping
```

</docs-step>
<docs-step title="تأكد من أن التطبيق مبني مع محتوى الهيكل {#verify-the-application-is-built-with-the-shell-content}">

```shell
ng build --configuration=development
```

أو لاستخدام إعدادات الإنتاج.

```shell
ng build
```

للتحقق من ناتج البناء، افتح <code class="no-auto-link">dist/my-app/browser/index.html</code>.
وابحث عن النص الافتراضي `app-shell works!` للتأكد من أن الـ route الخاص بهيكل التطبيق قد عُرض ضمن المخرجات.
</docs-step>
</docs-workflow>
