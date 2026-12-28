# الترحيل إلى استعلامات الإشارات

قدّم Angular واجهات برمجية محسّنة للاستعلامات، وتُعدّ
جاهزة للإنتاج بدءًا من الإصدار v19.
اقرأ المزيد عن استعلامات الإشارات (signals) وفوائدها في [الدليل المخصص](guide/components/queries).

لدعم الفرق الحالية التي تريد استخدام استعلامات الإشارات، يوفّر فريق Angular
ترحيلًا (migration) آليًا يحوّل حقول الاستعلام الحالية المعتمدة على المزخرِفات إلى الواجهة البرمجية الجديدة.

شغّل مخطط التوليد (schematic) بالأمر التالي:

```bash
ng generate @angular/core:signal-queries-migration
```

ويتوفر الترحيل أيضًا بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.
ثبّت أحدث إصدار من إضافة VSCode وانقر على حقل `@ViewChild` مثلًا.
انظر المزيد من التفاصيل في القسم [أدناه](#vscode-extension).

## ما الذي يغيّره الترحيل؟ {#what-does-the-migration-change}

1. تُحدَّث أعضاء الصنف المعلَّمة بـ `@ViewChild()` و`@ViewChildren` و`@ContentChild` و`@ContentChildren`
   إلى ما يقابلها من الاستعلامات القائمة على الإشارات.
2. تُحدَّث المراجع في تطبيقك إلى الاستعلامات المُرحَّلة لتستدعي الإشارة.
   - ويشمل ذلك المراجع في القوالب (templates)، أو ربط العنصر المضيف، أو شيفرة TypeScript.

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

يدعم الترحيل بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

افتراضيًا، يحدّث الترحيل مساحة عمل (workspace) Angular CLI بأكملها.
ويمكنك باستخدام هذا الخيار حصر الترحيل في مجلد فرعي محدد.

### `--best-effort-mode`

افتراضيًا، يتخطى الترحيل الاستعلامات التي لا يمكن ترحيلها بأمان.
إذ يحاول إعادة هيكلة الشيفرة بأكبر قدر ممكن من الأمان.

وعند تفعيل الخيار `--best-effort-mode`، يحاول الترحيل بجرأة
ترحيل أكبر قدر ممكن، حتى لو أدى ذلك إلى تعطّل عملية البناء لديك.

### `--insert-todos`

عند تفعيل هذا الخيار، يضيف الترحيل تعليقات TODO إلى الاستعلامات التي تعذّر ترحيلها.
وتتضمن هذه التعليقات سبب تخطي الاستعلامات. على سبيل المثال:

```ts
// TODO: Skipped for migration because:
//  Your application code writes to the query. This prevents migration.
@ViewChild('ref') ref?: ElementRef;
```

### `--analysis-dir`

في المشاريع الكبيرة، يمكنك استخدام هذا الخيار لتقليل عدد الملفات التي يجري تحليلها.
افتراضيًا، يحلّل الترحيل مساحة العمل بأكملها، بصرف النظر عن الخيار `--path`، وذلك
لتحديث جميع المراجع المتأثرة بترحيل تصريح استعلام.

وبهذا الخيار، يمكنك حصر التحليل في مجلد فرعي. لاحظ أن هذا يعني أن أي
مراجع خارج هذا المجلد تُتخطى دون تنبيه، وقد يؤدي ذلك إلى تعطّل عملية البناء لديك.

## إضافة VSCode {#vscode-extension}

![لقطة شاشة لإضافة VSCode والنقر على حقل `@ViewChild`](assets/images/migrations/signal-queries-vscode.png 'لقطة شاشة لإضافة VSCode والنقر على حقل `@ViewChild`.')

يتوفر الترحيل بوصفه [إجراء إعادة هيكلة للشيفرة](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_refactoring) في VSCode.

للاستفادة من الترحيل عبر VSCode، ثبّت أحدث إصدار من إضافة VSCode ثم انقر:

- على حقل `@ViewChild` أو `@ViewChildren` أو `@ContentChild` أو `@ContentChildren`.
- على موجّه/مكوّن

بعد ذلك، انتظر ظهور زر إعادة الهيكلة في VSCode ذي المصباح الأصفر.
وعبر هذا الزر يمكنك اختيار ترحيل استعلامات الإشارات.
