# استخدام الـ signals مع الـ services

بعد أن تعلّمت [الـ two-way binding باستخدام الـ model signals](/tutorials/signals/6-two-way-binding-with-model-signals)، لنستكشف كيفية استخدام الـ signals مع الـ services في Angular. الـ services مثالية لمشاركة الحالة (state) التفاعلية (reactive) بين عدة components، وتجعل الـ signals ذلك أقوى بتوفير change detection تلقائي وأنماط تفاعلية واضحة.

في هذا النشاط، ستتعلم كيف تنشئ مخزنًا لسلة التسوق باستخدام الـ signals يتيح للـ component الخاص بعرض السلة أن يستجيب لتغيّرات الحالة تلقائيًا.

<hr />

<docs-workflow>

<docs-step title="أضف signals مخزن السلة {#add-cart-store-signals}">
أضف signals للقراءة فقط وcomputed signals لجعل حالة السلة تفاعلية في `cart-store.ts`.

```ts
// Add the computed import
import {Service, signal, computed} from '@angular/core';

// Then add these signals to the class:

// Readonly signals
readonly cartItems = this.items.asReadonly();

// Computed signals
readonly totalQuantity = computed(() => {
  return this.items().reduce((sum, item) => sum + item.quantity, 0);
});

readonly totalPrice = computed(() => {
  return this.items().reduce((sum, item) => sum + item.price * item.quantity, 0);
});
```

تتيح هذه الـ signals للـ components الوصول بشكل تفاعلي إلى بيانات السلة والمجاميع المحسوبة. وتمنع الدالة `asReadonly()` الشيفرة الخارجية من تعديل عناصر السلة مباشرة، بينما تنشئ `computed()` حالة مشتقة تتحدّث تلقائيًا عند تغيّر الـ signal المصدر.
</docs-step>

<docs-step title="أكمل دوال تحديث الكمية {#complete-the-quantity-update-methods}">
يستخدم الـ component الخاص بعرض السلة في `cart-display.ts` الـ signals الخاصة بمخزن السلة في الـ template مسبقًا. أكمل دوال تحديث الكمية لتعديل عناصر السلة:

```ts
increaseQuantity(id: string) {
  const items = this.cartStore.cartItems();
  const currentItem = items.find((item) => item.id === id);
  if (currentItem) {
    this.cartStore.updateQuantity(id, currentItem.quantity + 1);
  }
}

decreaseQuantity(id: string) {
  const items = this.cartStore.cartItems();
  const currentItem = items.find((item) => item.id === id);
  if (currentItem && currentItem.quantity > 1) {
    this.cartStore.updateQuantity(id, currentItem.quantity - 1);
  }
}
```

تقرأ هذه الدوال حالة السلة الحالية باستخدام `cartItems()` وتحدّث الكميات عبر دوال المخزن. وتتحدّث واجهة المستخدم تلقائيًا عند تغيّر الـ signals!
</docs-step>

<docs-step title="حدّث الـ component الرئيسي للتطبيق {#update-the-main-app-component}">
حدّث الـ component الرئيسي للتطبيق في `app.ts` ليستخدم الـ service الخاص بالسلة ويعرض الـ component الخاص بالسلة.

```angular-ts
import {Component, inject} from '@angular/core';
import {CartStore} from './cart-store';
import {CartDisplay} from './cart-display';

@Component({
  selector: 'app-root',
  imports: [CartDisplay],
  template: `
    <div class="shopping-app">
      <header>
        <h1>Signals with Services Demo</h1>
        <div class="cart-badge">
          Cart: {{ cartStore.totalQuantity() }} items (\${{ cartStore.totalPrice() }})
        </div>
      </header>

      <main>
        <cart-display />
      </main>
    </div>
  `,
  styleUrl: './app.css',
})
export class App {
  cartStore = inject(CartStore);
}
```

</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الآن كيف تستخدم الـ signals مع الـ services. مفاهيم أساسية ينبغي تذكّرها:

- **الـ signals على مستوى الـ service**: يمكن للـ services استخدام الـ signals لإدارة الحالة التفاعلية
- **الـ dependency injection**: استخدم `inject()` للوصول من الـ components إلى الـ services التي تحتوي على signals
- **الـ computed signals في الـ services**: أنشئ حالة مشتقة تتحدّث تلقائيًا
- **الـ signals للقراءة فقط**: اكشف نسخًا للقراءة فقط من الـ signals لمنع التعديل الخارجي للقيمة نفسها (mutation)

في الدرس التالي، ستتعرّف على [كيفية استخدام الـ signals مع الـ directives](/tutorials/signals/8-using-signals-with-directives)!
