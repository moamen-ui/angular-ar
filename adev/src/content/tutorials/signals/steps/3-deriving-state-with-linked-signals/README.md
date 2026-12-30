# اشتقاق الحالة باستخدام الـ linked signals

تعلّمت [كيفية اشتقاق الحالة (state) باستخدام الـ computed signals](/tutorials/signals/2-deriving-state-with-computed-signals)، وأنشأت computed signal باسم `notificationsEnabled` يتبع حالة المستخدم تلقائيًا. لكن ماذا لو أراد المستخدمون تعطيل الإشعارات يدويًا حتى وهم متصلون؟ هنا يأتي دور الـ linked signals.

الـ linked signals هي signals قابلة للكتابة تحافظ على اتصال تفاعلي (reactive) بالـ signals المصدر الخاصة بها. وهي مثالية لإنشاء حالة تتبع عادةً عملية حسابية، لكن يمكن تجاوزها عند الحاجة.

في هذا النشاط، ستتعلم كيف يختلف `linkedSignal()` عن `computed()` من خلال تحويل الـ computed signal `notificationsEnabled` في نظام حالة المستخدم السابق إلى linked signal قابل للكتابة.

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
استبدل الـ computed signal `notificationsEnabled` بـ linked signal يستخدم التعبير (expression) نفسه تمامًا:

```ts
// Previously (from lesson 2):
// notificationsEnabled = computed(() => this.userStatus() === 'online');

// Now with linkedSignal - same expression, but writable:
notificationsEnabled = linkedSignal(() => this.userStatus() === 'online');
```

التعبير مطابق، لكن linkedSignal ينشئ signal قابلًا للكتابة. سيظل يتحدّث تلقائيًا عند تغيّر `userStatus`، ويمكنك أيضًا تعيين قيمته يدويًا.
</docs-step>

<docs-step title="أضف دالة لتبديل الإشعارات يدويًا {#add-a-method-to-manually-toggle-notifications}">
أضف دالة توضّح إمكانية الكتابة في الـ linked signals مباشرة:

```ts
toggleNotifications() {
  // This works with linkedSignal but would error with computed!
  this.notificationsEnabled.set(!this.notificationsEnabled());
}
```

هذا هو الفرق الجوهري: الـ computed signals للقراءة فقط، أما الـ linked signals فيمكن تحديثها يدويًا مع احتفاظها باتصالها التفاعلي.
</docs-step>

<docs-step title="حدّث الـ template لإضافة تحكم يدوي بالإشعارات {#update-the-template-to-add-manual-notification-control}">
حدّث الـ template لإضافة زر تبديل للإشعارات:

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

1. غيّر حالة المستخدم، ولاحظ كيف يتحدّث `notificationsEnabled` تلقائيًا
2. بدّل الإشعارات يدويًا، فيتجاوز ذلك القيمة المحسوبة
3. غيّر الحالة مرة أخرى، فيعيد الـ linked signal مزامنة نفسه مع عمليته الحسابية

يبيّن هذا أن الـ linked signals تحافظ على اتصالها التفاعلي حتى بعد تعيين قيمتها يدويًا!
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الفروق الأساسية بين الـ computed signals والـ linked signals:

- **الـ computed signals**: للقراءة فقط، ومشتقة دائمًا من signals أخرى
- **الـ linked signals**: قابلة للكتابة، ويمكن أن تكون مشتقة وأن تُحدَّث يدويًا أيضًا
- **استخدم computed عندما**: يجب أن تكون القيمة محسوبة دائمًا
- **استخدم linkedSignal عندما**: تحتاج إلى حساب افتراضي يمكن تجاوزه

في الدرس التالي، ستتعلم [كيفية إدارة البيانات غير المتزامنة باستخدام الـ signals](/tutorials/signals/4-managing-async-data-with-signals)!
