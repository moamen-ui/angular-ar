# تمرير البيانات إلى المكوّنات باستخدام إشارات المُدخلات

بعد أن تعلّمت [إدارة البيانات غير المتزامنة باستخدام الإشارات (signals)](/tutorials/signals/4-managing-async-data-with-signals)، لنستكشف واجهة `input()` في Angular القائمة على الإشارات لتمرير البيانات من المكوّنات (components) الأب إلى المكوّنات الابنة، مما يجعل تدفق البيانات بين المكوّنات أكثر تفاعلية وكفاءة. إذا كنت معتادًا على خصائص المكوّنات (props) في أطر عمل أخرى، فالمُدخلات (inputs) هي الفكرة نفسها.

في هذا النشاط، ستضيف مُدخلات إشارية إلى مكوّن بطاقة منتج، وترى كيف تتدفق بيانات المكوّن الأب إلى الأسفل بشكل تفاعلي.

<hr />

<docs-workflow>

<docs-step title="أضف مُدخلات إشارية إلى ProductCard {#add-signal-inputs-to-productcard}">
أضف دوال `input()` الإشارية لاستقبال البيانات في المكوّن `product-card`.

```ts
// Add imports for signal inputs
import {Component, input, ChangeDetectionStrategy} from '@angular/core';

// Add these signal inputs
name = input.required<string>();
price = input.required<number>();
available = input<boolean>(true);
```

لاحظ أن `input.required()` تنشئ مُدخلًا يجب توفيره، بينما يكون `input()` ذو القيمة الافتراضية اختياريًا.
</docs-step>

<docs-step title="اربط المُدخلات بالقالب {#connect-inputs-to-the-template}">
حدّث القالب في `product-card` لعرض قيم المُدخلات الإشارية.

```angular-html
<div class="product-card">
  <h3>{{ name() }}</h3>
  <p class="price">\${{ price() }}</p>
  <p class="status">
    Status:
    @if (available()) {
      Available
    } @else {
      Out of Stock
    }
  </p>
</div>
```

تعمل إشارات المُدخلات في القوالب مثل الإشارات العادية تمامًا؛ استدعها كدوال للوصول إلى قيمها.
</docs-step>

<docs-step title="اربط إشارات المكوّن الأب بمُدخلات المكوّن الابن {#connect-parent-signals-to-child-inputs}">
حدّث استخدام `product-card` في `app.ts` لتمرير قيم إشارات ديناميكية بدلًا من القيم الثابتة.

```html
<!-- Change from static values: -->
<product-card name="Static Product" price="99" available="true" />

<!-- To dynamic signals: -->
<product-card [name]="productName()" [price]="productPrice()" [available]="productAvailable()" />
```

تنشئ الأقواس المربعة `[]` ربط خصائص يمرر قيم الإشارات الحالية إلى المكوّن الابن.
</docs-step>

<docs-step title="اختبر التحديثات التفاعلية {#test-reactive-updates}">
أضف دوال في `app.ts` لتحديث إشارات المكوّن الأب، وشاهد كيف يستجيب المكوّن الابن تلقائيًا.

```ts
updateProduct() {
  this.productName.set(`Product ${Math.floor(Math.random() * 100)}`);
  this.productPrice.set(Math.floor(Math.random() * 500) + 50);
}

toggleAvailability() {
  this.productAvailable.set(!this.productAvailable());
}
```

```html
<!-- Add controls to test reactivity -->
<div class="controls">
  <button (click)="updateProduct()">Update Product Data</button>
  <button (click)="toggleAvailability()">Toggle Availability</button>
</div>
```

عندما تتغيّر إشارات المكوّن الأب، يستقبل المكوّن الابن القيم الجديدة ويعرضها تلقائيًا!
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت كيف تعمل المُدخلات الإشارية:

- **المُدخلات الإشارية** - استخدم `input()` و`input.required()` لاستقبال البيانات من المكوّنات الأب
- **تحديثات تفاعلية** - تتحدّث المكوّنات الابنة تلقائيًا عند تغيّر قيم إشارات المكوّن الأب
- **أمان الأنواع** - توفّر المُدخلات الإشارية تحققًا كاملًا من أنواع TypeScript
- **القيم الافتراضية** - يمكن أن تكون للمُدخلات الاختيارية قيم افتراضية، بينما يجب توفير المُدخلات المطلوبة

تجعل المُدخلات الإشارية التواصل بين المكوّنات أكثر تفاعلية، وتغني في كثير من الحالات عن خطّافات دورة الحياة `OnChanges`.

في الدرس التالي، ستتعرّف على [الربط ثنائي الاتجاه باستخدام إشارات النموذج](/tutorials/signals/6-two-way-binding-with-model-signals)!
