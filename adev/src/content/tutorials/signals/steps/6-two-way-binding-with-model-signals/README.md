# الربط ثنائي الاتجاه باستخدام إشارات النموذج

بعد أن تعلّمت [تمرير البيانات إلى المكوّنات باستخدام إشارات المُدخلات](/tutorials/signals/5-component-communication-with-signals)، لنستكشف واجهة `model()` في Angular للربط ثنائي الاتجاه (two-way binding). إشارات النموذج (model signals) مثالية لمكوّنات واجهة المستخدم مثل مربعات الاختيار أو منزلقات اختيار القيمة (sliders) أو عناصر التحكم المخصصة في النماذج، حيث يحتاج المكوّن إلى استقبال قيمة وتحديثها معًا.

في هذا النشاط، ستنشئ مكوّن مربع اختيار مخصصًا يدير حالته بنفسه مع إبقاء المكوّن الأب متزامنًا.

<hr />

<docs-workflow>

<docs-step title="جهّز مربع الاختيار المخصص بإشارة نموذج {#set-up-the-custom-checkbox-with-model-signal}">
أنشئ في المكوّن `custom-checkbox` إشارة نموذج تستطيع استقبال قيمة المكوّن الأب وتحديثها.

```ts
// Add imports for model signals
import {Component, model, input, ChangeDetectionStrategy} from '@angular/core';

// Model signal for two-way binding
checked = model.required<boolean>();

// Optional input for label
label = input<string>('');
```

على عكس إشارات `input()` التي تكون للقراءة فقط، يمكن قراءة إشارات `model()` والكتابة فيها.
</docs-step>

<docs-step title="أنشئ قالب مربع الاختيار {#create-the-checkbox-template}">
ابنِ قالب مربع الاختيار بحيث يستجيب للنقرات ويحدّث نموذجه الخاص.

```html
<label class="custom-checkbox">
  <input type="checkbox" [checked]="checked()" (change)="toggle()" />
  <span class="checkmark"></span>
  {{ label() }}
</label>
```

يقرأ المكوّن من إشارة النموذج الخاصة به، ولديه دالة لتحديثها.
</docs-step>

<docs-step title="أضف دالة التبديل {#add-the-toggle-method}">
نفّذ دالة التبديل التي تحدّث إشارة النموذج عند النقر على مربع الاختيار.

```ts
toggle() {
  // This updates BOTH the component's state AND the parent's model!
  this.checked.set(!this.checked());
}
```

عندما يستدعي المكوّن الابن `this.checked.set()`، ينتقل التغيير تلقائيًا إلى المكوّن الأب. وهذا هو الفرق الجوهري عن إشارات `input()`.
</docs-step>

<docs-step title="أعدّ الربط ثنائي الاتجاه في المكوّن الأب {#set-up-two-way-binding-in-the-parent}">
أولًا، أزل التعليق عن خصائص إشارات النموذج ودوالّها في `app.ts`:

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

ثم حدّث القالب:

الجزء 1. **أزل التعليق عن مربعات الاختيار وأضف الربط ثنائي الاتجاه:**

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

الجزء 3. **أضف معالجات النقر إلى الأزرار:**

```html
<button (click)="toggleTermsFromParent()">Toggle Terms from Parent</button>
<button (click)="resetAll()">Reset All</button>
```

تنشئ صياغة `[(checked)]` ربطًا ثنائي الاتجاه: تتدفق البيانات إلى الأسفل نحو المكوّن، وتعود التغييرات إلى الأعلى نحو المكوّن الأب عبر إطلاق حدث يشير إلى الإشارة نفسها، وهو _لا_ يستدعي دالة قراءة الإشارة مباشرة.
</docs-step>

<docs-step title="اختبر الربط ثنائي الاتجاه {#test-the-two-way-binding}">
تفاعل مع تطبيقك لترى الربط ثنائي الاتجاه أثناء عمله:

1. **انقر مربعات الاختيار** - يحدّث المكوّن حالته الخاصة ويُعلم المكوّن الأب
2. **انقر "Toggle Terms from Parent"** - تنتقل تحديثات المكوّن الأب إلى الأسفل نحو المكوّن
3. **انقر "Reset All"** - يعيد المكوّن الأب ضبط النموذجين، وتتحدّث المكوّنات تلقائيًا

يستطيع كل من المكوّن الأب والابن تحديث الحالة المشتركة، ويبقى كلاهما متزامنًا تلقائيًا!
</docs-step>

</docs-workflow>

رائع! لقد تعلّمت كيف تتيح إشارات النموذج الربط ثنائي الاتجاه:

- **إشارات النموذج** - استخدم `model()` و`model.required()` للقيم التي يمكن قراءتها والكتابة فيها
- **الربط ثنائي الاتجاه** - استخدم صياغة `[(property)]` لربط إشارات المكوّن الأب بنماذج المكوّن الابن
- **مثالية لمكوّنات واجهة المستخدم** - مربعات الاختيار وعناصر تحكم النماذج والأدوات المصغرة التي تحتاج إلى إدارة حالتها الخاصة
- **مزامنة تلقائية** - يبقى المكوّنان الأب والابن متزامنين دون معالجة يدوية للأحداث

**متى تستخدم `model()` بدلًا من `input()`:**

- استخدم `input()` للبيانات التي تتدفق إلى الأسفل فقط (بيانات العرض، الإعدادات)
- استخدم `model()` لمكوّنات واجهة المستخدم التي تحتاج إلى تحديث قيمتها الخاصة (عناصر تحكم النماذج، أزرار التبديل)

في الدرس التالي، ستتعرّف على [استخدام الإشارات مع الخدمات](/tutorials/signals/7-using-signals-with-services)!
