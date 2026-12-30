# الـ pipes

الـ pipes دوال (function) تُستخدم لتحويل البيانات في الـ templates. وعمومًا، الـ pipes دوال نقية (pure function) لا تسبب side effects. يوفّر Angular عددًا من الـ pipes المدمجة المفيدة التي يمكنك استيرادها واستخدامها في الـ components. ويمكنك أيضًا إنشاء pipe مخصص.

NOTE: تعرّف على المزيد حول [الـ pipes في الدليل المفصّل](/guide/templates/pipes).

في هذا النشاط، ستستورد pipe وتستخدمه في الـ template.

<hr>

لاستخدام pipe في template، ضمّنه في تعبير (expression) داخل الـ interpolation. اطّلع على هذا المثال:

```angular-ts {highlight:[1,5,6]}
import {UpperCasePipe} from '@angular/common';

@Component({
  ...
  template: `{{ loudMessage | uppercase }}`,
  imports: [UpperCasePipe],
})
export class App {
  loudMessage = 'we think you are doing great!'
}
```

والآن، حان دورك لتجرّب ذلك:

<docs-workflow>

<docs-step title="استورد الـ pipe `LowerCase` {#import-the-lowercase-pipe}">
أولًا، حدّث `app.ts` بإضافة استيراد `LowerCasePipe` من `@angular/common` على مستوى الملف.

```ts
import {LowerCasePipe} from '@angular/common';
```

</docs-step>

<docs-step title="أضف الـ pipe إلى استيرادات الـ template {#add-the-pipe-to-the-template-imports}">
بعد ذلك، حدّث `imports` في الـ decorator `@Component()` ليتضمن إشارةً إلى `LowerCasePipe`

```ts {highlight:[3]}
@Component({
  ...
  imports: [LowerCasePipe]
})
```

</docs-step>

<docs-step title="أضف الـ pipe إلى الـ template {#add-the-pipe-to-the-template}">
أخيرًا، حدّث الـ template في `app.ts` ليتضمن الـ pipe `lowercase`:

```angular-html
template: `{{ username | lowercase }}`
```

</docs-step>

</docs-workflow>

يمكن للـ pipes أيضًا أن تقبل معاملات (parameter) تُستخدم لضبط مخرجاتها. اكتشف المزيد في النشاط التالي.

ملاحظة: أداؤك رائع ⭐️
