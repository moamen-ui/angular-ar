# نظرة عامة على عناصر Angular

_عناصر Angular_ (Angular elements) هي components في Angular مُغلَّفة على شكل _عناصر مخصصة_ (custom elements) \(تُسمى أيضًا الـ Web Components\)، وهي معيار ويب لتعريف عناصر HTML جديدة بطريقة مستقلة عن إطار العمل (framework).

[العناصر المخصصة](https://developer.mozilla.org/docs/Web/Web_Components/Using_custom_elements) ميزة من ميزات منصة الويب متاحة في جميع المتصفحات التي يدعمها Angular.
يوسّع العنصر المخصص لغة HTML إذ يتيح لك تعريف وسم تنشئ شيفرة JavaScript محتواه وتتحكم فيه.
يحتفظ المتصفح بسجل `CustomElementRegistry` للعناصر المخصصة المعرَّفة، وهو يربط صنف (class) JavaScript قابلًا لإنشاء نسخ منه بوسم HTML.

تصدّر الـ package `@angular/elements` الـ API `createCustomElement()` الذي يوفر جسرًا بين واجهة (interface) الـ component ووظيفة الـ change detection في Angular وبين الـ DOM API المدمج.

يجعل تحويلُ الـ component إلى عنصر مخصص كلَّ بنية Angular التحتية اللازمة متاحةً للمتصفح.
إنشاء عنصر مخصص أمر بسيط ومباشر، وهو يربط تلقائيًا الـ view الذي يعرّفه الـ component بالـ change detection والـ data binding، رابطًا وظائف Angular بما يقابلها في HTML المدمج.

## استخدام العناصر المخصصة {#using-custom-elements}

تعمل العناصر (element) المخصصة bootstrap لنفسها، فهي تبدأ عند إضافتها إلى الـ DOM، وتُدمَّر عند إزالتها منه.
وبمجرد إضافة عنصر مخصص إلى الـ DOM في أي صفحة، يبدو ويتصرف مثل أي عنصر HTML آخر، ولا يتطلب أي معرفة خاصة بمصطلحات Angular أو أعراف استخدامه.

لإضافة الـ package `@angular/elements` إلى الـ workspace، نفّذ الأمر التالي:

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install @angular/elements
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add @angular/elements
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add @angular/elements
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add @angular/elements
  </docs-code>
</docs-code-multifile>

### كيف يعمل {#how-it-works}

تحوّل الدالة `createCustomElement()` الـ component إلى صنف (class) يمكن تسجيله لدى المتصفح بوصفه عنصرًا (element) مخصصًا.
بعد أن تسجّل صنفك المُهيّأ في سجل العناصر المخصصة في المتصفح، استخدم العنصر الجديد تمامًا مثل عنصر HTML مدمج في المحتوى الذي تضيفه مباشرة إلى الـ DOM:

```html
<my-popup message="Use Angular!" />
```

عند وضع عنصرك المخصص في صفحة، ينشئ المتصفح نسخة من الصنف المسجَّل ويضيفها إلى الـ DOM.
يوفّر الـ template في الـ component المحتوى، وهو يستخدم صياغة (syntax) الـ template في Angular، ويُعرَض باستخدام بيانات الـ component وبيانات DOM.
تقابل خصائص (property) الـ input في الـ component سمات (attribute) الـ input في العنصر.

## تحويل الـ components إلى عناصر مخصصة {#transforming-components-to-custom-elements}

يوفر Angular الدالة `createCustomElement()` لتحويل الـ component في Angular، مع الـ dependencies التي يعتمد عليها، إلى عنصر (element) مخصص.

تطبّق عملية التحويل الواجهة `NgElementConstructor`، وتنشئ
صنفًا (class) للـ constructor مُهيّأً لإنتاج نسخة تعمل bootstrap لنفسها من الـ component.

استخدم الدالة (function) الأصلية في المتصفح [`customElements.define()`](https://developer.mozilla.org/docs/Web/API/CustomElementRegistry/define) لتسجيل الـ constructor المُهيّأ ووسم العنصر المخصص المرتبط به في [`CustomElementRegistry`](https://developer.mozilla.org/docs/Web/API/CustomElementRegistry) الخاص بالمتصفح.
وعندما يصادف المتصفح وسم العنصر المسجَّل، يستخدم الـ constructor لإنشاء نسخة من العنصر المخصص.

IMPORTANT: تجنّب استخدام الـ selector الخاص بالـ component اسمًا لوسم العنصر المخصص.
قد يؤدي ذلك إلى سلوك غير متوقع، لأن Angular ينشئ نسختين من الـ component لعنصر DOM واحد:
الأول component عادي في Angular، والثاني يستخدم العنصر المخصص.

### المقابلة {#mapping}

_يستضيف_ العنصر (element) المخصص الـ component في Angular، موفرًا جسرًا بين البيانات والمنطق المعرَّفين في الـ component وبين الـ DOM APIs القياسية.
تُقابل خصائص (property) الـ component ومنطقه مباشرة سمات (attribute) HTML ونظام أحداث (event) المتصفح.

- يحلّل الـ API الخاص بالإنشاء الـ component بحثًا عن خصائص الـ input، ويعرّف سمات مقابلة للعنصر المخصص.
  ويحوّل أسماء الخصائص لتصبح متوافقة مع العناصر المخصصة التي لا تميّز بين حالة الأحرف.
  تستخدم أسماء السمات الناتجة أحرفًا صغيرة مفصولة بشرطات.
  فمثلًا، لـ component يحتوي على `inputProp = input('', {alias: 'myInputProp'})`، يعرّف العنصر المخصص المقابل سمة `my-input-prop`.

- يعمل Angular dispatch للـ outputs في الـ component على شكل [أحداث مخصصة](https://developer.mozilla.org/docs/Web/API/CustomEvent) في HTML، ويطابق اسم الحدث المخصص اسم الـ output.
  فمثلًا، لـ component يحتوي على `valueChanged = output()`، يعمل العنصر المخصص المقابل dispatch لأحداث باسم "valueChanged"، وتُخزَّن البيانات المرسَلة في خاصية `detail` للحدث.
  وإذا وفّرت اسمًا بديلًا (alias)، فتُستخدم تلك القيمة؛ فمثلًا، ينتج عن `clicks = output<string>({alias: 'myClick'});` أن يعمل dispatch لأحداث باسم "myClick".

للمزيد من المعلومات، راجع توثيق الـ Web Components حول [إنشاء الأحداث المخصصة](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events#creating_custom_events).

## مثال: الـ service الخاص بالنوافذ المنبثقة {#example-a-popup-service}

لإضافة component إلى تطبيق في وقت التشغيل (runtime)، يمكنك [عرضه برمجيًا](guide/components/programmatic-rendering) باستخدام الـ API `createComponent`.
في هذا الأسلوب، تكون مسؤولًا عن البنية التحتية المحيطة: إرفاق الـ host view للـ component بـ `ApplicationRef` كي يعمل الـ change detection، وضبط الـ inputs الخاصة به، وعمل subscribe في الـ outputs الخاصة به، وفصل الـ view وتنظيفه عند إزالة الـ component.

يجعل استخدام عنصر (element) Angular مخصص العملية أبسط وأكثر شفافية، إذ يوفر كل هذه البنية التحتية تلقائيًا، وكل ما عليك هو تحديد نوع معالجة الأحداث (event) التي تريدها.

يعرّف تطبيق المثال التالي، الـ Popup Service، component يمكنك إما تحميله ديناميكيًا أو تحويله إلى عنصر مخصص.

| الملفات            | التفاصيل                                                                                                                                                                                                             |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `popup.ts`         | يعرّف عنصرًا منبثقًا بسيطًا يعرض رسالة مُدخلة، مع بعض الحركات والتنسيق.                                                                                                                    |
| `popup.service.ts` | ينشئ service من نوع injectable يوفر طريقتين مختلفتين لاستدعاء `Popup`: على شكل component ديناميكي، أو عنصر مخصص. لاحظ مقدار الإعداد الإضافي الذي تتطلبه طريقة التحميل الديناميكي.        |
| `app.ts`           | يعرّف الـ root component للتطبيق، وهو يستخدم `PopupService` لإضافة النافذة المنبثقة إلى الـ DOM في وقت التشغيل. وعند تشغيل التطبيق، يحوّل الـ constructor في الـ root component الصنف `Popup` إلى عنصر مخصص. |

للمقارنة، يوضّح المثال الطريقتين معًا.
أحد الزرين يضيف النافذة المنبثقة بطريقة التحميل الديناميكي، والآخر يستخدم العنصر المخصص.
النتيجة واحدة، لكن التحضير مختلف.

<docs-code-multifile>
    <docs-code language="angular-ts" header="popup.ts" path="adev/src/content/examples/elements/src/app/popup.ts"/>
    <docs-code header="popup.service.ts" path="adev/src/content/examples/elements/src/app/popup.service.ts"/>
    <docs-code header="app.ts" path="adev/src/content/examples/elements/src/app/app.ts"/>
</docs-code-multifile>

## تعريفات الأنواع للعناصر المخصصة {#typings-for-custom-elements}

تُرجع الـ DOM APIs العامة، مثل `document.createElement()` أو `document.querySelector()`، نوع (type) عنصر (element) يناسب الوسائط (arguments) المحددة.
فمثلًا، يُرجع استدعاء `document.createElement('a')` عنصر `HTMLAnchorElement`، ويعلم TypeScript أن له خاصية `href`.
وبالمثل، يُرجع `document.createElement('div')` عنصر `HTMLDivElement`، ويعلم TypeScript أنه لا يملك خاصية `href`.

وعند استدعاء هذه الدوال بعناصر غير معروفة، مثل اسم عنصر مخصص \(`popup-element` في مثالنا\)، تُرجع نوعًا عامًا، مثل `HTMLElement`، لأن TypeScript لا يستطيع استنتاج النوع الصحيح للعنصر المُرجَع.

توسّع العناصر المخصصة المنشأة باستخدام Angular النوع `NgElement` \(الذي يوسّع بدوره `HTMLElement`\).
وبالإضافة إلى ذلك، سيكون لهذه العناصر المخصصة خاصية (property) لكل input في الـ component المقابل.
فمثلًا، لعنصرنا `popup-element` خاصية `message` من النوع `string`.

هناك عدة خيارات إذا أردت الحصول على أنواع صحيحة لعناصرك المخصصة.
افترض أنك تنشئ عنصرًا مخصصًا `my-dialog` اعتمادًا على الـ component التالي:

```ts
@Component(/* ... */)
class MyDialog {
  content = input('');
}
```

أبسط طريقة للحصول على أنواع دقيقة هي تحويل (cast) القيمة المُرجَعة من دوال DOM المعنية إلى النوع الصحيح.
لذلك، استخدم النوعين `NgElement` و `WithProperties` \(وكلاهما مُصدَّر من `@angular/elements`\):

```ts
const aDialog = document.createElement('my-dialog') as NgElement &
  WithProperties<{content: string}>;
aDialog.content = 'Hello, world!';
aDialog.content = 123; // <-- ERROR: TypeScript knows this should be a string.
aDialog.body = 'News'; // <-- ERROR: TypeScript knows there is no `body` property on `aDialog`.
```

هذه طريقة جيدة للحصول سريعًا على ميزات TypeScript، مثل التحقق من الأنواع ودعم الإكمال التلقائي، لعنصرك المخصص.
لكنها قد تصبح مرهقة إذا احتجت إليها في عدة مواضع، إذ عليك تحويل النوع المُرجَع في كل مرة.

وهناك طريقة بديلة لا تتطلب إلا تعريف نوع كل عنصر مخصص مرة واحدة، وهي توسيع `HTMLElementTagNameMap` الذي يستخدمه TypeScript لاستنتاج نوع العنصر المُرجَع بناءً على اسم وسمه \(لدوال DOM مثل `document.createElement()` و `document.querySelector()` وغيرها\):

```ts

declare global {
  interface HTMLElementTagNameMap {
    'my-dialog': NgElement & WithProperties<{content: string}>;
    'my-other-element': NgElement & WithProperties<{foo: 'bar'}>;
    …
  }
}

```

الآن يستطيع TypeScript استنتاج النوع الصحيح بالطريقة نفسها التي يفعلها مع العناصر المدمجة:

```ts
document.createElement('div'); //--> HTMLDivElement (built-in element)
document.querySelector('foo'); //--> Element        (unknown element)
document.createElement('my-dialog'); //--> NgElement & WithProperties<{content: string}> (custom element)
document.querySelector('my-other-element'); //--> NgElement & WithProperties<{foo: 'bar'}>      (custom element)
```

## القيود {#limitations}

ينبغي توخي الحذر عند تدمير العناصر (element) المخصصة المنشأة باستخدام `@angular/elements` ثم إعادة إرفاقها، بسبب مشكلات في الـ callback [disconnect()](https://github.com/angular/angular/issues/38778). والحالات التي قد تواجه فيها هذه المشكلة هي:

- عرض component داخل `ng-if` أو `ng-repeat` في `AngularJS`
- فصل عنصر يدويًا وإعادة إرفاقه بالـ DOM
