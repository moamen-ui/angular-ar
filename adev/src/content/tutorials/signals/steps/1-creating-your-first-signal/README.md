# إنشاء الـ signal الأول وتحديثه

أهلًا بك في درس الـ signals في Angular! [الـ signals](/essentials/signals) هي اللبنة التفاعلية (reactive) الأولية في Angular، وتوفّر طريقة لإدارة الحالة (state) وتحديث واجهة المستخدم تلقائيًا عند تغيّر تلك الحالة.

في هذا النشاط، ستتعلم كيف:

- تنشئ أول signal لك باستخدام الدالة `signal()`
- تعرض قيمته في الـ template
- تحدّث قيمة الـ signal باستخدام الدالتين `set()` و`update()`

لنبنِ نظامًا تفاعليًا لحالة المستخدم باستخدام الـ signals!

<hr />

<docs-workflow>

<docs-step title="استورد الدالة signal {#import-the-signal-function}">
استورد الدالة `signal` من `@angular/core` في أعلى ملف الـ component.

```ts
import {Component, signal, ChangeDetectionStrategy} from '@angular/core';
```

</docs-step>

<docs-step title="أنشئ signal في الـ component {#create-a-signal-in-your-component}">
أضف signal باسم `userStatus` إلى صنف (class) الـ component، وهيّئه بالقيمة `'offline'`.

```ts
@Component({
  /* Config omitted */
})
export class App {
  userStatus = signal<'online' | 'offline'>('offline');
}
```

</docs-step>

<docs-step title="اعرض قيمة الـ signal في الـ template {#display-the-signal-value-in-the-template}">
حدّث مؤشر الحالة ليعرض حالة المستخدم الحالية عبر:
1. عمل binding للـ signal مع سمة (attribute) class باستخدام `[class]="userStatus()"`
2. عرض نص الحالة باستبدال `???` بـ `{{ userStatus() }}`

```angular-html
<!-- Update from: -->
<div class="status-indicator offline">
  <span class="status-dot"></span>
  Status: ???
</div>

<!-- To: -->
<div class="status-indicator" [class]="userStatus()">
  <span class="status-dot"></span>
  Status: {{ userStatus() }}
</div>
```

لاحظ كيف نستدعي الـ signal `userStatus()` بالأقواس لقراءة قيمته.
</docs-step>

<docs-step title="أضف دوال لتحديث الـ signal {#add-methods-to-update-the-signal}">
أضف إلى الـ component دوال تغيّر حالة المستخدم باستخدام الدالة `set()`.

```ts
goOnline() {
  this.userStatus.set('online');
}

goOffline() {
  this.userStatus.set('offline');
}
```

تستبدل الدالة `set()` قيمة الـ signal بالكامل بقيمة جديدة.

</docs-step>

<docs-step title="اربط أزرار التحكم {#wire-up-the-control-buttons}">
الأزرار موجودة في الـ template مسبقًا. اربطها الآن بدوالّك بإضافة:
1. معالجات النقر (click handler) باستخدام `(click)`
2. حالات التعطيل باستخدام `[disabled]` عندما يكون المستخدم في تلك الحالة بالفعل

```html
<!-- Add bindings to the existing buttons: -->
<button (click)="goOnline()" [disabled]="userStatus() === 'online'">Go Online</button>
<button (click)="goOffline()" [disabled]="userStatus() === 'offline'">Go Offline</button>
```

</docs-step>

<docs-step title="أضف دالة تبديل باستخدام update() {#add-a-toggle-method-using-update}">
أضف دالة `toggleStatus()` تبدّل بين online وoffline باستخدام الدالة `update()`.

```ts
toggleStatus() {
  this.userStatus.update(current => current === 'online' ? 'offline' : 'online');
}
```

تأخذ الدالة `update()` دالة تستقبل القيمة الحالية وتُرجع القيمة الجديدة. وهذا مفيد عندما تحتاج إلى تعديل القيمة الموجودة بناءً على حالتها الحالية.

</docs-step>

<docs-step title="أضف معالج زر التبديل {#add-the-toggle-button-handler}">
زر التبديل موجود في الـ template مسبقًا. اربطه بدالتك `toggleStatus()`:

```html
<button (click)="toggleStatus()" class="toggle-btn">Toggle Status</button>
```

</docs-step>

</docs-workflow>

تهانينا! لقد أنشأت أول signal لك وتعلّمت كيف تحدّثه باستخدام الدالتين `set()` و`update()`. تنشئ الدالة `signal()` قيمة تفاعلية يتتبّعها Angular، وعندما تحدّثها تعكس واجهة المستخدم التغييرات تلقائيًا.

في الدرس التالي، ستتعلم [كيفية اشتقاق الحالة من الـ signals باستخدام computed](/tutorials/signals/2-deriving-state-with-computed-signals)!
