# اشتقاق الحالة باستخدام الإشارات المحسوبة

بعد أن تعلّمت [كيفية إنشاء الإشارات (signals) وتحديثها](/tutorials/signals/1-creating-your-first-signal)، لنتعرّف على الإشارات المحسوبة (computed signals). الإشارات المحسوبة قيم مشتقة تتحدّث تلقائيًا عند تغيّر تبعياتها (dependencies). وهي مثالية لإنشاء حسابات تفاعلية مبنية على إشارات أخرى.

في هذا النشاط، ستتعلم كيف تستخدم الدالة `computed()` لإنشاء حالة مشتقة تتحدّث تلقائيًا عند تغيّر الإشارات التي تقوم عليها.

لنحسّن نظام حالة المستخدم بإضافة قيم محسوبة تشتق معلومات من إشارة حالة المستخدم. تتضمن الشيفرة الأولية الآن ثلاثة خيارات للحالة: `'online'` و`'away'` و`'offline'`.

<hr />

<docs-workflow>

<docs-step title="استورد الدالة computed {#import-computed-function}">
أضف `computed` إلى عبارات الاستيراد الموجودة.

```ts
// Add computed to existing imports
import {Component, signal, computed, ChangeDetectionStrategy} from '@angular/core';
```

</docs-step>

<docs-step title="أنشئ إشارة محسوبة للإشعارات {#create-a-computed-signal-for-notifications}">
أضف إشارة محسوبة تحدد ما إذا كان ينبغي تفعيل الإشعارات بناءً على حالة المستخدم.

```ts
notificationsEnabled = computed(() => this.userStatus() === 'online');
```

ستعيد هذه الإشارة المحسوبة الحساب تلقائيًا كلما تغيّرت الإشارة `userStatus`. لاحظ كيف نستدعي `this.userStatus()` داخل دالة الحساب لقراءة قيمة الإشارة.
</docs-step>

<docs-step title="أنشئ إشارة محسوبة لرسالة وصفية {#create-a-computed-signal-for-a-descriptive-message}">
أضف إشارة محسوبة تُنشئ رسالة وصفية بناءً على حالة المستخدم.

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

يوضّح هذا كيف تستطيع الإشارات المحسوبة التعامل مع منطق أكثر تعقيدًا باستخدام عبارات switch وتحويلات النصوص.
</docs-step>

<docs-step title="أنشئ إشارة محسوبة تحدد التوفّر خلال ساعات العمل {#create-a-computed-signal-that-calculates-working-hours-availability}">
أضف إشارة محسوبة تحدد ما إذا كان المستخدم ضمن ساعات عمله.

```ts
isWithinWorkingHours = computed(() => {
  const now = new Date();
  const hour = now.getHours();
  const isWeekday = now.getDay() > 0 && now.getDay() < 6;
  return this.userStatus() !== 'offline' && isWeekday && hour >= 9 && hour < 17;
});
```

يبيّن هذا كيف تستطيع الإشارات المحسوبة إجراء العمليات الحسابية والجمع بين عدة مصادر للبيانات. وتتحدّث القيمة تلقائيًا عند تغيّر `userStatus`.
</docs-step>

<docs-step title="اعرض القيم المحسوبة في القالب {#display-the-computed-values-in-the-template}">
يحتوي القالب مسبقًا على نصوص مؤقتة تعرض "Loading...". استبدلها بإشاراتك المحسوبة:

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

لاحظ أن الإشارات المحسوبة تُستدعى مثل الإشارات العادية تمامًا، أي بالأقواس!
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الآن كيف تنشئ الإشارات المحسوبة.

إليك بعض النقاط الأساسية التي ينبغي تذكّرها:

- **الإشارات المحسوبة تفاعلية**: تتحدّث تلقائيًا عند تغيّر تبعياتها
- **للقراءة فقط**: لا يمكنك تعيين القيم المحسوبة مباشرة، فهي مشتقة من إشارات أخرى
- **يمكن أن تحتوي على منطق معقّد**: استخدمها للحسابات والتحويلات والحالة المشتقة
- **توفّر طريقة لإجراء حسابات عالية الأداء مبنية على حالة ديناميكية**: لا يعيد Angular حسابها إلا عندما تتغيّر تبعياتها فعلًا

في الدرس التالي، ستتعرّف على [طريقة أخرى لاشتقاق الحالة باستخدام linkedSignals](/tutorials/signals/3-deriving-state-with-linked-signals)!
