# الـ migration إلى الدالة output

قدّم Angular في الإصدار v17.3 API محسّنًا للـ outputs، ويُعدّ
جاهزًا للإنتاج بدءًا من الإصدار v19. وهو يحاكي الـ API الخاص بـ `input()`، لكنه لا يعتمد على الـ signals.
اقرأ المزيد عن الدالة (function) output للأحداث (event) المخصصة وفوائدها في [الدليل المخصص](guide/components/outputs).

لدعم المشاريع الحالية التي تريد استخدام الدالة output، يوفّر فريق Angular
migration آليًا يحوّل الأحداث المخصصة المعرَّفة بـ `@Output` إلى الـ API الجديد `output()`.

شغّل الـ schematic بالأمر التالي:

```bash
ng generate @angular/core:output-migration
```

## ما الذي يغيّره الـ migration؟ {#what-does-the-migration-change}

1. تُحدَّث أعضاء الصنف (class) المعلَّمة بـ `@Output()` إلى ما يقابلها من `output()`.
2. تُحدَّث كذلك الاستيرادات في ملف الـ components أو الـ directives، على مستوى الـ module في TypeScript.
3. يرحّل استدعاءات الـ API مثل `event.next()`، التي لا يُنصح باستخدامها، إلى `event.emit()`، ويزيل استدعاءات `event.complete()`.

**قبل**

```typescript
import {Component, Output, EventEmitter} from '@angular/core';

@Component({
  template: `<button (click)="someMethod('test')">emit</button>`,
})
export class MyComponent {
  @Output() someChange = new EventEmitter<string>();

  someMethod(value: string): void {
    this.someChange.emit(value);
  }
}
```

**بعد**

```typescript
import {Component, output} from '@angular/core';

@Component({
  template: `<button (click)="someMethod('test')">emit</button>`,
})
export class MyComponent {
  readonly someChange = output<string>();

  someMethod(value: string): void {
    this.someChange.emit(value);
  }
}
```

## خيارات الإعداد {#configuration-options}

يدعم الـ migration بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

إذا لم تحدد هذا الخيار، فسيطلب منك الـ migration مسارًا ويحدّث الـ workspace في Angular CLI بأكمله.
ويمكنك باستخدام هذا الخيار حصر الـ migration في مجلد فرعي محدد.

### `--analysis-dir`

في المشاريع الكبيرة، يمكنك استخدام هذا الخيار لتقليل عدد الملفات التي يجري تحليلها.
افتراضيًا، يحلّل الـ migration الـ workspace بأكمله، بصرف النظر عن الخيار `--path`، وذلك
لتحديث جميع المراجع المتأثرة بالـ migration الخاص بـ `@Output()`.

وبهذا الخيار، يمكنك حصر التحليل في مجلد فرعي. لاحظ أن هذا يعني أن أي
مراجع خارج هذا المجلد تُتخطى دون تنبيه، وقد يؤدي ذلك إلى تعطّل عملية البناء لديك.

استخدم هذه الخيارات كما يلي:

```bash
ng generate @angular/core:output-migration --path src/app/sub-folder
```

## الاستثناءات {#exceptions}

في بعض الحالات، لن يمسّ الـ migration الشيفرة.
ومن هذه الاستثناءات الحالة التي يُستخدم فيها الحدث (event) مع الدالة `pipe()` خارج ملف اختبار.
فلن تُرحَّل الشيفرة التالية:

```typescript
export class MyDialogComponent {
  @Output() close = new EventEmitter<void>();
  doSome(): void {
    this.close.complete();
  }
  otherThing(): void {
    this.close.pipe();
  }
}
```

أما في ملف الاختبار، فيعيد الـ migration كتابة الاستخدام بدلًا من تخطي الـ output، فيصبح `this.close.pipe(…)` على الصورة `outputToObservable(this.close).pipe(…)`.

NOTE: يتعرّف الـ migration على ملف الاختبار بالبحث عن استيراد يحتوي مساره على `jasmine` أو `catalyst`. ولا يتعرّف على ملف يستورد Jest أو Vitest فقط، لذا يتخطى الـ output فيه بدلًا من إعادة كتابته.
