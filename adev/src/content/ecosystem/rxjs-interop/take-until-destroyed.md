# إلغاء الـ subscription باستخدام `takeUntilDestroyed`

TIP: يفترض هذا الدليل أنك على دراية بـ[دورة حياة (lifecycle) الـ components والـ directives](guide/components/lifecycle).

يوفر الـ operator `takeUntilDestroyed` من `@angular/core/rxjs-interop` طريقة موجزة وموثوقة لإلغاء الـ subscription تلقائيًا من الـ Observable عند تدمير الـ component أو الـ directive. ويمنع ذلك تسرّبات الذاكرة الشائعة مع الـ subscriptions في RxJS. وهو يعمل بطريقة مشابهة للـ operator [`takeUntil`](https://rxjs.dev/api/operators/takeUntil) في RxJS لكن دون الحاجة إلى Subject منفصل.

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

يقبل الـ operator `takeUntilDestroyed` وسيطًا (argument) اختياريًا واحدًا هو [`DestroyRef`](/api/core/DestroyRef). ويستخدم الـ operator `DestroyRef` لمعرفة وقت تدمير الـ component أو الـ directive. يمكنك حذف هذا الوسيط عند استدعاء `takeUntilDestroyed` في [الـ injection context](/guide/di/dependency-injection-context)، وهو عادةً الـ constructor في الـ component أو الـ directive. قدّم دائمًا `DestroyRef` إذا كانت شيفرتك قد تستدعي `takeUntilDestroyed` خارج الـ injection context.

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
