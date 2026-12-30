# الـ two-way binding

**الـ two-way binding** اختصار يتيح لك ربط قيمة بعنصر (element)، مع منح ذلك العنصر في الوقت نفسه القدرة على نشر التغييرات في الاتجاه المعاكس عبر هذا الـ binding.

## الصياغة {#syntax}

صياغة (syntax) الـ two-way binding مزيج من الأقواس المربعة والأقواس العادية، `[()]`. وهي تجمع بين صياغة الـ property binding، `[]`، وصياغة الـ event binding، `()`. ويشير مجتمع Angular بشكل غير رسمي إلى هذه الصياغة باسم "banana-in-a-box" (الموزة في الصندوق).

## الـ two-way binding مع الـ form controls {#two-way-binding-with-form-controls}

يستخدم المطورون عادةً الـ two-way binding لإبقاء بيانات الـ component متزامنة مع form control أثناء تفاعل المستخدم معه. على سبيل المثال، عندما يملأ المستخدم حقل إدخال نصيًا، يجب أن تتحدث الحالة (state) في الـ component.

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

لاستخدام الـ two-way binding مع الـ form controls الأصلية، تحتاج إلى:

1. استيراد `FormsModule` من `@angular/forms`
1. استخدام الـ directive `ngModel` مع صياغة (syntax) الـ two-way binding (مثل `[(ngModel)]`)
1. إسناد الحالة التي تريد أن يحدّثها إليه (مثل `firstName`)

بمجرد إعداد ذلك، سيضمن Angular أن أي تحديثات في حقل الإدخال النصي ستنعكس بشكل صحيح داخل حالة الـ component!

تعرّف أكثر على [`NgModel`](/api/forms/NgModel) في التوثيق الرسمي.

## الـ two-way binding بين الـ components {#two-way-binding-between-components}

تتطلب الاستفادة من الـ two-way binding بين الـ component الأب (parent) والـ component الابن (child) إعدادًا أكثر مقارنةً بعناصر (element) النماذج.

إليك مثالًا يكون فيه `App` مسؤولًا عن ضبط الحالة الابتدائية (initial state) للعدّاد، بينما يقع منطق تحديث واجهة المستخدم الخاصة بالعدّاد وعرضها بصورة رئيسية داخل الـ component الابن `Counter`.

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

### تفعيل الـ two-way binding بين الـ components {#enabling-two-way-binding-between-components}

إذا اختزلنا المثال أعلاه في جوهره، فإن كل two-way binding للـ components يتطلب ما يلي:

يجب أن يحتوي الـ component الابن (child) على خاصية `model`.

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

يجب على الـ component الأب (parent):

1. تغليف اسم الخاصية `model` بصياغة (syntax) الـ two-way binding.
1. إسناد خاصية (property) أو signal إلى الخاصية `model`.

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
