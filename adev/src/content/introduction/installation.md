<docs-decorative-header title="التثبيت" imgSrc="adev/src/assets/images/what_is_angular.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

ابدأ مع Angular بسرعة باستخدام نقاط البدء المتاحة على الإنترنت، أو محليًا عبر الطرفية.

## التجربة على الإنترنت {#play-online}

إذا كنت تريد فقط تجربة Angular في متصفحك دون إعداد مشروع، فيمكنك استخدام بيئة التجربة المعزولة على الإنترنت:

<docs-card title="ساحة التجربة" href="/playground" link="افتح في Playground" iconImgSrc="adev/src/assets/icons/playground.svg" titleInline>
أسرع طريقة لتجربة تطبيق Angular. لا يلزم أي إعداد.
</docs-card>

## إعداد مشروع جديد محليًا {#set-up-a-new-project-locally}

إذا كنت تبدأ مشروعًا جديدًا، فالأرجح أنك سترغب في إنشاء مشروع محلي حتى تتمكن من استخدام أدوات مثل Git.

### المتطلبات المسبقة {#prerequisites}

- **Node.js** - [v22.22.3 أو أحدث](/reference/versions)
- **محرر نصوص** - نوصي باستخدام [Visual Studio Code](https://code.visualstudio.com/)
- **الطرفية** - مطلوبة لتشغيل أوامر [Angular CLI](/tools/cli)
- **أداة تطوير** - لتحسين سير عملك في التطوير، نوصي باستخدام [Angular Language Service](/tools/language-service)

### التعليمات {#instructions}

سيرشدك الدليل التالي خلال إعداد مشروع Angular محلي.

#### تثبيت Angular CLI {#install-angular-cli}

افتح الطرفية (إذا كنت تستخدم [Visual Studio Code](https://code.visualstudio.com/)، فيمكنك فتح [الطرفية المدمجة](https://code.visualstudio.com/docs/editor/integrated-terminal)) وشغّل الأمر التالي:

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

إذا واجهت مشكلات في تشغيل هذا الأمر على Windows أو Unix، فراجع [توثيق الـ CLI](/tools/cli/setup-local#install-the-angular-cli) لمزيد من المعلومات.

#### إنشاء مشروع جديد {#create-a-new-project}

في الطرفية، شغّل أمر الـ CLI [`ng new`](cli/new) مع اسم المشروع الذي تريده. سنستخدم في الأمثلة التالية `my-first-angular-app` اسمًا للمشروع.

```shell
ng new <project-name>
```

إذا كنت تفضّل عدم تثبيت Angular CLI تثبيتًا عامًا، فيمكنك تخطي الخطوة السابقة وإنشاء المشروع باستخدام الـ package manager بدلًا من ذلك. يشغّل هذا الأمرُ `ng new` نيابةً عنك ويدعم جميع خياراته:

<docs-code-multifile>
  <docs-code
    header="npm"
    language="shell"
    >
    npm init @angular@latest <project-name>
    </docs-code>
  <docs-code
    header="pnpm"
    language="shell"
    >
    pnpm create @angular <project-name>
    </docs-code>
  <docs-code
    header="yarn"
    language="shell"
    >
    yarn create @angular <project-name>
    </docs-code>
  <docs-code
    header="bun"
    language="shell"
    >
    bun create @angular <project-name>
    </docs-code>
</docs-code-multifile>

يُثبَّت Angular CLI بوصفه dependency محليًا في المشروع الجديد، لذا يظل بإمكانك تشغيل أوامره من مجلد المشروع عبر الـ package manager، مثل `npx ng generate component`.

ستُعرض عليك بعض خيارات الإعداد لمشروعك. استخدم مفاتيح الأسهم ومفتاح Enter للتنقل واختيار الخيارات التي تريدها.

إذا لم تكن لديك أي تفضيلات، فاضغط مفتاح Enter فحسب لقبول الخيارات الافتراضية ومتابعة الإعداد.

بعد أن تحدد خيارات الإعداد ويُكمل الـ CLI خطوات التجهيز، ينبغي أن ترى الرسالة التالية:

```text
✔ Packages installed successfully.
    Successfully initialized git.
```

عند هذه النقطة، أصبحت جاهزًا لتشغيل مشروعك محليًا!

#### تشغيل مشروعك الجديد محليًا {#running-your-new-project-locally}

في الطرفية، انتقل إلى مشروع Angular الجديد.

```shell
cd my-first-angular-app
```

ينبغي أن تكون جميع الـ dependencies مثبَّتة عند هذه النقطة (ويمكنك التحقق من ذلك بالتأكد من وجود مجلد `node_modules` في مشروعك)، لذا يمكنك بدء تشغيل مشروعك بتنفيذ الأمر:

```shell
npm start
```

إذا سار كل شيء بنجاح، فينبغي أن ترى في الطرفية رسالة تأكيد مشابهة لما يلي:

```text
Watch mode enabled. Watching for file changes...
NOTE: Raw file sizes do not reflect development server per-request transformations.
  ➜  Local:   http://localhost:4200/
  ➜  press h + enter to show help
```

والآن يمكنك زيارة المسار الظاهر في `Local` (مثل `http://localhost:4200`) لرؤية تطبيقك. برمجة ممتعة! 🎉

### استخدام الذكاء الاصطناعي في التطوير {#using-ai-for-development}

لبدء البناء في الـ IDE المدعوم بالذكاء الاصطناعي الذي تفضّله، [اطّلع على قواعد المطالبات (prompts) لـ Angular وأفضل الممارسات](/ai/develop-with-ai).

## الخطوات التالية {#next-steps}

الآن بعد أن أنشأت مشروع Angular، يمكنك معرفة المزيد عن Angular في [دليل الأساسيات](/essentials)، أو اختيار موضوع من أدلتنا المتعمقة!
