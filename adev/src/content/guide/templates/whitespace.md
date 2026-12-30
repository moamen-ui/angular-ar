# المسافات البيضاء في الـ templates

افتراضيًا، لا تحافظ الـ templates في Angular على المسافات البيضاء (whitespace) التي يعدّها إطار العمل (framework) غير ضرورية. ويحدث هذا عادةً في حالتين: المسافات البيضاء بين العناصر (element)، والمسافات البيضاء القابلة للدمج داخل النص.

## المسافات البيضاء بين العناصر {#whitespace-between-elements}

يفضّل معظم المطورين تنسيق الـ templates بأسطر جديدة ومسافات بادئة لتسهيل قراءة الـ template:

```html
<section>
  <h3>User profile</h3>
  <label>
    User name
    <input />
  </label>
</section>
```

يحتوي هذا الـ template على مسافات بيضاء بين جميع العناصر (element). يعرض المقتطف التالي شيفرة HTML نفسها مع وضع رمز المربع (`#`) مكان كل محرف مسافة بيضاء، لإبراز مقدار المسافات البيضاء الموجودة:

<!-- prettier-ignore -->
```html
<!-- Total Whitespace: 20 -->
<section>###<h3>User profile</h3>###<label>#####User name#####<input>###</label>#</section>
```

سيؤدي الحفاظ على المسافات البيضاء كما هي مكتوبة في الـ template إلى كثير من [العقد (node) النصية](https://developer.mozilla.org/en-US/docs/Web/API/Text) غير الضرورية، وإلى زيادة عبء عرض الصفحة. وبتجاهل هذه المسافات البيضاء بين العناصر، يقوم Angular بعمل أقل عند عرض الـ template على الصفحة، مما يحسّن الأداء العام.

## المسافات البيضاء القابلة للدمج داخل النص {#collapsible-whitespace-inside-text}

عندما يعرض متصفح الويب شيفرة HTML على صفحة، فإنه يدمج محارف المسافات البيضاء المتتالية المتعددة في محرف واحد:

<!-- prettier-ignore -->
```html
<!-- What it looks like in the template -->
<p>Hello         world</p>
```

في هذا المثال، يعرض المتصفح مسافة واحدة فقط بين "Hello" و"world".

```angular-html
<!-- What shows up in the browser -->
<p>Hello world</p>
```

راجع [كيف تتعامل HTML وCSS والـ DOM مع المسافات البيضاء](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Whitespace) لمزيد من السياق حول كيفية عمل ذلك.

يتجنب Angular من الأساس إرسال محارف المسافات البيضاء غير الضرورية هذه إلى المتصفح، وذلك بدمجها في محرف واحد عند ترجمة الـ template برمجيًا.

## الحفاظ على المسافات البيضاء {#preserving-whitespace}

يمكنك أن تطلب من Angular الحفاظ على المسافات البيضاء في template ما بتحديد `preserveWhitespaces: true` في الـ decorator `@Component` الخاص بالـ template.

```angular-ts
@Component({
  /* ... */,
  preserveWhitespaces: true,
  template: `
    <p>Hello         world</p>
  `
})
```

تجنّب ضبط هذا الخيار ما لم يكن ضروريًا جدًا. فالحفاظ على المسافات البيضاء قد يجعل Angular يُنتج عددًا أكبر بكثير من العقد (node) أثناء العرض، مما يبطئ تطبيقك.

يمكنك أيضًا استخدام كيان HTML خاص ينفرد به Angular، وهو `&ngsp;`. يُنتج هذا الكيان محرف مسافة واحدًا يُحافَظ عليه في المخرجات بعد الترجمة البرمجية.
