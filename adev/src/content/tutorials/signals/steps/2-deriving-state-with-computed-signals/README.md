# اشتقاق الحالة باستخدام الـ computed signals

بعد أن تعلّمت [كيفية إنشاء الـ signals وتحديثها](/tutorials/signals/1-creating-your-first-signal)، لنتعرّف على الـ computed signals. الـ computed signals قيم مشتقة تتحدّث تلقائيًا عند تغيّر الـ dependencies الخاصة بها. وهي مثالية لإنشاء حسابات تفاعلية (reactive) مبنية على signals أخرى.

في هذا النشاط، ستتعلم كيف تستخدم الدالة `computed()` لإنشاء حالة (state) مشتقة تتحدّث تلقائيًا عند تغيّر الـ signals التي تقوم عليها.

لنحسّن نظام حالة المستخدم بإضافة قيم محسوبة تشتق معلومات من signal حالة المستخدم. تتضمن الشيفرة الأولية الآن ثلاثة خيارات للحالة: `'online'` و`'away'` و`'offline'`.

<hr />

<docs-workflow>

<docs-step title="استورد الدالة computed {#import-computed-function}">
أضف `computed` إلى عبارات الاستيراد الموجودة.

```ts
// Add computed to existing imports
import {Component, signal, computed, ChangeDetectionStrategy} from '@angular/core';
```

</docs-step>

<docs-step title="أنشئ computed signal للإشعارات {#create-a-computed-signal-for-notifications}">
أضف computed signal يحدد ما إذا كان ينبغي تفعيل الإشعارات بناءً على حالة المستخدم.

```ts
notificationsEnabled = computed(() => this.userStatus() === 'online');
```

سيعيد هذا الـ computed signal الحساب تلقائيًا كلما تغيّر الـ signal `userStatus`. لاحظ كيف نستدعي `this.userStatus()` داخل دالة الحساب لقراءة قيمة الـ signal.
</docs-step>

<docs-step title="أنشئ computed signal لرسالة وصفية {#create-a-computed-signal-for-a-descriptive-message}">
أضف computed signal يُنشئ رسالة وصفية بناءً على حالة المستخدم.

```ts
statusMessage = computed(() => {
  const status = this.userStatus();
  switch (status) {
    case 'online':
      return 'Available for meetings and messages';
    case 'away':
      return 'Temporarily away, will respond soon';
    case 'offline':
      return 'Not available, check back later';
    default:
      return 'Status unknown';
  }
});
```

يوضّح هذا كيف تستطيع الـ computed signals التعامل مع منطق أكثر تعقيدًا باستخدام عبارات (statement) switch وتحويلات السلاسل النصية (string).
</docs-step>

<docs-step title="أنشئ computed signal يحدد التوفّر خلال ساعات العمل {#create-a-computed-signal-that-calculates-working-hours-availability}">
أضف computed signal يحدد ما إذا كان المستخدم ضمن ساعات عمله.

```ts
isWithinWorkingHours = computed(() => {
  const now = new Date();
  const hour = now.getHours();
  const isWeekday = now.getDay() > 0 && now.getDay() < 6;
  return this.userStatus() !== 'offline' && isWeekday && hour >= 9 && hour < 17;
});
```

يبيّن هذا كيف تستطيع الـ computed signals إجراء العمليات الحسابية والجمع بين عدة مصادر للبيانات. وتتحدّث القيمة تلقائيًا عند تغيّر `userStatus`.
</docs-step>

<docs-step title="اعرض القيم المحسوبة في الـ template {#display-the-computed-values-in-the-template}">
يحتوي الـ template مسبقًا على نصوص مؤقتة تعرض "Loading...". استبدلها بالـ computed signals:

1. للإشعارات، استبدل `Loading...` بكتلة `@if`:

   ```angular-html
   @if (notificationsEnabled()) {
     Enabled
   } @else {
     Disabled
   }
   ```

1. للرسالة، استبدل `Loading...` بالآتي:

   ```angular-html
   {{ statusMessage() }}
   ```

1. لساعات العمل، استبدل `Loading...` بكتلة `@if`:

   ```angular-html
   @if (isWithinWorkingHours()) {
     Yes
   } @else {
     No
   }
   ```

لاحظ أن الـ computed signals تُستدعى مثل الـ signals العادية تمامًا، أي بالأقواس!
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الآن كيف تنشئ الـ computed signals.

إليك بعض النقاط الأساسية التي ينبغي تذكّرها:

- **الـ computed signals تفاعلية**: تتحدّث تلقائيًا عند تغيّر الـ dependencies الخاصة بها
- **للقراءة فقط**: لا يمكنك تعيين القيم المحسوبة مباشرة، فهي مشتقة من signals أخرى
- **يمكن أن تحتوي على منطق معقّد**: استخدمها للحسابات والتحويلات والحالة المشتقة
- **توفّر طريقة لإجراء حسابات عالية الأداء مبنية على حالة ديناميكية**: لا يعيد Angular حسابها إلا عندما تتغيّر الـ dependencies الخاصة بها فعلًا

في الدرس التالي، ستتعرّف على [طريقة أخرى لاشتقاق الحالة باستخدام linkedSignals](/tutorials/signals/3-deriving-state-with-linked-signals)!
