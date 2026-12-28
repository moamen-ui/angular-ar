<docs-decorative-header title="معرض العناصر الشامل" imgSrc="adev/src/assets/images/components.svg"> <!-- markdownlint-disable-line -->
هذه قائمة مرئية بجميع المكوّنات والأنماط المخصصة لموقع Angular.dev.
</docs-decorative-header>

بوصفها نظام تصميم، تحتوي هذه الصفحة على إرشادات مرئية وإرشادات للكتابة بـ Markdown حول:

- عناصر توثيق Angular المخصصة: [`docs-card`](#cards)، و[`docs-callout`](#callouts)، و[`docs-pill`](#pills)، و[`docs-steps`](#workflow)
- عناصر النص المخصصة: [التنبيهات](#alerts)
- أمثلة الشيفرة: [`docs-code`](#code)
- العناصر المنسّقة المضمّنة في Markdown: الروابط، والقوائم، و[العناوين](#headers-h2)، و[الخطوط الأفقية](#horizontal-line-divider)
- وغير ذلك!

استعد لكي:

1. تكتب...
2. توثيقًا...
3. رائعًا!

## العناوين (h2) {#headers-h2}

### عناوين أصغر (h3) {#smaller-headers-h3}

#### عناوين أصغر من ذلك (h4) {#even-smaller-h4}

##### أصغر وأصغر (h5) {#even-more-smaller-h5}

###### الأصغر على الإطلاق! (h6) {#the-smallest-h6}

## البطاقات {#cards}

<docs-card-container>
  <docs-card title="ما هو Angular؟" link="نظرة عامة على المنصة" href="tutorials/first-app">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ornare ligula nisi
  </docs-card>
  <docs-card title="البطاقة الثانية" link="جرّبه الآن" href="essentials/what-is-angular">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ornare ligula nisi
  </docs-card>
    <docs-card title="بطاقة بلا رابط">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ornare ligula nisi
  </docs-card>
</docs-card-container>

### سمات `<docs-card>` {#docs-card-attributes}

| السمات                  | التفاصيل                                         |
| :---------------------- | :----------------------------------------------- |
| `<docs-card-container>` | يجب أن تكون جميع البطاقات داخل حاوية     |
| `title`                 | عنوان البطاقة                                    |
| محتويات جسم البطاقة     | أي شيء بين `<docs-card>` و`</docs-card>`         |
| `link`                  | (اختياري) نص رابط الدعوة إلى اتخاذ إجراء         |
| `href`                  | (اختياري) عنوان href لرابط الدعوة إلى اتخاذ إجراء |

## صناديق التنبيه (Callouts) {#callouts}

<docs-callout title="عنوان صندوق تنبيه مفيد">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla luctus metus blandit semper faucibus. Sed blandit diam quis tellus maximus, ac scelerisque ex egestas. Ut euismod lobortis mauris pretium iaculis. Quisque ullamcorper, elit ut lacinia blandit, magna sem finibus urna, vel suscipit tortor dolor id risus.
</docs-callout>

<docs-callout critical title="عنوان صندوق تنبيه حرج">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla luctus metus blandit semper faucibus. Sed blandit diam quis tellus maximus, ac scelerisque ex egestas. Ut euismod lobortis mauris pretium iaculis. Quisque ullamcorper, elit ut lacinia blandit, magna sem finibus urna, vel suscipit tortor dolor id risus.
</docs-callout>

<docs-callout important title="عنوان صندوق تنبيه مهم">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla luctus metus blandit semper faucibus. Sed blandit diam quis tellus maximus, ac scelerisque ex egestas. Ut euismod lobortis mauris pretium iaculis. Quisque ullamcorper, elit ut lacinia blandit, magna sem finibus urna, vel suscipit tortor dolor id risus.
</docs-callout>

### سمات `<docs-callout>` {#docs-callout-attributes}

| السمات                                           | التفاصيل                                              |
| :----------------------------------------------- | :---------------------------------------------------- |
| `title`                                          | عنوان صندوق التنبيه                                   |
| محتويات جسم البطاقة                              | أي شيء بين `<docs-callout>` و`</docs-callout>`        |
| `helpful` (الافتراضي) \| `critical` \| `important` | (اختياري) يضيف تنسيقًا وأيقونات بحسب مستوى الأهمية    |

## الأقراص (Pills) {#pills}

تفيد صفوف الأقراص بوصفها نوعًا من التنقل يتضمن روابط إلى موارد مفيدة.

<docs-pill-row id=pill-row>
  <docs-pill href="#pill-row" title="رابط"/>
  <docs-pill href="#pill-row" title="رابط"/>
  <docs-pill href="#pill-row" title="رابط"/>
  <docs-pill href="#pill-row" title="رابط"/>
  <docs-pill href="#pill-row" title="رابط"/>
  <docs-pill href="#pill-row" title="رابط"/>
</docs-pill-row>

### سمات `<docs-pill>` {#docs-pill-attributes}

| السمات           | التفاصيل                                      |
| :--------------- | :-------------------------------------------- |
| `<docs-pill-row` | يجب أن تكون جميع الأقراص داخل صف أقراص |
| `title`          | نص القرص                                      |
| `href`           | عنوان href للقرص                              |

يمكن أيضًا استخدام الأقراص مضمّنة بمفردها داخل النص، لكننا لم ننفّذ ذلك بعد.

## التنبيهات {#alerts}

التنبيهات مجرد فقرات خاصة. وهي مفيدة للفت النظر (لا تخلط بينها وبين صناديق التنبيه call-out) إلى أمر أكثر إلحاحًا بعض الشيء. تكتسب حجم خطها من السياق، وتتوفر بمستويات عديدة. حاول ألا تستخدم التنبيهات لعرض محتوى كثير، بل لتعزيز المحتوى المحيط ولفت الانتباه إليه.

نسّق التنبيهات بحيث تبدأ في سطر جديد في Markdown باستخدام الصياغة `SEVERITY_LEVEL` + `:` + `ALERT_TEXT`.

NOTE: استخدم Note للمعلومات المساعدة أو الإضافية التي ليست _جوهرية_ للنص الرئيسي.

TIP: استخدم Tip للفت النظر إلى مهمة أو إجراء محدد يمكن للمستخدمين تنفيذه، أو إلى حقيقة لها دور مباشر في مهمة أو إجراء.

TODO: استخدم TODO للتوثيق غير المكتمل الذي تخطط للتوسّع فيه قريبًا. يمكنك أيضًا تعيين TODO لشخص، مثلًا TODO(emmatwersky): النص.

QUESTION: استخدم Question لطرح سؤال على القارئ، كاختبار قصير ينبغي أن يكون قادرًا على الإجابة عنه.

SUMMARY: استخدم Summary لتقديم ملخص من جملتين أو ثلاث لمحتوى الصفحة أو القسم، ليتمكن القراء من معرفة ما إذا كان هذا المكان مناسبًا لهم.

TLDR: استخدم TL;DR (أو TLDR) إذا كان بإمكانك تقديم المعلومات الأساسية عن صفحة أو قسم في جملة أو جملتين. على سبيل المثال، TLDR: Rhubarb قطة.

CRITICAL: استخدم Critical للفت النظر إلى أمور سيئة محتملة، أو لتنبيه القارئ إلى ضرورة توخي الحذر قبل القيام بشيء ما. على سبيل المثال، تحذير: تشغيل `rm` مع الخيار `-f` سيحذف الملفات أو المجلدات المحمية من الكتابة دون أن يسألك.

IMPORTANT: استخدم Important للمعلومات الضرورية لفهم النص أو لإكمال مهمة ما.

HELPFUL: استخدم Best practice للفت النظر إلى الممارسات المعروفة بنجاحها أو بكونها أفضل من البدائل.

NOTE: انتبهوا أيها `developers`! _يمكن_ أن تحتوي التنبيهات على [رابط](#alerts) وأنماط متداخلة أخرى (لكن حاول أن **تستخدم ذلك باعتدال**)!.

## الشيفرة {#code}

يمكنك عرض `code` باستخدام علامات الاقتباس المائلة الثلاثية المضمّنة:

```ts
example code
```

أو باستخدام العنصر `<docs-code>`.

<docs-code header="مثالك الأول" language="ts" linenums>
import { Component } from '@angular/core';

@Component({
selector: 'example-code',
template: '<h1>Hello World!</h1>',
})
export class ComponentOverviewComponent {}
</docs-code>

### تنسيق المثال {#styling-the-example}

إليك مثالًا من الشيفرة منسّقًا بالكامل:

<docs-code
  path="adev/src/content/examples/hello-world/src/app/app.component-old.ts"
  header="مثال شيفرة منسّق"
  language='ts'
  linenums
  highlight="[[3,7], 9]"
  preview
  visibleLines="[3,10]">
</docs-code>

لدينا أيضًا تنسيق للطرفية، ما عليك سوى ضبط اللغة على `shell`:

```shell
npm install @angular/material --save
```

يمكنك إضافة سمات إلى كتل الشيفرة القياسية في Markdown (ذات علامات الاقتباس المائلة الثلاثية) لتحسين طريقة عرضها:

```ts {header:"Awesome Title", linenums, highlight: [2], hideCopy}
console.log('Hello, World!');
console.log('Awesome Angular Docs!');
```

#### سمات `<docs-code>` {#docs-code-attributes}

| السمات         | النوع                | التفاصيل                                                          |
| :------------- | :------------------- | :---------------------------------------------------------------- |
| code           | `string`             | أي شيء بين الوسوم يُعامل على أنه شيفرة                            |
| `path`         | `string`             | مسار مثال الشيفرة (الجذر: `content/examples/`)                    |
| `header`       | `string`             | عنوان المثال (الافتراضي: `file-name`)                             |
| `language`     | `string`             | لغة الشيفرة                                                       |
| `linenums`     | `boolean`            | (False) يعرض أرقام الأسطر                                         |
| `highlight`    | `string of number[]` | الأسطر المميَّزة                                                  |
| `visibleLines` | `string of number[]` | نطاق الأسطر في وضع الطي                                           |
| `region`       | `string`             | يعرض المنطقة المحددة فقط.                                         |
| `preview`      | `boolean`            | (False) يعرض المعاينة                                             |
| `hideCode`     | `boolean`            | (False) ما إذا كان مثال الشيفرة سيُطوى افتراضيًا.                 |
| `hideDollar`   | `boolean`            | (False) ما إذا كانت علامة الدولار ستُخفى في أمثلة شيفرة الطرفية. |

### أمثلة متعددة الملفات {#multifile-examples}

يمكنك إنشاء أمثلة متعددة الملفات بتغليف الأمثلة داخل `<docs-code-multifile>`.

<docs-code-multifile
  path="adev/src/content/examples/hello-world/src/app/app.component.ts"
  preview>
<docs-code
    path="adev/src/content/examples/hello-world/src/app/app.component.html"
    highlight="[1]"
    linenums/>
<docs-code
    path="adev/src/content/examples/hello-world/src/app/app.component.css" />
</docs-code-multifile>

#### سمات `<docs-code-multifile>` {#docs-code-multifile-attributes}

| السمات        | النوع     | التفاصيل                                          |
| :------------ | :-------- | :------------------------------------------------ |
| محتويات الجسم | `string`  | ألسنة تبويب متداخلة من أمثلة `docs-code`          |
| `path`        | `string`  | مسار مثال الشيفرة للمعاينة والرابط الخارجي        |
| `preview`     | `boolean` | (False) يعرض المعاينة                             |
| `hideCode`    | `boolean` | (False) ما إذا كان مثال الشيفرة سيُطوى افتراضيًا. |

### إضافة `preview` إلى مثال الشيفرة {#adding-preview-to-your-code-example}

تؤدي إضافة الخيار `preview` إلى بناء مثال قابل للتشغيل من الشيفرة أسفل مقتطف الشيفرة. كما يضيف هذا تلقائيًا زرًا لفتح المثال المُشغَّل في StackBlitz.

NOTE: لا يعمل `preview` إلا مع المكوّنات المستقلة (standalone).

### تنسيق معاينات الأمثلة باستخدام Tailwind CSS {#styling-example-previews-with-tailwind-css}

يمكن استخدام أصناف Tailwind المساعدة داخل أمثلة الشيفرة.

<docs-code-multifile
  path="adev/src/content/examples/hello-world/src/app/tailwind-app.component.ts"
  preview>
<docs-code path="adev/src/content/examples/hello-world/src/app/tailwind-app.component.html" />
<docs-code path="adev/src/content/examples/hello-world/src/app/tailwind-app.component.ts" />
</docs-code-multifile>

## ألسنة التبويب {#tabs}

<docs-tab-group>
  <docs-tab label="مثال الشيفرة">
    <docs-code-multifile
      path="adev/src/content/examples/hello-world/src/app/tailwind-app.component.ts"
      hideCode="true"
      preview>
    <docs-code path="adev/src/content/examples/hello-world/src/app/tailwind-app.component.html" />
    <docs-code path="adev/src/content/examples/hello-world/src/app/tailwind-app.component.ts" />
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="بعض النص">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla luctus metus blandit semper faucibus. Sed blandit diam quis tellus maximus, ac scelerisque ex egestas. Ut euismod lobortis mauris pretium iaculis. Quisque ullamcorper, elit ut lacinia blandit, magna sem finibus urna, vel suscipit tortor dolor id risus.
  </docs-tab>
</docs-tab-group>

## سير العمل {#workflow}

نسّق الخطوات المرقمة باستخدام `<docs-step>`. يُنشأ الترقيم باستخدام CSS (وهو أمر مفيد!).

### سمات `<docs-workflow>` و`<docs-step>` {#docs-workflow-and-docs-step-attributes}

| السمات              | التفاصيل                                              |
| :------------------ | :---------------------------------------------------- |
| `<docs-workflow>`   | يجب أن تكون جميع الخطوات داخل سير عمل          |
| `title`             | عنوان الخطوة                                          |
| محتويات جسم الخطوة | أي شيء بين `<docs-step>` و`</docs-step>`               |

يجب أن تبدأ الخطوات في سطر جديد، ويمكن أن تحتوي على `docs-code` وعناصر وأنماط متداخلة أخرى.

<docs-workflow>

<docs-step title="ثبّت Angular CLI {#install-the-angular-cli}">
  تستخدم Angular CLI لإنشاء المشاريع، وتوليد شيفرة التطبيقات والمكتبات، وتنفيذ مجموعة متنوعة من مهام التطوير المستمرة مثل الاختبار والتحزيم والنشر.

لتثبيت Angular CLI، افتح نافذة طرفية وشغّل الأمر التالي:

```shell
npm install -g @angular/cli
```

</docs-step>

<docs-step title="أنشئ مساحة عمل وتطبيقًا أوليًا {#create-a-workspace-and-initial-application}">
  تطوّر التطبيقات في سياق مساحة عمل Angular.

لإنشاء مساحة عمل جديدة وتطبيق ابتدائي أولي:

- شغّل أمر CLI `ng new` وأعطِه الاسم `my-app`، كما هو موضح هنا:

  ```shell
  ng new my-app
  ```

- يطلب منك الأمر ng new معلومات عن الميزات المراد تضمينها في التطبيق الأولي. اقبل الإعدادات الافتراضية بالضغط على مفتاح Enter أو Return.

  تثبّت Angular CLI حزم npm اللازمة لـ Angular وغيرها من التبعيات. قد يستغرق ذلك بضع دقائق.

  تنشئ CLI مساحة عمل جديدة وتطبيق ترحيب بسيطًا جاهزًا للتشغيل.
  </docs-step>

<docs-step title="شغّل التطبيق {#run-the-application}">
  تتضمن Angular CLI خادمًا يتيح لك بناء تطبيقك وتقديمه محليًا.

1. انتقل إلى مجلد مساحة العمل، مثل `my-app`.
2. شغّل الأمر التالي:

   ```shell
   cd my-app
   ng serve --open
   ```

يشغّل الأمر `ng serve` الخادم، ويراقب ملفاتك، ويعيد بناء التطبيق عند إجرائك تغييرات على تلك الملفات.

يفتح الخيار `--open` (أو `-o` فقط) متصفحك تلقائيًا على <http://localhost:4200/>.
إذا نجح التثبيت والإعداد، فينبغي أن ترى صفحة مشابهة للتالية.
</docs-step>

<docs-step title="الخطوة الأخيرة {#final-step}">
  هذه كل مكوّنات التوثيق! والآن:

  <docs-pill-row>
    <docs-pill href="#pill-row" title="هيا"/>
    <docs-pill href="#pill-row" title="اكتب"/>
    <docs-pill href="#pill-row" title="توثيقًا"/>
    <docs-pill href="#pill-row" title="رائعًا!"/>
  </docs-pill-row>
</docs-step>

</docs-workflow>

## الصور والفيديو {#images-and-video}

يمكنك إضافة الصور باستخدام صياغة الصورة الدلالية في Markdown:

![القطة Rhubarb](assets/images/kitchen-sink/rhubarb.jpg 'عنوان اختياري')

### أضف `#small` و`#medium` لتغيير حجم الصورة {#add-small-and-medium-to-change-the-image-size}

![القطة الصغيرة Rhubarb](assets/images/kitchen-sink/rhubarb.jpg#small)
![القطة المتوسطة Rhubarb](assets/images/kitchen-sink/rhubarb.jpg#medium)

## أضف السمات باستخدام صيغة الأقواس المعقوفة {#add-attributes-using-curly-braces-syntax}

![صورة محمّلة تحميلًا كسولًا](assets/images/kitchen-sink/rhubarb.jpg {loading: 'lazy'})
![سمات مجتمعة](assets/images/kitchen-sink/rhubarb.jpg#small {loading: 'lazy', decoding: 'async', fetchpriority: 'low'})

تُنشأ مقاطع الفيديو المضمّنة باستخدام `docs-video` ولا تحتاج إلا إلى `src` و`title`:

<docs-video src="https://www.youtube.com/embed/O47uUnJjbJc" title="تغيّر التعبير بعد فحصه"/>

## المخططات والرسوم البيانية {#charts--graphs}

اكتب الرسوم التوضيحية والمخططات باستخدام [Mermaid](https://mermaid.js.org/) بضبط لغة الشيفرة على `mermaid`، وجميع السمات اللونية مدمجة مسبقًا.

```mermaid
    graph TD;
      A-->B;
      A-->C;
      B-->D;
      C-->D;
```

```mermaid
  sequenceDiagram
      Alice->>+John: Hello John, how are you?
      Alice->>+John: John, can you hear me?
      John-->>-Alice: Hi Alice, I can hear you!
      John-->>-Alice: I feel great!
```

```mermaid
  pie title Pets adopted by volunteers
      "Dogs" : 386
      "Cats" : 85
      "Rats" : 15
```

## فاصل الخط الأفقي {#horizontal-line-divider}

يمكن استخدام هذا للفصل بين أقسام الصفحة، كما سنفعل أدناه. ستُضاف هذه الأنماط افتراضيًا، دون حاجة إلى أي شيء مخصص.

<hr/>

النهاية!

## يُفضَّل / تجنَّب {#prefer---avoid}

```ts {prefer}
const foo = 'bar';
```

```ts {avoid}
const bar = 'foo';
```

```ts {avoid, header: 'with a header'}
const baz = 42;
```

<docs-code
  path="adev/src/content/examples/hello-world/src/app/app.component-old.ts"
  header="مثال شيفرة منسّق"
  language='ts'
  linenums
  highlight="[[3,7], 9]"
  prefer>
</docs-code>
