# الـ migration إلى الـ signal queries

قدّم Angular عددًا من الـ APIs المحسّنة للـ queries، وتُعدّ
جاهزة للإنتاج بدءًا من الإصدار v19.
اقرأ المزيد عن الـ signal queries وفوائدها في [الدليل المخصص](guide/components/queries).

لدعم الفرق الحالية التي تريد استخدام الـ signal queries، يوفّر فريق Angular
migration آليًا يحوّل حقول الـ query الحالية المعتمدة على الـ decorators إلى الـ API الجديد.

شغّل الـ schematic بالأمر التالي:

```bash
ng generate @angular/core:signal-queries-migration
```

ويتوفر الـ migration أيضًا بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.
ثبّت أحدث إصدار من إضافة VSCode وانقر على حقل `@ViewChild` مثلًا.
انظر المزيد من التفاصيل في القسم [أدناه](#vscode-extension).

## ما الذي يغيّره الـ migration؟ {#what-does-the-migration-change}

1. تُحدَّث أعضاء الصنف (class) المعلَّمة بـ `@ViewChild()` و`@ViewChildren` و`@ContentChild` و`@ContentChildren`
   إلى ما يقابلها من الـ queries القائمة على الـ signals.
2. تُحدَّث المراجع في تطبيقك إلى الـ queries المنقولة لتستدعي الـ signal.
   - ويشمل ذلك المراجع في الـ templates، أو الـ host bindings، أو شيفرة TypeScript.

**قبل**

```angular-ts
import {Component, ContentChild, ElementRef} from '@angular/core';

@Component({
  template: `Has ref: {{ ref ? 'Yes' : 'No' }}`,
})
export class MyComponent {
  @ContentChild('someRef') ref: ElementRef | undefined = undefined;

  someMethod(): void {
    if (this.ref) {
      this.ref.nativeElement;
    }
  }
}
```

**بعد**

```angular-ts
import {Component, contentChild, ElementRef} from '@angular/core';

@Component({
  template: `Has ref: {{ ref() ? 'Yes' : 'No' }}`,
})
export class MyComponent {
  readonly ref = contentChild<ElementRef>('someRef');

  someMethod(): void {
    const ref = this.ref();
    if (ref) {
      ref.nativeElement;
    }
  }
}
```

## خيارات الإعداد {#configuration-options}

يدعم الـ migration بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

افتراضيًا، يحدّث الـ migration الـ workspace في Angular CLI بأكمله.
ويمكنك باستخدام هذا الخيار حصر الـ migration في مجلد فرعي محدد.

### `--best-effort-mode`

افتراضيًا، يتخطى الـ migration الـ queries التي لا يمكن نقلها بأمان.
إذ يحاول إعادة هيكلة الشيفرة بأكبر قدر ممكن من الأمان.

وعند تفعيل الخيار `--best-effort-mode`، يحاول الـ migration بجرأة
نقل أكبر قدر ممكن، حتى لو أدى ذلك إلى تعطّل عملية البناء لديك.

### `--insert-todos`

عند تفعيل هذا الخيار، يضيف الـ migration تعليقات TODO إلى الـ queries التي تعذّر نقلها.
وتتضمن هذه التعليقات سبب تخطي الـ queries. على سبيل المثال:

```ts
// TODO: Skipped for migration because:
//  Your application code writes to the query. This prevents migration.
@ViewChild('ref') ref?: ElementRef;
```

### `--analysis-dir`

في المشاريع الكبيرة، يمكنك استخدام هذا الخيار لتقليل عدد الملفات التي يجري تحليلها.
افتراضيًا، يحلّل الـ migration الـ workspace بأكمله، بصرف النظر عن الخيار `--path`، وذلك
لتحديث جميع المراجع المتأثرة بالـ migration لتصريح الـ query.

وبهذا الخيار، يمكنك حصر التحليل في مجلد فرعي. لاحظ أن هذا يعني أن أي
مراجع خارج هذا المجلد تُتخطى دون تنبيه، وقد يؤدي ذلك إلى تعطّل عملية البناء لديك.

## إضافة VSCode {#vscode-extension}

![لقطة شاشة لإضافة VSCode والنقر على حقل `@ViewChild`](assets/images/migrations/signal-queries-vscode.png 'لقطة شاشة لإضافة VSCode والنقر على حقل `@ViewChild`.')

يتوفر الـ migration بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.

للاستفادة من الـ migration عبر VSCode، ثبّت أحدث إصدار من إضافة VSCode ثم انقر:

- على حقل `@ViewChild` أو `@ViewChildren` أو `@ContentChild` أو `@ContentChildren`.
- على الـ directive أو الـ component

بعد ذلك، انتظر ظهور زر إعادة الهيكلة في VSCode ذي المصباح الأصفر.
وعبر هذا الزر يمكنك اختيار الـ migration الخاص بالـ signal queries.
