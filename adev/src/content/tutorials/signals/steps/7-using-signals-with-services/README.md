# استخدام الإشارات مع الخدمات

بعد أن تعلّمت [الربط ثنائي الاتجاه باستخدام إشارات النموذج (model signals)](/tutorials/signals/6-two-way-binding-with-model-signals)، لنستكشف كيفية استخدام الإشارات مع خدمات (services) Angular. الخدمات مثالية لمشاركة الحالة التفاعلية بين عدة مكوّنات، وتجعل الإشارات ذلك أقوى بتوفير كشف تلقائي للتغييرات وأنماط تفاعلية واضحة.

في هذا النشاط، ستتعلم كيف تنشئ مخزنًا لسلة التسوق باستخدام الإشارات يتيح لمكوّن عرض السلة أن يستجيب لتغيّرات الحالة تلقائيًا.

<hr />

<docs-workflow>

<docs-step title="أضف إشارات مخزن السلة {#add-cart-store-signals}">
أضف إشارات للقراءة فقط وإشارات محسوبة لجعل حالة السلة تفاعلية في `cart-store.ts`.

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

تتيح هذه الإشارات للمكوّنات الوصول بشكل تفاعلي إلى بيانات السلة والمجاميع المحسوبة. وتمنع الدالة `asReadonly()` الشيفرة الخارجية من تعديل عناصر السلة مباشرة، بينما تنشئ `computed()` حالة مشتقة تتحدّث تلقائيًا عند تغيّر الإشارة المصدر.
</docs-step>

<docs-step title="أكمل دوال تحديث الكمية {#complete-the-quantity-update-methods}">
يستخدم مكوّن عرض السلة في `cart-display.ts` إشارات مخزن السلة في قالبه مسبقًا. أكمل دوال تحديث الكمية لتعديل عناصر السلة:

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

تقرأ هذه الدوال حالة السلة الحالية باستخدام `cartItems()` وتحدّث الكميات عبر دوال المخزن. وتتحدّث واجهة المستخدم تلقائيًا عند تغيّر الإشارات!
</docs-step>

<docs-step title="حدّث مكوّن التطبيق الرئيسي {#update-the-main-app-component}">
حدّث مكوّن التطبيق الرئيسي في `app.ts` ليستخدم خدمة السلة ويعرض مكوّن السلة.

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

ممتاز! لقد تعلّمت الآن كيف تستخدم الإشارات مع الخدمات. مفاهيم أساسية ينبغي تذكّرها:

- **إشارات على مستوى الخدمة**: يمكن للخدمات استخدام الإشارات لإدارة الحالة التفاعلية
- **حقن التبعيات (dependency injection)**: استخدم `inject()` للوصول من المكوّنات إلى الخدمات التي تحتوي على إشارات
- **الإشارات المحسوبة في الخدمات**: أنشئ حالة مشتقة تتحدّث تلقائيًا
- **الإشارات للقراءة فقط**: اكشف نسخًا للقراءة فقط من الإشارات لمنع التعديلات الخارجية

في الدرس التالي، ستتعرّف على [كيفية استخدام الإشارات مع الموجّهات](/tutorials/signals/8-using-signals-with-directives)!
