# تمرير البيانات إلى الـ components باستخدام الـ input signals

بعد أن تعلّمت [إدارة البيانات غير المتزامنة باستخدام الـ signals](/tutorials/signals/4-managing-async-data-with-signals)، لنستكشف الـ API `input()` القائم على الـ signals في Angular لتمرير البيانات من الـ components الآباء (parent) إلى الـ components الأبناء (child)، مما يجعل تدفق البيانات بين الـ components أكثر تفاعلية (reactive) وكفاءة. إذا كنت معتادًا على الـ props الخاصة بالـ components في أطر عمل (framework) أخرى، فالـ inputs هي الفكرة نفسها.

في هذا النشاط، ستضيف signal inputs إلى component لبطاقة منتج، وترى كيف تتدفق بيانات الـ component الأب إلى الأسفل بشكل تفاعلي.

<hr />

<docs-workflow>

<docs-step title="أضف signal inputs إلى ProductCard {#add-signal-inputs-to-productcard}">
أضف دوال `input()` الخاصة بالـ signals لاستقبال البيانات في الـ component `product-card`.

```ts
// Add imports for signal inputs
import {Component, input, ChangeDetectionStrategy} from '@angular/core';

// Add these signal inputs
name = input.required<string>();
price = input.required<number>();
available = input<boolean>(true);
```

لاحظ أن `input.required()` تنشئ input يجب توفيره، بينما يكون `input()` ذو القيمة الافتراضية اختياريًا.
</docs-step>

<docs-step title="اربط الـ inputs بالـ template {#connect-inputs-to-the-template}">
حدّث الـ template في `product-card` لعرض قيم الـ signal inputs.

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

تعمل الـ input signals في الـ templates مثل الـ signals العادية تمامًا؛ استدعها كدوال (function) للوصول إلى قيمها.
</docs-step>

<docs-step title="اربط الـ signals في الـ component الأب بالـ inputs في الـ component الابن {#connect-parent-signals-to-child-inputs}">
حدّث استخدام `product-card` في `app.ts` لتمرير قيم signals ديناميكية بدلًا من القيم الثابتة (static).

```html
<!-- Change from static values: -->
<product-card name="Static Product" price="99" available="true" />

<!-- To dynamic signals: -->
<product-card [name]="productName()" [price]="productPrice()" [available]="productAvailable()" />
```

تنشئ الأقواس المربعة `[]` property bindings تمرر قيم الـ signals الحالية إلى الـ component الابن.
</docs-step>

<docs-step title="اختبر التحديثات التفاعلية {#test-reactive-updates}">
أضف دوال في `app.ts` لتحديث الـ signals في الـ component الأب، وشاهد كيف يستجيب الـ component الابن تلقائيًا.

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

عندما تتغيّر الـ signals في الـ component الأب، يستقبل الـ component الابن القيم الجديدة ويعرضها تلقائيًا!
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت كيف تعمل الـ signal inputs:

- **الـ signal inputs** - استخدم `input()` و`input.required()` لاستقبال البيانات من الـ components الآباء
- **تحديثات تفاعلية** - تتحدّث الـ components الأبناء تلقائيًا عند تغيّر قيم الـ signals في الـ component الأب
- **أمان الأنواع (type safety)** - توفّر الـ signal inputs تحققًا كاملًا من أنواع TypeScript
- **القيم الافتراضية** - يمكن أن تكون للـ inputs الاختيارية قيم افتراضية، بينما يجب توفير الـ inputs المطلوبة

تجعل الـ signal inputs التواصل بين الـ components أكثر تفاعلية، وتغني في كثير من الحالات عن الـ lifecycle hook `OnChanges`.

في الدرس التالي، ستتعرّف على [الـ two-way binding باستخدام الـ model signals](/tutorials/signals/6-two-way-binding-with-model-signals)!
