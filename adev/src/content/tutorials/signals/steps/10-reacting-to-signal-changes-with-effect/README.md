# الاستجابة لتغيّرات الـ signals باستخدام effect

بعد أن تعلّمت [الاستعلام عن العناصر (element) الابنة (child) باستخدام الـ signal queries](/tutorials/signals/9-query-child-elements-with-signal-queries)، لنستكشف كيفية الاستجابة لتغيّرات الـ signals باستخدام الـ effects. الـ effects دوال (function) تعمل تلقائيًا عند تغيّر الـ dependencies الخاصة بها، مما يجعلها مثالية للـ side effects مثل التسجيل أو التعامل مع الـ DOM أو استدعاءات الـ API.

**مهم: ينبغي أن تكون الـ effects آخر API تلجأ إليه.** فضّل دائمًا `computed()` للقيم المشتقة، و`linkedSignal()` للقيم التي يمكن اشتقاقها وتعيينها يدويًا معًا. وإذا وجدت نفسك تنسخ البيانات من signal إلى آخر باستخدام effect، فهذه علامة على أنه ينبغي لك رفع مصدر الحقيقة إلى مستوى أعلى واستخدام `computed()` أو `linkedSignal()` بدلًا من ذلك. الـ effects أنسب ما تكون لمزامنة حالة (state) الـ signals مع الـ APIs الأمرية (imperative) غير القائمة على الـ signals.

في هذا النشاط، ستتعلم كيف تستخدم الدالة `effect()` بالشكل المناسب للـ side effects المشروعة التي تستجيب لتغيّرات الـ signals.

<hr />

لديك تطبيق لإدارة المظاهر (themes) مع signals جاهزة مسبقًا. ستضيف الآن effects للاستجابة تلقائيًا لتغيّرات الـ signals.

<docs-workflow>

<docs-step title="استورد الدالة effect {#import-effect-function}">
أضف `effect` إلى عبارات الاستيراد الموجودة.

```ts
// Add effect to existing imports
import {Component, signal, computed, effect, ChangeDetectionStrategy} from '@angular/core';
```

تنشئ الدالة `effect` side effect تفاعليًا (reactive) يعمل تلقائيًا عند تغيّر أي من الـ signals التي يقرؤها.
</docs-step>

<docs-step title="أنشئ effect للتخزين المحلي {#create-an-effect-for-local-storage}">
أضف effect يحفظ المظهر تلقائيًا في التخزين المحلي عند تغيّره.

```ts
constructor() {
  // Save theme to localStorage whenever it changes
  effect(() => {
    localStorage.setItem('theme', this.theme());
    console.log('Theme saved to localStorage:', this.theme());
  });
}
```

يعمل هذا الـ effect كلما تغيّر الـ signal الخاص بالمظهر، فيحفظ تفضيل المستخدم تلقائيًا.
</docs-step>

<docs-step title="أنشئ effect لتسجيل نشاط المستخدم {#create-an-effect-for-logging-user-activity}">
أضف effect يكتب في السجل عند تسجيل دخول المستخدم أو خروجه.

```ts
constructor() {
  // ... previous effect

  // Log user activity changes
  effect(() => {
    const status = this.isLoggedIn() ? 'logged in' : 'logged out';
    const user = this.username();
    console.log(`User ${user} is ${status}`);
  });
}
```

يبيّن هذا الـ effect كيف تستطيع الـ effects قراءة عدة signals والاستجابة للتغيّرات في أي منها.
</docs-step>

<docs-step title="أنشئ effect مع تنظيف {#create-an-effect-with-cleanup}">
أضف effect يُعدّ مؤقتًا وينظّفه عند تدمير الـ component.

```ts
constructor() {
  // ... previous effects

  // Timer effect with cleanup
  effect((onCleanup) => {
    const interval = setInterval(() => {
      console.log('Timer tick - Current theme:', this.theme());
    }, 5000);

    // Clean up the interval when the effect is destroyed
    onCleanup(() => {
      clearInterval(interval);
      console.log('Timer cleaned up');
    });
  });
}
```

لا يقرأ هذا الـ effect أي signals أثناء تشغيله، لأن `this.theme()` لا تُستدعى إلا لاحقًا داخل الـ callback الخاص بـ `setInterval`. فهو يعمل مرة واحدة ولا يعاد تشغيله أبدًا، ولذلك لا يحدث التنظيف إلا عند تدمير الـ component، على سبيل المثال عند إعادة تحميل المعاينة.
</docs-step>

<docs-step title="اختبر الـ effects {#test-the-effects}">
افتح وحدة التحكم (console) في المتصفح وتفاعل مع التطبيق:

- **Toggle Theme** - شاهد عمليات الحفظ في localStorage
- **Login/Logout** - شاهد تسجيل نشاط المستخدم
- **Watch Timer** - شاهد تسجيل المظهر دوريًا كل 5 ثوانٍ

تعمل الـ effects مرة واحدة عند إنشاء الـ component، ولذلك يظهر بعض هذه السجلات قبل أن تنقر أي شيء. وبعد ذلك تعمل من جديد كلما تغيّرت الـ signals التي تقرؤها.
</docs-step>

</docs-workflow>

ممتاز! لقد تعلّمت الآن كيف تستخدم الـ effects مع الـ signals. مفاهيم أساسية ينبغي تذكّرها:

- **الـ effects تفاعلية**: تعمل تلقائيًا عند تغيّر أي signal تقرؤه
- **للـ side effects فقط**: مثالية للتسجيل والتعامل مع الـ DOM واستدعاءات الـ API والمزامنة مع الـ APIs الأمرية
- **التنظيف**: استخدم الـ callback `onCleanup` لتنظيف الموارد مثل المؤقتات أو الـ subscriptions
- **التتبّع التلقائي**: تتتبّع الـ effects تلقائيًا الـ signals التي تقرؤها ويُعاد تشغيلها عند تغيّر تلك الـ signals

**تذكّر: استخدم الـ effects باعتدال!** أمثلة هذا الدرس (المزامنة مع localStorage والتسجيل والمؤقتات) استخدامات مناسبة. تجنّب الـ effects في الحالات الآتية:

- اشتقاق قيم من signals أخرى - استخدم `computed()` بدلًا من ذلك
- إنشاء حالة مشتقة قابلة للكتابة - استخدم `linkedSignal()` بدلًا من ذلك
- نسخ البيانات بين الـ signals - أعد الهيكلة لاستخدام مصدر حقيقة مشترك

الـ effects قوية، لكن ينبغي أن تكون ملاذك الأخير عندما لا تستطيع `computed()` و`linkedSignal()` حل حالة استخدامك.
