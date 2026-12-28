# الترحيل إلى الدالة output

قدّم Angular في الإصدار v17.3 واجهة برمجية محسّنة للمُخرجات (outputs)، وتُعدّ
جاهزة للإنتاج بدءًا من الإصدار v19. وهي تحاكي الواجهة `input()`، لكنها لا تعتمد على الإشارات (Signals).
اقرأ المزيد عن الدالة output للأحداث المخصصة وفوائدها في [الدليل المخصص](guide/components/outputs).

لدعم المشاريع الحالية التي تريد استخدام الدالة output، يوفّر فريق Angular
ترحيلًا (migration) آليًا يحوّل الأحداث المخصصة المعرَّفة بـ `@Output` إلى الواجهة الجديدة `output()`.

شغّل مخطط التوليد (schematic) بالأمر التالي:

```bash
ng generate @angular/core:output-migration
```

## ما الذي يغيّره الترحيل؟ {#what-does-the-migration-change}

1. تُحدَّث أعضاء الصنف المعلَّمة بـ `@Output()` إلى ما يقابلها من `output()`.
2. تُحدَّث كذلك الاستيرادات في ملف المكوّنات (components) أو الموجّهات (directives)، على مستوى وحدة TypeScript.
3. يرحّل استدعاءات الواجهة البرمجية مثل `event.next()`، التي لا يُنصح باستخدامها، إلى `event.emit()`، ويزيل استدعاءات `event.complete()`.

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

يدعم الترحيل بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

إذا لم تحدد هذا الخيار، فسيطلب منك الترحيل مسارًا ويحدّث مساحة عمل (workspace) Angular CLI بأكملها.
ويمكنك باستخدام هذا الخيار حصر الترحيل في مجلد فرعي محدد.

### `--analysis-dir`

في المشاريع الكبيرة، يمكنك استخدام هذا الخيار لتقليل عدد الملفات التي يجري تحليلها.
افتراضيًا، يحلّل الترحيل مساحة العمل بأكملها، بصرف النظر عن الخيار `--path`، وذلك
لتحديث جميع المراجع المتأثرة بترحيل `@Output()`.

وبهذا الخيار، يمكنك حصر التحليل في مجلد فرعي. لاحظ أن هذا يعني أن أي
مراجع خارج هذا المجلد تُتخطى دون تنبيه، وقد يؤدي ذلك إلى تعطّل عملية البناء لديك.

استخدم هذه الخيارات كما يلي:

```bash
ng generate @angular/core:output-migration --path src/app/sub-folder
```

## الاستثناءات {#exceptions}

في بعض الحالات، لن يمسّ الترحيل الشيفرة.
ومن هذه الاستثناءات الحالة التي يُستخدم فيها الحدث مع الدالة `pipe()` خارج ملف اختبار.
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

أما في ملف الاختبار، فيعيد الترحيل كتابة الاستخدام بدلًا من تخطي المُخرج، فيصبح `this.close.pipe(…)` على الصورة `outputToObservable(this.close).pipe(…)`.

NOTE: يتعرّف الترحيل على ملف الاختبار بالبحث عن استيراد يحتوي مساره على `jasmine` أو `catalyst`. ولا يتعرّف على ملف يستورد Jest أو Vitest فقط، لذا يتخطى المُخرج فيه بدلًا من إعادة كتابته.
