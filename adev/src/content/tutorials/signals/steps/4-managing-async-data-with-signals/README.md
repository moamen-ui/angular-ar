# إدارة البيانات غير المتزامنة باستخدام الإشارات وواجهة Resources البرمجية

بعد أن تعلّمت [كيفية اشتقاق الحالة باستخدام الإشارات المرتبطة (linked signals)](/tutorials/signals/3-deriving-state-with-linked-signals)، لنستكشف كيفية التعامل مع البيانات غير المتزامنة (asynchronous) باستخدام الواجهة البرمجية Resource (Resource API). توفّر هذه الواجهة طريقة قوية لإدارة العمليات غير المتزامنة باستخدام الإشارات، مع دعم مدمج لحالات التحميل ومعالجة الأخطاء وإدارة الطلبات.

في هذا النشاط، ستتعلم كيف تستخدم الدالة `resource()` لتحميل البيانات بشكل غير متزامن، وكيف تتعامل مع الحالات المختلفة للعمليات غير المتزامنة، من خلال بناء أداة لتحميل ملف تعريف المستخدم توضّح عمل Resource API.

<hr />

<docs-workflow>

<docs-step title="استورد الدالة resource والواجهة البرمجية {#import-resource-function-and-api}">
أضف `resource` إلى عبارات الاستيراد الموجودة، واستورد دالة الواجهة البرمجية الوهمية.

```ts
// Add resource to existing imports
import {Component, signal, computed, resource, ChangeDetectionStrategy} from '@angular/core';
// Import mock API function
import {getUserData} from './user-api';
```

</docs-step>

<docs-step title="أنشئ موردًا لبيانات المستخدم {#create-a-resource-for-user-data}">
أضف في صنف المكوّن خاصية تنشئ موردًا (resource) يحمّل بيانات المستخدم بناءً على إشارة لمعرّف المستخدم.

```ts
userId = signal(1);

userResource = resource({
  params: () => ({id: this.userId()}),
  loader: (params) => getUserData(params.params.id),
});
```

</docs-step>

<docs-step title="أضف دوال للتعامل مع المورد {#add-methods-to-interact-with-the-resource}">
أضف دوال لتغيير معرّف المستخدم وإعادة تحميل المورد.

```ts
loadUser(id: number) {
  this.userId.set(id);
}

reloadUser() {
  this.userResource.reload();
}
```

يؤدي تغيير إشارة المعاملات params تلقائيًا إلى إعادة التحميل، ويمكنك أيضًا إعادة التحميل يدويًا باستخدام `reload()`.
</docs-step>

<docs-step title="أنشئ إشارات محسوبة لحالات المورد {#create-computed-signals-for-resource-states}">
أضف إشارات محسوبة للوصول إلى الحالات المختلفة للمورد.

```ts
isLoading = this.userResource.isLoading;
hasError = computed(() => this.userResource.status() === 'error');
```

توفّر الموارد إشارة `status()` يمكن أن تكون 'loading' أو 'reloading' أو 'resolved' أو 'error'، وإشارة `value()` للبيانات المحمّلة، ودالة `hasValue()` تتحقق بأمان من توفّر البيانات. وتكون قيمة الإشارة `isLoading()` هي true في كلتا الحالتين 'loading' و'reloading'.
</docs-step>

<docs-step title="اربط الأزرار واعرض حالات المورد {#wire-up-the-buttons-and-display-resource-states}">
بنية القالب جاهزة مسبقًا. اربط الآن كل شيء:

الجزء 1. **أضف معالجات النقر إلى الأزرار:**

```html
<button (click)="loadUser(1)">Load User 1</button>
<button (click)="loadUser(2)">Load User 2</button>
<button (click)="loadUser(999)">Load Invalid User</button>
<button (click)="reloadUser()">Reload</button>
```

الجزء 2. **استبدل النص المؤقت بمعالجة حالات المورد:**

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

يوفّر المورد دوال مختلفة للتحقق من حالته:

- `isLoading()` - تكون true أثناء جلب البيانات
- `hasError()` - تكون true عند حدوث خطأ
- `userResource.hasValue()` - تكون true عند توفّر البيانات
- `userResource.value()` - للوصول إلى البيانات المحمّلة
- `userResource.error()` - للوصول إلى معلومات الخطأ

</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الآن كيف تستخدم الواجهة البرمجية Resource مع الإشارات. مفاهيم أساسية ينبغي تذكّرها:

- **الموارد تفاعلية**: تعيد التحميل تلقائيًا عند تغيّر params
- **إدارة مدمجة للحالة**: توفّر الموارد الإشارات `status()` و`value()` و`error()`
- **تنظيف تلقائي**: تتولى الموارد إلغاء الطلبات والتنظيف تلقائيًا
- **تحكم يدوي**: يمكنك إعادة التحميل أو إلغاء الطلبات يدويًا عند الحاجة

في الدرس التالي، ستتعلم [كيفية تمرير البيانات إلى المكوّنات باستخدام إشارات المُدخلات](/tutorials/signals/5-component-communication-with-signals)!
