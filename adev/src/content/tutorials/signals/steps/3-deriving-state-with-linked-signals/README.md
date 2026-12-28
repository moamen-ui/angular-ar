# اشتقاق الحالة باستخدام الإشارات المرتبطة

تعلّمت [كيفية اشتقاق الحالة باستخدام الإشارات المحسوبة (computed signals)](/tutorials/signals/2-deriving-state-with-computed-signals)، وأنشأت إشارة محسوبة باسم `notificationsEnabled` تتبع حالة المستخدم تلقائيًا. لكن ماذا لو أراد المستخدمون تعطيل الإشعارات يدويًا حتى وهم متصلون؟ هنا يأتي دور الإشارات المرتبطة (linked signals).

الإشارات المرتبطة إشارات قابلة للكتابة تحافظ على اتصال تفاعلي بإشاراتها المصدر. وهي مثالية لإنشاء حالة تتبع عادةً عملية حسابية، لكن يمكن تجاوزها عند الحاجة.

في هذا النشاط، ستتعلم كيف يختلف `linkedSignal()` عن `computed()` من خلال تحويل الإشارة المحسوبة `notificationsEnabled` في نظام حالة المستخدم السابق إلى إشارة مرتبطة قابلة للكتابة.

<hr />

<docs-workflow>

<docs-step title="استورد الدالة linkedSignal {#import-linkedsignal-function}">
أضف `linkedSignal` إلى عبارات الاستيراد الموجودة.

```ts
// Add linkedSignal to existing imports
import {Component, signal, computed, linkedSignal, ChangeDetectionStrategy} from '@angular/core';
```

</docs-step>

<docs-step title="حوّل computed إلى linkedSignal بالتعبير نفسه {#convert-computed-to-linkedsignal-with-the-same-expression}">
استبدل الإشارة المحسوبة `notificationsEnabled` بإشارة linkedSignal تستخدم التعبير نفسه تمامًا:

```ts
// Previously (from lesson 2):
// notificationsEnabled = computed(() => this.userStatus() === 'online');

// Now with linkedSignal - same expression, but writable:
notificationsEnabled = linkedSignal(() => this.userStatus() === 'online');
```

التعبير مطابق، لكن linkedSignal تنشئ إشارة قابلة للكتابة. ستظل تتحدّث تلقائيًا عند تغيّر `userStatus`، ويمكنك أيضًا تعيين قيمتها يدويًا.
</docs-step>

<docs-step title="أضف دالة لتبديل الإشعارات يدويًا {#add-a-method-to-manually-toggle-notifications}">
أضف دالة توضّح إمكانية الكتابة في الإشارات المرتبطة مباشرة:

```ts
toggleNotifications() {
  // This works with linkedSignal but would error with computed!
  this.notificationsEnabled.set(!this.notificationsEnabled());
}
```

هذا هو الفرق الجوهري: الإشارات المحسوبة للقراءة فقط، أما الإشارات المرتبطة فيمكن تحديثها يدويًا مع احتفاظها باتصالها التفاعلي.
</docs-step>

<docs-step title="حدّث القالب لإضافة تحكم يدوي بالإشعارات {#update-the-template-to-add-manual-notification-control}">
حدّث القالب لإضافة زر تبديل للإشعارات:

```angular-html
<div class="status-info">
  <div class="notifications">
    <strong>Notifications:</strong>
    @if (notificationsEnabled()) {
      Enabled
    } @else {
      Disabled
    }
    <button (click)="toggleNotifications()" class="override-btn">
      @if (notificationsEnabled()) {
        Disable
      } @else {
        Enable
      }
    </button>
  </div>
  <!-- existing message and working-hours divs remain -->
</div>
```

</docs-step>

<docs-step title="راقب السلوك التفاعلي {#observe-the-reactive-behavior}">
اختبر السلوك الآن:

1. غيّر حالة المستخدم، ولاحظ كيف تتحدّث `notificationsEnabled` تلقائيًا
2. بدّل الإشعارات يدويًا، فيتجاوز ذلك القيمة المحسوبة
3. غيّر الحالة مرة أخرى، فتعيد الإشارة المرتبطة مزامنة نفسها مع عمليتها الحسابية

يبيّن هذا أن الإشارات المرتبطة تحافظ على اتصالها التفاعلي حتى بعد تعيين قيمتها يدويًا!
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الفروق الأساسية بين الإشارات المحسوبة والمرتبطة:

- **الإشارات المحسوبة**: للقراءة فقط، ومشتقة دائمًا من إشارات أخرى
- **الإشارات المرتبطة**: قابلة للكتابة، ويمكن أن تكون مشتقة وأن تُحدَّث يدويًا أيضًا
- **استخدم computed عندما**: يجب أن تكون القيمة محسوبة دائمًا
- **استخدم linkedSignal عندما**: تحتاج إلى حساب افتراضي يمكن تجاوزه

في الدرس التالي، ستتعلم [كيفية إدارة البيانات غير المتزامنة باستخدام الإشارات](/tutorials/signals/4-managing-async-data-with-signals)!
