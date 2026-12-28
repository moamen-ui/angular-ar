# الاستعلام عن العناصر الابنة باستخدام استعلامات الإشارات

بعد أن تعلّمت [كيفية استخدام الإشارات (signals) مع الموجّهات](/tutorials/signals/8-using-signals-with-directives)، لنستكشف واجهات الاستعلام (query) القائمة على الإشارات. توفّر هذه الواجهات طريقة تفاعلية للوصول إلى المكوّنات (components) والموجّهات (directives) الابنة والتعامل معها. ويمكن لكل من المكوّنات والموجّهات أن تجري استعلامات وأن يُستعلم عنها أيضًا. وعلى عكس ViewChild التقليدي، تتحدّث استعلامات الإشارات تلقائيًا وتوفّر وصولًا آمن الأنواع إلى المكوّنات والموجّهات الابنة.

في هذا النشاط، ستضيف استعلامات viewChild للتعامل برمجيًا مع المكوّنات الابنة.

<hr />

<docs-workflow>

<docs-step title="أضف استيراد viewChild {#add-viewchild-import}">
أولًا، أضف استيراد `viewChild` للوصول إلى المكوّنات الابنة في `app.ts`.

```ts
import {Component, signal, computed, viewChild, ChangeDetectionStrategy} from '@angular/core';
```

</docs-step>

<docs-step title="أنشئ استعلامات viewChild {#create-viewchild-queries}">
أضف استعلامات viewChild إلى المكوّن App للوصول إلى المكوّنات الابنة.

```ts
// Query APIs to access child components
firstProduct = viewChild(ProductCard);
cartSummary = viewChild(CartSummary);
```

تنشئ هذه الاستعلامات إشارات تشير إلى نسخ (instances) المكوّنات الابنة.
</docs-step>

<docs-step title="نفّذ دوال المكوّن الأب {#implement-parent-methods}">
استخدم استعلامات viewChild لاستدعاء دوال المكوّنات الابنة في `app.ts`:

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

انقر الأزرار لترى كيف تمكّن استعلامات viewChild المكوّنات الأب من التحكم في سلوك المكوّنات الابنة.
</docs-step>

</docs-workflow>

رائع! لقد تعلّمت كيف تستخدم واجهات الاستعلام القائمة على الإشارات للتعامل مع المكوّنات الابنة:

في الدرس التالي، ستتعرّف على [كيفية الاستجابة لتغيّرات الإشارات باستخدام effect](/tutorials/signals/10-reacting-to-signal-changes-with-effect)!
