# نظرة عامة على عناصر Angular

_عناصر Angular_ (Angular elements) هي مكوّنات (components) Angular مُغلَّفة على شكل _عناصر مخصصة_ (custom elements) \(تُسمى أيضًا مكوّنات الويب (Web Components)\)، وهي معيار ويب لتعريف عناصر HTML جديدة بطريقة مستقلة عن إطار العمل.

[العناصر المخصصة](https://developer.mozilla.org/docs/Web/Web_Components/Using_custom_elements) ميزة من ميزات منصة الويب متاحة في جميع المتصفحات التي يدعمها Angular.
يوسّع العنصر المخصص لغة HTML إذ يتيح لك تعريف وسم تنشئ شيفرة JavaScript محتواه وتتحكم فيه.
يحتفظ المتصفح بسجل `CustomElementRegistry` للعناصر المخصصة المعرَّفة، وهو يربط صنف JavaScript قابلًا لإنشاء نسخ منه بوسم HTML.

تصدّر الحزمة `@angular/elements` واجهة `createCustomElement()` التي توفر جسرًا بين واجهة المكوّن ووظيفة كشف التغييرات (change detection) في Angular وبين واجهة DOM المدمجة.

يجعل تحويلُ مكوّن إلى عنصر مخصص كلَّ بنية Angular التحتية اللازمة متاحةً للمتصفح.
إنشاء عنصر مخصص أمر بسيط ومباشر، وهو يربط تلقائيًا العرض (view) الذي يعرّفه مكوّنك بكشف التغييرات وربط البيانات (data binding)، رابطًا وظائف Angular بما يقابلها في HTML المدمج.

## استخدام العناصر المخصصة {#using-custom-elements}

تقلع العناصر المخصصة من تلقاء نفسها، فهي تبدأ عند إضافتها إلى DOM، وتُدمَّر عند إزالتها منه.
وبمجرد إضافة عنصر مخصص إلى DOM في أي صفحة، يبدو ويتصرف مثل أي عنصر HTML آخر، ولا يتطلب أي معرفة خاصة بمصطلحات Angular أو أعراف استخدامه.

لإضافة الحزمة `@angular/elements` إلى مساحة العمل (workspace)، نفّذ الأمر التالي:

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

تحوّل الدالة `createCustomElement()` المكوّن إلى صنف يمكن تسجيله لدى المتصفح بوصفه عنصرًا مخصصًا.
بعد أن تسجّل صنفك المُهيّأ في سجل العناصر المخصصة في المتصفح، استخدم العنصر الجديد تمامًا مثل عنصر HTML مدمج في المحتوى الذي تضيفه مباشرة إلى DOM:

```html
<my-popup message="Use Angular!" />
```

عند وضع عنصرك المخصص في صفحة، ينشئ المتصفح نسخة (instance) من الصنف المسجَّل ويضيفها إلى DOM.
يوفّر قالب المكوّن المحتوى، وهو يستخدم صيغة قوالب Angular، ويُعرَض باستخدام بيانات المكوّن وبيانات DOM.
تقابل خصائص المُدخلات (input) في المكوّن سمات المُدخلات في العنصر.

## تحويل المكوّنات إلى عناصر مخصصة {#transforming-components-to-custom-elements}

يوفر Angular الدالة `createCustomElement()` لتحويل مكوّن Angular، مع تبعياته (dependencies)، إلى عنصر مخصص.

تطبّق عملية التحويل الواجهة `NgElementConstructor`، وتنشئ
صنف دالة بناء (constructor) مُهيّأً لإنتاج نسخة ذاتية الإقلاع من مكوّنك.

استخدم الدالة الأصلية في المتصفح [`customElements.define()`](https://developer.mozilla.org/docs/Web/API/CustomElementRegistry/define) لتسجيل دالة البناء المُهيّأة ووسم العنصر المخصص المرتبط بها في [`CustomElementRegistry`](https://developer.mozilla.org/docs/Web/API/CustomElementRegistry) الخاص بالمتصفح.
وعندما يصادف المتصفح وسم العنصر المسجَّل، يستخدم دالة البناء لإنشاء نسخة من العنصر المخصص.

IMPORTANT: تجنّب استخدام محدِّد (selector) المكوّن اسمًا لوسم العنصر المخصص.
قد يؤدي ذلك إلى سلوك غير متوقع، لأن Angular ينشئ نسختين من المكوّن لعنصر DOM واحد:
مكوّن Angular عادي، ومكوّن ثانٍ يستخدم العنصر المخصص.

### المقابلة {#mapping}

_يستضيف_ العنصر المخصص مكوّن Angular، موفرًا جسرًا بين البيانات والمنطق المعرَّفين في المكوّن وواجهات DOM القياسية.
تُقابل خصائص المكوّن ومنطقه مباشرة سمات HTML ونظام أحداث المتصفح.

- تحلّل واجهة الإنشاء المكوّن بحثًا عن خصائص المُدخلات، وتعرّف سمات مقابلة للعنصر المخصص.
  وتحوّل أسماء الخصائص لتصبح متوافقة مع العناصر المخصصة التي لا تميّز بين حالة الأحرف.
  تستخدم أسماء السمات الناتجة أحرفًا صغيرة مفصولة بشرطات.
  فمثلًا، لمكوّن يحتوي على `inputProp = input('', {alias: 'myInputProp'})`، يعرّف العنصر المخصص المقابل سمة `my-input-prop`.

- تُرسَل مُخرجات (outputs) المكوّن على شكل [أحداث مخصصة](https://developer.mozilla.org/docs/Web/API/CustomEvent) في HTML، ويطابق اسم الحدث المخصص اسم المُخرج.
  فمثلًا، لمكوّن يحتوي على `valueChanged = output()`، يرسل العنصر المخصص المقابل أحداثًا باسم "valueChanged"، وتُخزَّن البيانات المرسَلة في خاصية `detail` للحدث.
  وإذا وفّرت اسمًا بديلًا (alias)، فتُستخدم تلك القيمة؛ فمثلًا، ينتج عن `clicks = output<string>({alias: 'myClick'});` إرسال أحداث باسم "myClick".

للمزيد من المعلومات، راجع توثيق مكوّنات الويب حول [إنشاء الأحداث المخصصة](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events#creating_custom_events).

## مثال: خدمة النوافذ المنبثقة {#example-a-popup-service}

لإضافة مكوّن إلى تطبيق في وقت التشغيل، يمكنك [عرضه برمجيًا](guide/components/programmatic-rendering) باستخدام واجهة `createComponent`.
في هذا الأسلوب، تكون مسؤولًا عن البنية التحتية المحيطة: إرفاق العرض المضيف للمكوّن بـ `ApplicationRef` كي يعمل كشف التغييرات، وضبط مُدخلاته، والاشتراك في مُخرجاته، وفصل العرض وتنظيفه عند إزالة المكوّن.

يجعل استخدام عنصر Angular مخصص العملية أبسط وأكثر شفافية، إذ يوفر كل هذه البنية التحتية تلقائيًا، وكل ما عليك هو تحديد نوع معالجة الأحداث التي تريدها.

يعرّف تطبيق المثال التالي، خدمة النوافذ المنبثقة (Popup Service)، مكوّنًا يمكنك إما تحميله ديناميكيًا أو تحويله إلى عنصر مخصص.

| الملفات            | التفاصيل                                                                                                                                                                                                             |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `popup.ts`         | يعرّف عنصرًا منبثقًا بسيطًا يعرض رسالة مُدخلة، مع بعض الحركات والتنسيق.                                                                                                                    |
| `popup.service.ts` | ينشئ خدمة (service) قابلة للحقن توفر طريقتين مختلفتين لاستدعاء `Popup`: مكوّنًا ديناميكيًا، أو عنصرًا مخصصًا. لاحظ مقدار الإعداد الإضافي الذي تتطلبه طريقة التحميل الديناميكي.        |
| `app.ts`           | يعرّف المكوّن الجذر للتطبيق، وهو يستخدم `PopupService` لإضافة النافذة المنبثقة إلى DOM في وقت التشغيل. وعند تشغيل التطبيق، تحوّل دالة البناء (constructor) في المكوّن الجذر `Popup` إلى عنصر مخصص. |

للمقارنة، يوضّح المثال الطريقتين معًا.
أحد الزرين يضيف النافذة المنبثقة بطريقة التحميل الديناميكي، والآخر يستخدم العنصر المخصص.
النتيجة واحدة، لكن التحضير مختلف.

<docs-code-multifile>
    <docs-code language="angular-ts" header="popup.ts" path="adev/src/content/examples/elements/src/app/popup.ts"/>
    <docs-code header="popup.service.ts" path="adev/src/content/examples/elements/src/app/popup.service.ts"/>
    <docs-code header="app.ts" path="adev/src/content/examples/elements/src/app/app.ts"/>
</docs-code-multifile>

## تعريفات الأنواع للعناصر المخصصة {#typings-for-custom-elements}

تُرجع واجهات DOM العامة، مثل `document.createElement()` أو `document.querySelector()`، نوع عنصر يناسب الوسائط المحددة.
فمثلًا، يُرجع استدعاء `document.createElement('a')` عنصر `HTMLAnchorElement`، ويعلم TypeScript أن له خاصية `href`.
وبالمثل، يُرجع `document.createElement('div')` عنصر `HTMLDivElement`، ويعلم TypeScript أنه لا يملك خاصية `href`.

وعند استدعاء هذه الدوال بعناصر غير معروفة، مثل اسم عنصر مخصص \(`popup-element` في مثالنا\)، تُرجع نوعًا عامًا، مثل `HTMLElement`، لأن TypeScript لا يستطيع استنتاج النوع الصحيح للعنصر المُرجَع.

توسّع العناصر المخصصة المنشأة باستخدام Angular النوع `NgElement` \(الذي يوسّع بدوره `HTMLElement`\).
وبالإضافة إلى ذلك، سيكون لهذه العناصر المخصصة خاصية لكل مُدخل من مُدخلات المكوّن المقابل.
فمثلًا، لعنصرنا `popup-element` خاصية `message` من النوع `string`.

هناك عدة خيارات إذا أردت الحصول على أنواع صحيحة لعناصرك المخصصة.
افترض أنك تنشئ عنصرًا مخصصًا `my-dialog` اعتمادًا على المكوّن التالي:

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

ينبغي توخي الحذر عند تدمير العناصر المخصصة المنشأة باستخدام `@angular/elements` ثم إعادة إرفاقها، بسبب مشكلات في دالة رد النداء (callback) [disconnect()](https://github.com/angular/angular/issues/38778). والحالات التي قد تواجه فيها هذه المشكلة هي:

- عرض مكوّن داخل `ng-if` أو `ng-repeat` في `AngularJS`
- فصل عنصر يدويًا وإعادة إرفاقه بـ DOM
