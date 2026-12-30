# الـ dependency injection عمليًا

يستكشف هذا الدليل ميزات إضافية لـ dependency injection (DI) في Angular.

NOTE: للاطلاع على شرح شامل لـ InjectionToken والـ providers المخصصة، راجع [دليل تعريف الـ providers للـ dependencies](guide/di/defining-dependency-providers#injection-tokens).

## حقن عنصر DOM الخاص بالـ component {#inject-the-components-dom-element}

مع أن المطورين يتجنبون ذلك عمومًا، فإن بعض التأثيرات البصرية وأدوات الطرف الثالث تتطلب الوصول إلى الـ DOM مباشرةً.
في مثل هذه الحالات، قد تحتاج إلى الوصول إلى عنصر (element) DOM الخاص بالـ component.

يتيح Angular الوصول إلى عنصر DOM الذي يقوم عليه `@Component` أو `@Directive` من خلال الحقن باستخدام الـ token `ElementRef`:

```ts {highlight:[7]}
import {Directive, ElementRef, inject} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {
  private element = inject(ElementRef);

  update() {
    this.element.nativeElement.style.color = 'red';
  }
}
```

## حقن اسم وسم الـ host element {#inject-the-host-elements-tag-name}

للحصول على اسم وسم الـ host element، احقنه باستخدام الـ token `HOST_TAG_NAME`.

```ts
import {Directive, HOST_TAG_NAME, inject} from '@angular/core';

@Directive({
  selector: '[roleButton]',
})
export class RoleButtonDirective {
  private tagName = inject(HOST_TAG_NAME);

  onAction() {
    switch (this.tagName) {
      case 'button':
        // Handle button action
        break;
      case 'a':
        // Handle anchor action
        break;
      default:
        // Handle other elements
        break;
    }
  }
}
```

NOTE: إذا كان من المحتمل ألا يكون للـ host element اسم وسم (مثل `ng-container` أو `ng-template`)، فاجعل الحقن اختياريًا.

## حل الـ dependencies الدائرية بمرجع أمامي {#resolve-circular-dependencies-with-a-forward-reference}

في TypeScript، ترتيب تصريحات الأصناف (class) مهم.
لا يمكنك الإشارة إلى صنف مباشرةً قبل تعريفه.

لا يمثل هذا مشكلة عادةً، خاصةً إذا التزمت بالقاعدة المستحسنة _صنف واحد لكل ملف_.
لكن في بعض الحالات، لا يمكن تجنب المراجع الدائرية.
على سبيل المثال، إذا كان الصنف 'A' يشير إلى الصنف 'B' والصنف 'B' يشير إلى الصنف 'A'، فلا بد من تعريف أحدهما أولًا.

تنشئ الدالة `forwardRef()` في Angular مرجعًا _غير مباشر_ يستطيع Angular تحليله لاحقًا.

تواجه مشكلة مشابهة عندما يشير صنف _إلى نفسه_.
على سبيل المثال، في مصفوفة `providers` الخاصة به.
مصفوفة (array) `providers` خاصية (property) لدالة (function) الـ decorator `@Component()`، التي يجب أن تظهر قبل تعريف الصنف.
يمكن حل هذه المراجع الدائرية باستخدام `forwardRef`.

```typescript {header: 'app.component.ts', highlight: [4]}
providers: [
  {
    provide: PARENT_MENU_ITEM,
    useExisting: forwardRef(() => MenuItem),
  },
],
```
