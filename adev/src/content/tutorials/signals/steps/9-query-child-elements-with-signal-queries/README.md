# الاستعلام عن العناصر الابنة باستخدام الـ signal queries

بعد أن تعلّمت [كيفية استخدام الـ signals مع الـ directives](/tutorials/signals/8-using-signals-with-directives)، لنستكشف الـ query APIs القائمة على الـ signals. توفّر هذه الـ APIs طريقة تفاعلية (reactive) للوصول إلى الـ components والـ directives الأبناء (child) والتعامل معها. ويمكن لكل من الـ components والـ directives أن تجري queries وأن يُستعلم عنها أيضًا. وعلى عكس ViewChild التقليدي، تتحدّث الـ signal queries تلقائيًا وتوفّر وصولًا آمن الأنواع (type-safe) إلى الـ components والـ directives الأبناء.

في هذا النشاط، ستضيف الـ viewChild queries للتعامل برمجيًا مع الـ components الأبناء.

<hr />

<docs-workflow>

<docs-step title="أضف استيراد viewChild {#add-viewchild-import}">
أولًا، أضف استيراد `viewChild` للوصول إلى الـ components الأبناء في `app.ts`.

```ts
import {Component, signal, computed, viewChild, ChangeDetectionStrategy} from '@angular/core';
```

</docs-step>

<docs-step title="أنشئ الـ viewChild queries {#create-viewchild-queries}">
أضف الـ viewChild queries إلى الـ component App للوصول إلى الـ components الأبناء.

```ts
// Query APIs to access child components
firstProduct = viewChild(ProductCard);
cartSummary = viewChild(CartSummary);
```

تنشئ هذه الـ queries signals تشير إلى نسخ الـ components الأبناء.
</docs-step>

<docs-step title="نفّذ دوال الـ component الأب {#implement-parent-methods}">
استخدم الـ viewChild queries لاستدعاء دوال الـ components الأبناء في `app.ts`:

```ts
showFirstProductDetails() {
  const product = this.firstProduct();
  if (product) {
    product.highlight();
  }
}

initiateCheckout() {
  const summary = this.cartSummary();
  if (summary) {
    summary.initiateCheckout();
  }
}
```

</docs-step>

<docs-step title="اختبر التفاعلات {#test-the-interactions}">
ينبغي أن تعمل أزرار التحكم الآن:

- **"Show First Product Details"** - يستدعي `highlight()` في ProductCard
- **"Initiate Checkout"** - يستدعي `initiateCheckout()` في CartSummary

انقر الأزرار لترى كيف تمكّن الـ viewChild queries الـ components الآباء (parent) من التحكم في سلوك الـ components الأبناء.
</docs-step>

</docs-workflow>

رائع! لقد تعلّمت كيف تستخدم الـ query APIs القائمة على الـ signals للتعامل مع الـ components الأبناء:

في الدرس التالي، ستتعرّف على [كيفية الاستجابة لتغيّرات الـ signals باستخدام effect](/tutorials/signals/10-reacting-to-signal-changes-with-effect)!
