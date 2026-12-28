# الربط ثنائي الاتجاه

**الربط ثنائي الاتجاه (two-way binding)** اختصار يتيح لك ربط قيمة بعنصر، مع منح ذلك العنصر في الوقت نفسه القدرة على نشر التغييرات في الاتجاه المعاكس عبر هذا الربط.

## الصياغة {#syntax}

صياغة الربط ثنائي الاتجاه مزيج من الأقواس المربعة والأقواس العادية، `[()]`. وهي تجمع بين صياغة ربط الخصائص، `[]`، وصياغة ربط الأحداث، `()`. ويشير مجتمع Angular بشكل غير رسمي إلى هذه الصياغة باسم "banana-in-a-box" (الموزة في الصندوق).

## الربط ثنائي الاتجاه مع عناصر تحكم النماذج {#two-way-binding-with-form-controls}

يستخدم المطورون عادةً الربط ثنائي الاتجاه لإبقاء بيانات المكوّن (component) متزامنة مع عنصر تحكم في نموذج أثناء تفاعل المستخدم معه. على سبيل المثال، عندما يملأ المستخدم حقل إدخال نصيًا، يجب أن تتحدث الحالة في المكوّن.

يحدّث المثال التالي سمة `firstName` في الصفحة ديناميكيًا:

```angular-ts
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [FormsModule],
  template: `
    <main>
      <h2>Hello {{ firstName }}!</h2>
      <input type="text" [(ngModel)]="firstName" />
    </main>
  `,
})
export class App {
  firstName = 'Ada';
}
```

لاستخدام الربط ثنائي الاتجاه مع عناصر تحكم النماذج الأصلية، تحتاج إلى:

1. استيراد `FormsModule` من `@angular/forms`
1. استخدام الموجّه (directive) `ngModel` مع صياغة الربط ثنائي الاتجاه (مثل `[(ngModel)]`)
1. إسناد الحالة التي تريد أن يحدّثها إليه (مثل `firstName`)

بمجرد إعداد ذلك، سيضمن Angular أن أي تحديثات في حقل الإدخال النصي ستنعكس بشكل صحيح داخل حالة المكوّن!

تعرّف أكثر على [`NgModel`](/api/forms/NgModel) في التوثيق الرسمي.

## الربط ثنائي الاتجاه بين المكوّنات {#two-way-binding-between-components}

تتطلب الاستفادة من الربط ثنائي الاتجاه بين مكوّن أب ومكوّن ابن إعدادًا أكثر مقارنةً بعناصر النماذج.

إليك مثالًا يكون فيه `App` مسؤولًا عن ضبط الحالة الأولية للعدّاد، بينما يقع منطق تحديث واجهة المستخدم الخاصة بالعدّاد وعرضها بصورة رئيسية داخل المكوّن الابن `Counter`.

```angular-ts {header: 'app.ts'}
import {Component} from '@angular/core';
import {Counter} from './counter';

@Component({
  selector: 'app-root',
  imports: [Counter],
  template: `
    <main>
      <h1>Counter: {{ initialCount }}</h1>
      <app-counter [(count)]="initialCount"></app-counter>
    </main>
  `,
})
export class App {
  initialCount = 18;
}
```

```angular-ts {header: 'counter.ts'}
import {Component, model} from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="updateCount(-1)">-</button>
    <span>{{ count() }}</span>
    <button (click)="updateCount(+1)">+</button>
  `,
})
export class Counter {
  count = model<number>(0);

  updateCount(amount: number): void {
    this.count.update((currentCount) => currentCount + amount);
  }
}
```

### تفعيل الربط ثنائي الاتجاه بين المكوّنات {#enabling-two-way-binding-between-components}

إذا اختزلنا المثال أعلاه في جوهره، فإن كل ربط ثنائي الاتجاه للمكوّنات يتطلب ما يلي:

يجب أن يحتوي المكوّن الابن على خاصية `model`.

إليك مثالًا مبسطًا:

```angular-ts {header: 'counter.ts'}
import {Component, model} from '@angular/core';

@Component({
  /* Omitted for brevity */
})
export class Counter {
  count = model<number>(0);

  updateCount(amount: number): void {
    this.count.update((currentCount) => currentCount + amount);
  }
}
```

يجب على المكوّن الأب:

1. تغليف اسم الخاصية `model` بصياغة الربط ثنائي الاتجاه.
1. إسناد خاصية أو إشارة (signal) إلى الخاصية `model`.

إليك مثالًا مبسطًا:

```angular-ts {header: 'app.ts'}
import {Component} from '@angular/core';
import {Counter} from './counter';

@Component({
  selector: 'app-root',
  imports: [Counter],
  template: `
    <main>
      <app-counter [(count)]="initialCount"></app-counter>
    </main>
  `,
})
export class App {
  initialCount = 18;
}
```
