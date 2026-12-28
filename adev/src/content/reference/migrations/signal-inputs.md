# الترحيل إلى مُدخلات الإشارات

قدّم Angular واجهة برمجية محسّنة للمُدخلات (inputs)، وتُعدّ
جاهزة للإنتاج بدءًا من الإصدار v19.
اقرأ المزيد عن مُدخلات الإشارات (signals) وفوائدها في [الدليل المخصص](guide/components/inputs).

لدعم الفرق الحالية التي تريد استخدام مُدخلات الإشارات، يوفّر فريق Angular
ترحيلًا (migration) آليًا يحوّل حقول `@Input` إلى الواجهة الجديدة `input()`.

شغّل مخطط التوليد (schematic) بالأمر التالي:

```bash
ng generate @angular/core:signal-input-migration
```

ويتوفر الترحيل أيضًا بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.
ثبّت أحدث إصدار من إضافة VSCode وانقر على حقل `@Input`.
انظر المزيد من التفاصيل في القسم [أدناه](#vscode-extension).

## ما الذي يغيّره الترحيل؟ {#what-does-the-migration-change}

1. تُحدَّث أعضاء الصنف المعلَّمة بـ `@Input()` إلى ما يقابلها من `input()` القائمة على الإشارات.
2. تُحدَّث المراجع إلى المُدخلات المُرحَّلة لتستدعي الإشارة.
   - ويشمل ذلك المراجع في القوالب (templates)، أو ربط العنصر المضيف، أو شيفرة TypeScript.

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

يدعم الترحيل بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

افتراضيًا، يحدّث الترحيل مساحة عمل (workspace) Angular CLI بأكملها.
ويمكنك باستخدام هذا الخيار حصر الترحيل في مجلد فرعي محدد.

### `--best-effort-mode`

افتراضيًا، يتخطى الترحيل المُدخلات التي لا يمكن ترحيلها بأمان.
إذ يحاول إعادة هيكلة الشيفرة بأكبر قدر ممكن من الأمان.

وعند تفعيل الخيار `--best-effort-mode`، يحاول الترحيل بجرأة
ترحيل أكبر قدر ممكن، حتى لو أدى ذلك إلى تعطّل عملية البناء لديك.

### `--insert-todos`

عند تفعيل هذا الخيار، يضيف الترحيل تعليقات TODO إلى المُدخلات التي تعذّر ترحيلها.
وتتضمن هذه التعليقات سبب تخطي المُدخلات. على سبيل المثال:

```ts
// TODO: Skipped for migration because:
//  Your application code writes to the input. This prevents migration.
@Input() myInput = false;
```

### `--analysis-dir`

في المشاريع الكبيرة، يمكنك استخدام هذا الخيار لتقليل عدد الملفات التي يجري تحليلها.
افتراضيًا، يحلّل الترحيل مساحة العمل بأكملها، بصرف النظر عن الخيار `--path`، وذلك
لتحديث جميع المراجع المتأثرة بترحيل `@Input()`.

وبهذا الخيار، يمكنك حصر التحليل في مجلد فرعي. لاحظ أن هذا يعني أن أي
مراجع خارج هذا المجلد تُتخطى دون تنبيه، وقد يؤدي ذلك إلى تعطّل عملية البناء لديك.

## إضافة VSCode {#vscode-extension}

![لقطة شاشة لإضافة VSCode والنقر على حقل `@Input`](assets/images/migrations/signal-inputs-vscode.png 'لقطة شاشة لإضافة VSCode والنقر على حقل `@Input`.')

يتوفر الترحيل بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.

للاستفادة من الترحيل عبر VSCode، ثبّت أحدث إصدار من إضافة VSCode ثم انقر:

- على حقل `@Input`.
- أو على موجّه/مكوّن

بعد ذلك، انتظر ظهور زر إعادة الهيكلة في VSCode ذي المصباح الأصفر.
وعبر هذا الزر يمكنك اختيار ترحيل مُدخلات الإشارات.
