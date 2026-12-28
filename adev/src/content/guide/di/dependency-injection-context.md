# سياق الحقن

يعتمد نظام حقن التبعيات (DI) على سياق في وقت التشغيل يكون فيه الحاقن (injector) الحالي متاحًا.

وهذا يعني أن الحاقنات لا تعمل إلا عندما تنفذ الشيفرة داخل هذا السياق.

يتوفر لك سياق حقن في الحالات التالية:

- أثناء بناء صنف (عبر الدالة البانية `constructor`) يتولى نظام حقن التبعيات إنشاء نسخته (instance)، مثل `@Injectable` أو `@Component`.
- في مُهيِّئات حقول هذه الأصناف.
- في دالة المصنع المحددة لـ `useFactory` في `Provider` أو `@Injectable`.
- في دالة `factory` المحددة لـ `InjectionToken`.
- داخل إطار مكدّس يعمل في سياق حقن.

معرفتك بأنك داخل سياق حقن تتيح لك استخدام الدالة [`inject`](api/core/inject) لجلب التبعيات (dependencies).

NOTE: للاطلاع على أمثلة أساسية لاستخدام `inject()` في الدوال البانية للأصناف ومُهيِّئات الحقول، راجع [دليل النظرة العامة](/guide/di#where-can-inject-be-used).

## إطار المكدّس داخل السياق {#stack-frame-in-context}

صُممت بعض واجهات API لتعمل داخل سياق حقن. هذه هي الحال مثلًا مع حرّاس (guard) الموجِّه (Router). يتيح لك هذا استخدام [`inject`](api/core/inject) داخل دالة الحارس للوصول إلى الخدمات.

إليك مثالًا على `CanActivateFn`

```ts {highlight: [3]}
const canActivateTeam: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  return inject(PermissionsService).canActivate(inject(UserToken), route.params.id);
};
```

## التشغيل داخل سياق حقن {#run-within-an-injection-context}

إذا احتجت إلى تشغيل دالة داخل سياق حقن دون أن تكون فيه مسبقًا، فيمكنك استخدام `runInInjectionContext`.
يتطلب هذا الوصول إلى حاقن، مثل `EnvironmentInjector`:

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

لاحظ أن [`inject`](/api/core/inject) لا تُرجع نسخة إلا إذا استطاع الحاقن تحليل الرمز المطلوب.

## التحقق من السياق {#asserts-the-context}

يوفر Angular الدالة المساعدة `assertInInjectionContext` للتحقق من أن السياق الحالي سياق حقن، ورمي خطأ واضح إن لم يكن كذلك. مرّر مرجعًا إلى الدالة المستدعِية حتى تشير رسالة الخطأ إلى نقطة الدخول الصحيحة في API. ينتج عن ذلك رسالة أوضح وأكثر إرشادًا إلى الإصلاح من رسالة خطأ الحقن العامة الافتراضية.

```ts
import {ElementRef, assertInInjectionContext, inject} from '@angular/core';

export function injectNativeElement<T extends Element>(): T {
  assertInInjectionContext(injectNativeElement);
  return inject(ElementRef).nativeElement;
}
```

يمكنك بعد ذلك استدعاء هذه الدالة المساعدة **من سياق حقن** (الدالة البانية، أو مُهيِّئ حقل، أو دالة مصنع مزوّد، أو شيفرة تُنفَّذ عبر `runInInjectionContext`):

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

## استخدام حقن التبعيات خارج السياق {#using-di-outside-of-a-context}

إذا استدعيت [`inject`](api/core/inject) أو `assertInInjectionContext` خارج سياق حقن، يرمي Angular [الخطأ NG0203](/errors/NG0203).
