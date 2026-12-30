# الـ two-way binding باستخدام الـ model signals

بعد أن تعلّمت [تمرير البيانات إلى الـ components باستخدام الـ input signals](/tutorials/signals/5-component-communication-with-signals)، لنستكشف الـ API `model()` في Angular للـ two-way binding. الـ model signals مثالية للـ components الخاصة بواجهة المستخدم مثل مربعات الاختيار أو منزلقات اختيار القيمة (slider) أو الـ form controls المخصصة، حيث يحتاج الـ component إلى استقبال قيمة وتحديثها معًا.

في هذا النشاط، ستنشئ component لمربع اختيار مخصص يدير حالته (state) بنفسه مع إبقاء الـ component الأب (parent) متزامنًا.

<hr />

<docs-workflow>

<docs-step title="جهّز مربع الاختيار المخصص بـ model signal {#set-up-the-custom-checkbox-with-model-signal}">
أنشئ في الـ component `custom-checkbox` model signal يستطيع استقبال قيمة الـ component الأب وتحديثها.

```ts
// Add imports for model signals
import {Component, model, input, ChangeDetectionStrategy} from '@angular/core';

// Model signal for two-way binding
checked = model.required<boolean>();

// Optional input for label
label = input<string>('');
```

على عكس الـ signals `input()` التي تكون للقراءة فقط، يمكن قراءة الـ signals `model()` والكتابة فيها.
</docs-step>

<docs-step title="أنشئ الـ template لمربع الاختيار {#create-the-checkbox-template}">
ابنِ الـ template لمربع الاختيار بحيث يستجيب للنقرات ويحدّث الـ model الخاص به.

```html
<label class="custom-checkbox">
  <input type="checkbox" [checked]="checked()" (change)="toggle()" />
  <span class="checkmark"></span>
  {{ label() }}
</label>
```

يقرأ الـ component من الـ model signal الخاص به، ولديه دالة لتحديثه.
</docs-step>

<docs-step title="أضف دالة التبديل {#add-the-toggle-method}">
نفّذ دالة التبديل التي تحدّث الـ model signal عند النقر على مربع الاختيار.

```ts
toggle() {
  // This updates BOTH the component's state AND the parent's model!
  this.checked.set(!this.checked());
}
```

عندما يستدعي الـ component الابن (child) `this.checked.set()`، ينتقل التغيير تلقائيًا إلى الـ component الأب. وهذا هو الفرق الجوهري عن الـ signals `input()`.
</docs-step>

<docs-step title="أعدّ الـ two-way binding في الـ component الأب {#set-up-two-way-binding-in-the-parent}">
أولًا، أزل التعليق عن خصائص (property) الـ model signals ودوالّها في `app.ts`:

```ts
// Parent signal models
agreedToTerms = model(false);
enableNotifications = model(true);

// Methods to test two-way binding
toggleTermsFromParent() {
  this.agreedToTerms.set(!this.agreedToTerms());
}

resetAll() {
  this.agreedToTerms.set(false);
  this.enableNotifications.set(false);
}
```

ثم حدّث الـ template:

الجزء 1. **أزل التعليق عن مربعات الاختيار وأضف الـ two-way binding:**

- استبدل `___ADD_TWO_WAY_BINDING___` بـ `[(checked)]="agreedToTerms"` في مربع الاختيار الأول
- استبدل `___ADD_TWO_WAY_BINDING___` بـ `[(checked)]="enableNotifications"` في الثاني

الجزء 2. **استبدل النصوص المؤقتة `???` بكتل @if:**

```angular-html
@if (agreedToTerms()) {
  Yes
} @else {
  No
}

@if (enableNotifications()) {
  Yes
} @else {
  No
}
```

الجزء 3. **أضف معالجات النقر (click handler) إلى الأزرار:**

```html
<button (click)="toggleTermsFromParent()">Toggle Terms from Parent</button>
<button (click)="resetAll()">Reset All</button>
```

تنشئ الصياغة (syntax) `[(checked)]` two-way binding: تتدفق البيانات إلى الأسفل نحو الـ component، وتعود التغييرات إلى الأعلى نحو الـ component الأب عبر إطلاق حدث (event) يشير إلى الـ signal نفسه، وهو _لا_ يستدعي الـ getter الخاص بالـ signal مباشرة.
</docs-step>

<docs-step title="اختبر الـ two-way binding {#test-the-two-way-binding}">
تفاعل مع تطبيقك لترى الـ two-way binding أثناء عمله:

1. **انقر مربعات الاختيار** - يحدّث الـ component حالته الخاصة ويُعلم الـ component الأب
2. **انقر "Toggle Terms from Parent"** - تنتقل تحديثات الـ component الأب إلى الأسفل نحو الـ component
3. **انقر "Reset All"** - يعيد الـ component الأب ضبط كلا الـ models، وتتحدّث الـ components تلقائيًا

يستطيع كل من الـ component الأب والابن تحديث الحالة المشتركة، ويبقى كلاهما متزامنًا تلقائيًا!
</docs-step>

</docs-workflow>

رائع! لقد تعلّمت كيف تتيح الـ model signals الـ two-way binding:

- **الـ model signals** - استخدم `model()` و`model.required()` للقيم التي يمكن قراءتها والكتابة فيها
- **الـ two-way binding** - استخدم صياغة `[(property)]` لربط الـ signals في الـ component الأب بالـ models في الـ component الابن
- **مثالية للـ components الخاصة بواجهة المستخدم** - مربعات الاختيار والـ form controls والأدوات المصغرة التي تحتاج إلى إدارة حالتها الخاصة
- **مزامنة تلقائية** - يبقى الـ component الأب والـ component الابن متزامنين دون معالجة يدوية للأحداث

**متى تستخدم `model()` بدلًا من `input()`:**

- استخدم `input()` للبيانات التي تتدفق إلى الأسفل فقط (بيانات العرض، الإعدادات)
- استخدم `model()` للـ components الخاصة بواجهة المستخدم التي تحتاج إلى تحديث قيمتها الخاصة (الـ form controls، أزرار التبديل)

في الدرس التالي، ستتعرّف على [استخدام الـ signals مع الـ services](/tutorials/signals/7-using-signals-with-services)!
