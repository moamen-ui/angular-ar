# الـ injection context

يعتمد نظام الـ dependency injection (DI) على سياق في وقت التشغيل (runtime) يكون فيه الـ injector الحالي متاحًا.

وهذا يعني أن الـ injectors لا تعمل إلا عندما تنفذ الشيفرة داخل هذا السياق.

يتوفر لك injection context في الحالات التالية:

- أثناء بناء صنف (class) عبر الـ `constructor`، يتولى نظام الـ dependency injection إنشاء نسخته، مثل `@Injectable` أو `@Component`.
- في مُهيِّئات حقول هذه الأصناف.
- في دالة (function) الـ factory المحددة لـ `useFactory` في `Provider` أو `@Injectable`.
- في دالة `factory` المحددة لـ `InjectionToken`.
- داخل stack frame يعمل في injection context.

معرفتك بأنك داخل injection context تتيح لك استخدام الدالة [`inject`](api/core/inject) لجلب الـ dependencies.

NOTE: للاطلاع على أمثلة أساسية لاستخدام `inject()` في الـ constructors الخاصة بالأصناف ومُهيِّئات الحقول، راجع [دليل النظرة العامة](/guide/di#where-can-inject-be-used).

## الـ stack frame داخل السياق {#stack-frame-in-context}

صُممت بعض الـ APIs لتعمل داخل injection context. هذه هي الحال مثلًا مع الـ guards الخاصة بالـ router. يتيح لك هذا استخدام [`inject`](api/core/inject) داخل دالة (function) الـ guard للوصول إلى الـ services.

إليك مثالًا على `CanActivateFn`

```ts {highlight: [3]}
const canActivateTeam: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  return inject(PermissionsService).canActivate(inject(UserToken), route.params.id);
};
```

## التشغيل داخل injection context {#run-within-an-injection-context}

إذا احتجت إلى تشغيل دالة (function) داخل injection context دون أن تكون فيه مسبقًا، فيمكنك استخدام `runInInjectionContext`.
يتطلب هذا الوصول إلى injector، مثل `EnvironmentInjector`:

```ts {highlight: [7], header:"hero.service.ts"}
@Service()
export class HeroService {
  private environmentInjector = inject(EnvironmentInjector);

  someMethod() {
    runInInjectionContext(this.environmentInjector, () => {
      inject(SomeService); // Do what you need with the injected service
    });
  }
}
```

لاحظ أن [`inject`](/api/core/inject) لا تُرجع نسخة إلا إذا استطاع الـ injector تحليل الـ token المطلوب.

## التحقق من السياق {#asserts-the-context}

يوفر Angular الدالة المساعدة `assertInInjectionContext` للتحقق من أن السياق الحالي هو injection context، ورمي خطأ واضح إن لم يكن كذلك. مرّر مرجعًا إلى الدالة المستدعِية (function) حتى تشير رسالة الخطأ إلى نقطة الدخول الصحيحة في الـ API. ينتج عن ذلك رسالة أوضح وأكثر إرشادًا إلى الإصلاح من رسالة خطأ الحقن العامة الافتراضية.

```ts
import {ElementRef, assertInInjectionContext, inject} from '@angular/core';

export function injectNativeElement<T extends Element>(): T {
  assertInInjectionContext(injectNativeElement);
  return inject(ElementRef).nativeElement;
}
```

يمكنك بعد ذلك استدعاء هذه الدالة المساعدة **من injection context** (الـ constructor، أو مُهيِّئ حقل، أو الـ factory الخاص بالـ provider، أو شيفرة تُنفَّذ عبر `runInInjectionContext`):

```ts
import {Component, inject} from '@angular/core';
import {injectNativeElement} from './dom-helpers';

@Component({/* … */})
export class PreviewCard {
  readonly hostEl = injectNativeElement<HTMLElement>(); // Field initializer runs in an injection context.

  onAction() {
    const anotherRef = injectNativeElement<HTMLElement>(); // Fails: runs outside an injection context.
  }
}
```

## استخدام الـ dependency injection خارج السياق {#using-di-outside-of-a-context}

إذا استدعيت [`inject`](api/core/inject) أو `assertInInjectionContext` خارج injection context، يرمي Angular [الخطأ NG0203](/errors/NG0203).
