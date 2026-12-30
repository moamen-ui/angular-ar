# الـ migration إلى الـ signal inputs

قدّم Angular API محسّنًا للـ inputs، ويُعدّ
جاهزًا للإنتاج بدءًا من الإصدار v19.
اقرأ المزيد عن الـ signal inputs وفوائدها في [الدليل المخصص](guide/components/inputs).

لدعم الفرق الحالية التي تريد استخدام الـ signal inputs، يوفّر فريق Angular
migration آليًا يحوّل حقول `@Input` إلى الـ API الجديد `input()`.

شغّل الـ schematic بالأمر التالي:

```bash
ng generate @angular/core:signal-input-migration
```

ويتوفر الـ migration أيضًا بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.
ثبّت أحدث إصدار من إضافة VSCode وانقر على حقل `@Input`.
انظر المزيد من التفاصيل في القسم [أدناه](#vscode-extension).

## ما الذي يغيّره الـ migration؟ {#what-does-the-migration-change}

1. تُحدَّث أعضاء الصنف (class) المعلَّمة بـ `@Input()` إلى ما يقابلها من `input()` القائمة على الـ signals.
2. تُحدَّث المراجع إلى الـ inputs المُرحَّلة لتستدعي الـ signal.
   - ويشمل ذلك المراجع في الـ templates، أو الـ host bindings، أو شيفرة TypeScript.

**قبل**

```angular-ts
import {Component, Input} from '@angular/core';

@Component({
  template: `Name: {{ name ?? '' }}`,
})
export class MyComponent {
  @Input() name: string | undefined = undefined;

  someMethod(): number {
    if (this.name) {
      return this.name.length;
    }
    return -1;
  }
}
```

**بعد**

```angular-ts {highlight: [[4],[7], [10,12]]}
import {Component, input} from '@angular/core';

@Component({
  template: `Name: {{ name() ?? '' }}`,
})
export class MyComponent {
  readonly name = input<string>();

  someMethod(): number {
    const name = this.name();
    if (name) {
      return name.length;
    }
    return -1;
  }
}
```

## خيارات الإعداد {#configuration-options}

يدعم الـ migration بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

افتراضيًا، يحدّث الـ migration الـ workspace في Angular CLI بأكمله.
ويمكنك باستخدام هذا الخيار حصر الـ migration في مجلد فرعي محدد.

### `--best-effort-mode`

افتراضيًا، يتخطى الـ migration الـ inputs التي لا يمكن تطبيق الـ migration عليها بأمان.
إذ يحاول إعادة هيكلة الشيفرة بأكبر قدر ممكن من الأمان.

وعند تفعيل خيار سطر الأوامر `--best-effort-mode`، يحاول الـ migration بجرأة
تحويل أكبر قدر ممكن، حتى لو أدى ذلك إلى تعطّل عملية البناء لديك.

### `--insert-todos`

عند تفعيل هذا الخيار، يضيف الـ migration تعليقات TODO إلى الـ inputs التي تعذّر تطبيق الـ migration عليها.
وتتضمن هذه التعليقات سبب تخطي الـ inputs. على سبيل المثال:

```ts
// TODO: Skipped for migration because:
//  Your application code writes to the input. This prevents migration.
@Input() myInput = false;
```

### `--analysis-dir`

في المشاريع الكبيرة، يمكنك استخدام هذا الخيار لتقليل عدد الملفات التي يجري تحليلها.
افتراضيًا، يحلّل الـ migration الـ workspace بأكمله، بصرف النظر عن الخيار `--path`، وذلك
لتحديث جميع المراجع المتأثرة بالـ migration الخاص بـ `@Input()`.

وبهذا الخيار، يمكنك حصر التحليل في مجلد فرعي. لاحظ أن هذا يعني أن أي
مراجع خارج هذا المجلد تُتخطى دون تنبيه، وقد يؤدي ذلك إلى تعطّل عملية البناء لديك.

## إضافة VSCode {#vscode-extension}

![لقطة شاشة لإضافة VSCode والنقر على حقل `@Input`](assets/images/migrations/signal-inputs-vscode.png 'لقطة شاشة لإضافة VSCode والنقر على حقل `@Input`.')

يتوفر الـ migration بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.

للاستفادة من الـ migration عبر VSCode، ثبّت أحدث إصدار من إضافة VSCode ثم انقر:

- على حقل `@Input`.
- أو على directive/component

بعد ذلك، انتظر ظهور زر إعادة الهيكلة في VSCode ذي المصباح الأصفر.
وعبر هذا الزر يمكنك اختيار الـ migration الخاص بالـ signal inputs.
