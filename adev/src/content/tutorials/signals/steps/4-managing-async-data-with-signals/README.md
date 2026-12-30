# إدارة البيانات غير المتزامنة باستخدام الـ signals مع الـ Resources API

بعد أن تعلّمت [كيفية اشتقاق الحالة (state) باستخدام الـ linked signals](/tutorials/signals/3-deriving-state-with-linked-signals)، لنستكشف كيفية التعامل مع البيانات غير المتزامنة (asynchronous) باستخدام الـ Resource API. يوفّر هذا الـ API طريقة قوية لإدارة العمليات غير المتزامنة باستخدام الـ signals، مع دعم مدمج لحالات التحميل ومعالجة الأخطاء وإدارة الطلبات (request).

في هذا النشاط، ستتعلم كيف تستخدم الدالة `resource()` لتحميل البيانات بشكل غير متزامن، وكيف تتعامل مع الحالات المختلفة للعمليات غير المتزامنة، من خلال بناء أداة لتحميل ملف تعريف المستخدم توضّح عمل الـ Resource API.

<hr />

<docs-workflow>

<docs-step title="استورد الدالة resource والـ API {#import-resource-function-and-api}">
أضف `resource` إلى عبارات الاستيراد الموجودة، واستورد دالة الـ API الوهمية.

```ts
// Add resource to existing imports
import {Component, signal, computed, resource, ChangeDetectionStrategy} from '@angular/core';
// Import mock API function
import {getUserData} from './user-api';
```

</docs-step>

<docs-step title="أنشئ resource لبيانات المستخدم {#create-a-resource-for-user-data}">
أضف في صنف (class) الـ component خاصية (property) تنشئ resource يحمّل بيانات المستخدم بناءً على signal لمعرّف المستخدم.

```ts
userId = signal(1);

userResource = resource({
  params: () => ({id: this.userId()}),
  loader: (params) => getUserData(params.params.id),
});
```

</docs-step>

<docs-step title="أضف دوال للتعامل مع الـ resource {#add-methods-to-interact-with-the-resource}">
أضف دوال لتغيير معرّف المستخدم وإعادة تحميل الـ resource.

```ts
loadUser(id: number) {
  this.userId.set(id);
}

reloadUser() {
  this.userResource.reload();
}
```

يؤدي تغيير الـ signal الخاص بالمعاملات params تلقائيًا إلى إعادة التحميل، ويمكنك أيضًا إعادة التحميل يدويًا باستخدام `reload()`.
</docs-step>

<docs-step title="أنشئ computed signals لحالات الـ resource {#create-computed-signals-for-resource-states}">
أضف computed signals للوصول إلى الحالات المختلفة للـ resource.

```ts
isLoading = this.userResource.isLoading;
hasError = computed(() => this.userResource.status() === 'error');
```

توفّر الـ resources signal `status()` يمكن أن يكون 'loading' أو 'reloading' أو 'resolved' أو 'error'، وsignal `value()` للبيانات المحمّلة، ودالة `hasValue()` تتحقق بأمان من توفّر البيانات. وتكون قيمة الـ signal `isLoading()` هي true في كلتا الحالتين 'loading' و'reloading'.
</docs-step>

<docs-step title="اربط الأزرار واعرض حالات الـ resource {#wire-up-the-buttons-and-display-resource-states}">
بنية الـ template جاهزة مسبقًا. اربط الآن كل شيء:

الجزء 1. **أضف معالجات النقر (click handler) إلى الأزرار:**

```html
<button (click)="loadUser(1)">Load User 1</button>
<button (click)="loadUser(2)">Load User 2</button>
<button (click)="loadUser(999)">Load Invalid User</button>
<button (click)="reloadUser()">Reload</button>
```

الجزء 2. **استبدل النص المؤقت بمعالجة حالات الـ resource:**

```angular-html
@if (isLoading()) {
  <p>Loading user...</p>
} @else if (hasError()) {
  <p class="error">Error: {{ userResource.error()?.message }}</p>
} @else if (userResource.hasValue()) {
  <div class="user-info">
    <h3>{{ userResource.value().name }}</h3>
    <p>{{ userResource.value().email }}</p>
  </div>
}
```

يوفّر الـ resource دوال مختلفة للتحقق من حالته:

- `isLoading()` - تكون true أثناء جلب البيانات
- `hasError()` - تكون true عند حدوث خطأ
- `userResource.hasValue()` - تكون true عند توفّر البيانات
- `userResource.value()` - للوصول إلى البيانات المحمّلة
- `userResource.error()` - للوصول إلى معلومات الخطأ

</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الآن كيف تستخدم الـ Resource API مع الـ signals. مفاهيم أساسية ينبغي تذكّرها:

- **الـ resources تفاعلية (reactive)**: تعيد التحميل تلقائيًا عند تغيّر params
- **إدارة مدمجة للحالة**: توفّر الـ resources الـ signals `status()` و`value()` و`error()`
- **تنظيف تلقائي**: تتولى الـ resources إلغاء الطلبات والتنظيف تلقائيًا
- **تحكم يدوي**: يمكنك إعادة التحميل أو إلغاء الطلبات يدويًا عند الحاجة

في الدرس التالي، ستتعلم [كيفية تمرير البيانات إلى الـ components باستخدام الـ input signals](/tutorials/signals/5-component-communication-with-signals)!
