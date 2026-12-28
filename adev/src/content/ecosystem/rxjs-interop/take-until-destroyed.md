# إلغاء الاشتراك باستخدام `takeUntilDestroyed`

TIP: يفترض هذا الدليل أنك على دراية بـ[دورة حياة المكوّنات والموجّهات](guide/components/lifecycle).

يوفر المعامل (operator) `takeUntilDestroyed` من `@angular/core/rxjs-interop` طريقة موجزة وموثوقة لإلغاء الاشتراك تلقائيًا من كائن قابل للمراقبة (Observable) عند تدمير مكوّن (component) أو موجّه (directive). ويمنع ذلك تسرّبات الذاكرة الشائعة مع اشتراكات RxJS. وهو يعمل بطريقة مشابهة لمعامل RxJS [`takeUntil`](https://rxjs.dev/api/operators/takeUntil) لكن دون الحاجة إلى Subject منفصل.

```typescript
import {Component, inject} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {Observable} from 'rxjs';
import {NotificationDispatcher, CustomPopupShower} from './some-shared-project-code';

@Component(/* ... */)
export class UserProfile {
  private dispatcher = inject(NotificationDispatcher);
  private popup = inject(CustomPopupShower);

  constructor() {
    // This subscription the 'notifications' Observable is automatically
    // unsubscribed when the 'UserProfile' component is destroyed.
    const messages: Observable<string> = this.dispatcher.notifications;
    messages.pipe(takeUntilDestroyed()).subscribe((message) => {
      this.popup.show(message);
    });
  }
}
```

يقبل المعامل `takeUntilDestroyed` وسيطًا اختياريًا واحدًا هو [`DestroyRef`](/api/core/DestroyRef). ويستخدم المعامل `DestroyRef` لمعرفة وقت تدمير المكوّن أو الموجّه. يمكنك حذف هذا الوسيط عند استدعاء `takeUntilDestroyed` في [سياق حقن (injection context)](/guide/di/dependency-injection-context)، وهو عادةً الدالة البانية (constructor) لمكوّن أو موجّه. قدّم دائمًا `DestroyRef` إذا كانت شيفرتك قد تستدعي `takeUntilDestroyed` خارج سياق حقن.

```typescript
@Component(/* ... */)
export class UserProfile {
  private dispatcher = inject(NotificationDispatcher);
  private popup = inject(CustomPopupShower);
  private destroyRef = inject(DestroyRef);

  startListeningToNotifications() {
    // Always pass a `DestroyRef` if you call `takeUntilDestroyed` outside
    // of an injection context.
    const messages: Observable<string> = this.dispatcher.notifications;
    messages.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((message) => {
      this.popup.show(message);
    });
  }
}
```
