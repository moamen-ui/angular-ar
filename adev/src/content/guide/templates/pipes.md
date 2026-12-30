# الـ pipes

## نظرة عامة {#overview}

الـ pipes هي operators خاصة في تعبيرات (expression) الـ template في Angular تتيح لك تحويل البيانات بأسلوب تصريحي (declarative) داخل الـ template. تتيح لك الـ pipes التصريح عن دالة (function) تحويل مرة واحدة ثم استخدام هذا التحويل في عدة templates. تستخدم الـ pipes في Angular محرف الشريط العمودي (`|`)، المستوحى من [الـ pipe في Unix](<https://en.wikipedia.org/wiki/Pipeline_(Unix)>).

NOTE: تختلف صياغة (syntax) الـ pipes في Angular عن JavaScript القياسية، التي تستخدم محرف الشريط العمودي لـ[OR operator على مستوى البِتّات](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR). ولا تدعم تعبيرات الـ template في Angular الـ operators على مستوى البِتّات.

فيما يلي مثال يستخدم بعض الـ pipes المدمجة التي يوفرها Angular:

```angular-ts
import {Component} from '@angular/core';
import {CurrencyPipe, DatePipe, TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, DatePipe, TitleCasePipe],
  template: `
    <main>
      <!-- Transform the company name to title-case and
       transform the purchasedOn date to a locale-formatted string -->
      <h1>Purchases from {{ company | titlecase }} on {{ purchasedOn | date }}</h1>

      <!-- Transform the amount to a currency-formatted string -->
      <p>Total: {{ amount | currency }}</p>
    </main>
  `,
})
export class ShoppingCart {
  amount = 123.45;
  company = 'acme corporation';
  purchasedOn = '2024-07-08';
}
```

عندما يعرض Angular الـ component، سيضمن استخدام تنسيق التاريخ والعملة المناسبين بناءً على الإعدادات المحلية (locale) للمستخدم. فإذا كان المستخدم في الولايات المتحدة، فسيعرض:

```angular-html
<main>
  <h1>Purchases from Acme Corporation on Jul 8, 2024</h1>
  <p>Total: $123.45</p>
</main>
```

راجع [الدليل المتعمق حول i18n](/guide/i18n) لمعرفة المزيد عن كيفية توطين Angular للقيم.

### الـ pipes المدمجة {#built-in-pipes}

يتضمن Angular مجموعة من الـ pipes المدمجة في الـ package `@angular/common`:

| الاسم                                         | الوصف                                                                         |
| --------------------------------------------- | ----------------------------------------------------------------------------- |
| [`AsyncPipe`](api/common/AsyncPipe)           | يقرأ القيمة من `Promise` أو من `Observable` في RxJS.                          |
| [`CurrencyPipe`](api/common/CurrencyPipe)     | يحوّل رقمًا إلى نص عملة منسق وفقًا لقواعد الإعدادات المحلية.                  |
| [`DatePipe`](api/common/DatePipe)             | ينسّق قيمة من نوع `Date` وفقًا لقواعد الإعدادات المحلية.                      |
| [`DecimalPipe`](api/common/DecimalPipe)       | يحوّل رقمًا إلى نص بفاصلة عشرية، منسق وفقًا لقواعد الإعدادات المحلية.         |
| [`I18nPluralPipe`](api/common/I18nPluralPipe) | يربط قيمة بنص يصوغها بصيغة الجمع المناسبة وفقًا لقواعد الإعدادات المحلية.          |
| [`I18nSelectPipe`](api/common/I18nSelectPipe) | يربط مفتاحًا بـ selector مخصص يُرجع القيمة المطلوبة.                          |
| [`JsonPipe`](api/common/JsonPipe)             | يحوّل كائنًا (object) إلى تمثيل نصي عبر `JSON.stringify`، وهو مخصص لتصحيح الأخطاء. |
| [`KeyValuePipe`](api/common/KeyValuePipe)     | يحوّل Object أو Map إلى مصفوفة (array) من أزواج المفاتيح والقيم.              |
| [`LowerCasePipe`](api/common/LowerCasePipe)   | يحوّل النص كله إلى أحرف صغيرة.                                                |
| [`PercentPipe`](api/common/PercentPipe)       | يحوّل رقمًا إلى نص نسبة مئوية منسق وفقًا لقواعد الإعدادات المحلية.            |
| [`SlicePipe`](api/common/SlicePipe)           | يُنشئ Array أو String جديدًا يحتوي على مجموعة فرعية (slice) من العناصر (element). |
| [`TitleCasePipe`](api/common/TitleCasePipe)   | يحوّل النص إلى صيغة العناوين (أول حرف من كل كلمة كبير).                       |
| [`UpperCasePipe`](api/common/UpperCasePipe)   | يحوّل النص كله إلى أحرف كبيرة.                                                |

## استخدام الـ pipes {#using-pipes}

يستخدم الـ pipe operator في Angular محرف الشريط العمودي (`|`) داخل تعبير (expression) الـ template. والـ pipe operator هو operator ثنائي، فالطرف الأيسر هو القيمة المُمرَّرة إلى دالة (function) التحويل، والطرف الأيمن هو اسم الـ pipe وأي وسائط (argument) إضافية (موضحة أدناه).

```angular-html
<p>Total: {{ amount | currency }}</p>
```

في هذا المثال، تُمرَّر قيمة `amount` إلى `CurrencyPipe`، واسم الـ pipe هنا `currency`. ثم تُعرض العملة الافتراضية وفق الإعدادات المحلية للمستخدم.

### دمج عدة pipes في التعبير نفسه {#combining-multiple-pipes-in-the-same-expression}

يمكنك تطبيق عدة تحويلات على قيمة باستخدام عدة pipe operators. ينفّذ Angular الـ pipes من اليسار إلى اليمين.

يوضح المثال التالي دمجًا للـ pipes لعرض تاريخ موطَّن بأحرف كبيرة كلها:

```angular-html
<p>The event will occur on {{ scheduledOn | date | uppercase }}.</p>
```

### تمرير المعاملات إلى الـ pipes {#passing-parameters-to-pipes}

تقبل بعض الـ pipes معاملات (parameter) لضبط التحويل. لتحديد معامل، أتبِع اسم الـ pipe بنقطتين رأسيتين (`:`) تليهما قيمة المعامل.

على سبيل المثال، يستطيع `DatePipe` استقبال معاملات لتنسيق التاريخ بطريقة محددة.

```angular-html
<p>The event will occur at {{ scheduledOn | date: 'hh:mm' }}.</p>
```

قد تقبل بعض الـ pipes عدة معاملات. يمكنك تحديد قيم معاملات إضافية مفصولة بمحرف النقطتين (`:`).

على سبيل المثال، يمكننا أيضًا تمرير معامل ثانٍ اختياري للتحكم في المنطقة الزمنية.

```angular-html
<p>The event will occur at {{ scheduledOn | date: 'hh:mm' : 'UTC' }}.</p>
```

## كيف تعمل الـ pipes {#how-pipes-work}

من الناحية المفاهيمية، الـ pipes دوال (function) تقبل قيمة مُدخلة وتُرجع قيمة محوَّلة.

```angular-ts
import {Component} from '@angular/core';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe],
  template: `
    <main>
      <p>Total: {{ amount | currency }}</p>
    </main>
  `,
})
export class AppComponent {
  amount = 123.45;
}
```

في هذا المثال:

1. يُستورد `CurrencyPipe` من `@angular/common`
1. يُضاف `CurrencyPipe` إلى مصفوفة `imports`
1. تُمرَّر بيانات `amount` إلى الـ pipe `currency`

### أسبقية الـ pipe operator {#pipe-operator-precedence}

للـ pipe operator أسبقية أدنى من الـ operators الثنائية الأخرى، ومنها `+` و`-` و`*` و`/` و`%` و`&&` و`||` و`??`.

```angular-html
<!-- firstName and lastName are concatenated before the result is passed to the uppercase pipe -->
{{ firstName + lastName | uppercase }}
```

وللـ pipe operator أسبقية أعلى من الـ operator الشرطي (الثلاثي).

```angular-html
{{ (isAdmin ? 'Access granted' : 'Access denied') | uppercase }}
```

إذا كُتب التعبير (expression) نفسه دون أقواس:

<!-- prettier-ignore -->
```angular-html
{{ isAdmin ? 'Access granted' : 'Access denied' | uppercase }}
```

فسيُحلَّل بدلًا من ذلك على النحو التالي:

```angular-html
{{ isAdmin ? 'Access granted' : ('Access denied' | uppercase) }}
```

استخدم الأقواس دائمًا في تعبيراتك عندما يُحتمل أن تلتبس أسبقية الـ operators.

### الـ change detection مع الـ pipes {#change-detection-with-pipes}

افتراضيًا، تُعدّ كل الـ pipes `pure` (نقية)، أي أنها لا تُنفَّذ إلا عندما تتغير قيمة مُدخلة أولية (مثل `String` أو `Number` أو `Boolean` أو `Symbol`) أو مرجع كائن (object) مثل `Array` أو `Object` أو `Function` أو `Date`. وتمنح الـ pipes النقية ميزة في الأداء، لأن Angular يستطيع تجنب استدعاء دالة (function) التحويل إذا لم تتغير القيمة المُمرَّرة.

ونتيجة لذلك، فإن تعديل القيمة نفسها (mutation) في خصائص (property) الكائن أو عناصر المصفوفة (array) لا يُكتشف ما لم يُستبدل مرجع الكائن أو المصفوفة كاملًا بنسخة مختلفة. إذا أردت هذا المستوى من الـ change detection، فراجع [الـ change detection داخل المصفوفات أو الكائنات](#detecting-change-within-arrays-or-objects).

## إنشاء pipes مخصصة {#creating-custom-pipes}

يمكنك تعريف pipe مخصص بتنفيذ صنف (class) TypeScript مع الـ decorator `@Pipe`. يجب أن يتوفر في الـ pipe أمران:

- اسم يُحدَّد في الـ decorator الخاص بالـ pipe
- الدالة `transform` التي تنفّذ تحويل القيمة.

وينبغي كذلك أن ينفّذ صنف TypeScript الواجهة `PipeTransform` لضمان مطابقته لتوقيع النوع (type) الخاص بالـ pipe.

فيما يلي مثال لـ pipe مخصص يحوّل السلاسل النصية (string) إلى صيغة kebab case:

```angular-ts {header: "kebab-case.pipe.ts"}
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'kebabCase',
})
export class KebabCasePipe implements PipeTransform {
  transform(value: string): string {
    return value.toLowerCase().replace(/ /g, '-');
  }
}
```

### استخدام الـ decorator `@Pipe` {#using-the-pipe-decorator}

عند إنشاء pipe مخصص، استورد `Pipe` من الـ package `@angular/core` واستخدمه بوصفه decorator لصنف (class) TypeScript.

```angular-ts
import {Pipe} from '@angular/core';

@Pipe({
  name: 'myCustomTransformation',
})
export class MyCustomTransformationPipe {}
```

يتطلب الـ decorator `@Pipe` خاصية `name` تتحكم في كيفية استخدام الـ pipe في الـ template.

### اصطلاح تسمية الـ pipes المخصصة {#naming-convention-for-custom-pipes}

يتكون اصطلاح تسمية الـ pipes المخصصة من اصطلاحين:

- `name` - يُوصى باستخدام camelCase. لا تستخدم الشرطات.
- `class name` - صيغة PascalCase من `name` مع إضافة `Pipe` في آخرها

### تنفيذ الواجهة `PipeTransform` {#implement-the-pipetransform-interface}

إضافةً إلى الـ decorator `@Pipe`، ينبغي أن تنفّذ الـ pipes المخصصة دائمًا الواجهة `PipeTransform` من `@angular/core`.

```angular-ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'myCustomTransformation',
})
export class MyCustomTransformationPipe implements PipeTransform {}
```

يضمن تنفيذ هذه الواجهة (interface) أن يكون للصنف (class) الخاص بالـ pipe البنية الصحيحة.

### تحويل قيمة الـ pipe {#transforming-the-value-of-a-pipe}

يُستدعى كل تحويل عبر الدالة `transform`، ويكون المعامل (parameter) الأول فيها هو القيمة المُمرَّرة، والقيمة المُرجَعة هي القيمة المحوَّلة.

```angular-ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'myCustomTransformation',
})
export class MyCustomTransformationPipe implements PipeTransform {
  transform(value: string): string {
    return `My custom transformation of ${value}.`;
  }
}
```

### إضافة معاملات إلى pipe مخصص {#adding-parameters-to-a-custom-pipe}

يمكنك إضافة معاملات (parameter) إلى تحويلك بإضافة معاملات أخرى إلى الدالة `transform`:

```angular-ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'myCustomTransformation',
})
export class MyCustomTransformationPipe implements PipeTransform {
  transform(value: string, format: string): string {
    let msg = `My custom transformation of ${value}.`;

    if (format === 'uppercase') {
      return msg.toUpperCase();
    } else {
      return msg;
    }
  }
}
```

### الـ change detection داخل المصفوفات أو الكائنات {#detecting-change-within-arrays-or-objects}

عندما تريد أن يكتشف pipe التغييرات داخل المصفوفات (array) أو الكائنات (object)، يجب وسمه بأنه دالة غير نقية (impure function) بتمرير الخيار `pure` بالقيمة `false`.

IMPORTANT: تجنّب إنشاء الـ pipes غير النقية ما لم يكن ذلك ضروريًا جدًا، إذ قد تسبب تدهورًا كبيرًا في الأداء إذا استُخدمت دون عناية.

```angular-ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'joinNamesImpure',
  pure: false,
})
export class JoinNamesImpurePipe implements PipeTransform {
  transform(names: string[]): string {
    return names.join();
  }
}
```

كثيرًا ما يتبنى مطورو Angular اصطلاح تضمين `Impure` في `name` الـ pipe واسم الصنف (class)، لتنبيه المطورين الآخرين إلى مشكلة الأداء المحتملة.

## استخدام منطق الـ pipes خارج الـ templates {#using-pipe-logic-outside-templates}

الـ pipes هي operators خاصة بالـ templates مصممة لتحويل البيانات بأسلوب تصريحي (declarative) في الـ templates. وعندما تحتاج إلى منطق التحويل نفسه في service أو صنف (class) مساعد أو أي سياق آخر غير الـ templates، **تجنّب حقن صنف الـ pipe**. فالـ pipes ليست مصممة لتكون injectable services.

### استخراج المنطق من الـ pipes المخصصة {#extract-the-logic-from-custom-pipes}

عندما تنشئ pipe مخصصًا، استخرج التحويل في دالة (function) مستقلة. واجعل دالة `transform()` في الـ pipe تفوّض العمل إلى تلك الدالة، واستورد الدالة مباشرةً في أي موضع آخر تحتاج إليها فيه.

```ts {header: "kebab-case.ts"}
export function toKebabCase(value: string): string {
  return value.toLowerCase().replace(/ /g, '-');
}
```

```ts {header: "kebab-case.pipe.ts" , prefer}
import {Pipe, PipeTransform} from '@angular/core';
import {toKebabCase} from './kebab-case';

@Pipe({name: 'kebabCase'})
export class KebabCasePipe implements PipeTransform {
  transform(value: string): string {
    return toKebabCase(value);
  }
}
```

```ts {header: "formatter.service.ts" , prefer}
import {Service} from '@angular/core';
import {toKebabCase} from './kebab-case';

@Service()
export class FormatterService {
  formatSlug(title: string): string {
    return toKebabCase(title);
  }
}
```

```ts {header: "formatter.service.ts" , avoid}
import {inject, Service} from '@angular/core';
import {KebabCasePipe} from './kebab-case.pipe';

@Service()
export class FormatterService {
  // Avoid injecting the pipe class into services or other classes.
  private kebabCasePipe = inject(KebabCasePipe);

  formatSlug(title: string): string {
    return this.kebabCasePipe.transform(title);
  }
}
```

### استخدام دوال التنسيق للـ pipes المدمجة {#use-formatting-functions-for-built-in-pipes}

لكل pipe من الـ pipes المدمجة في Angular المراعية للإعدادات المحلية دالة (function) تنسيق مستقلة مقابلة مُصدَّرة من `@angular/common`. استخدم هذه الدوال بدلًا من حقن الصنف (class) الخاص بالـ pipe.

| الـ pipe       | الدالة المستقلة  |
| -------------- | ---------------- |
| `DatePipe`     | `formatDate`     |
| `CurrencyPipe` | `formatCurrency` |
| `DecimalPipe`  | `formatNumber`   |
| `PercentPipe`  | `formatPercent`  |

```ts {prefer}
import {Service, LOCALE_ID, inject} from '@angular/core';
import {formatNumber} from '@angular/common';

@Service()
export class PriceService {
  private locale = inject(LOCALE_ID);

  format(value: number) {
    return formatNumber(value, this.locale, '1.2-2');
  }
}
```

```ts {avoid}
import {inject, Service} from '@angular/core';
import {DecimalPipe} from '@angular/common';

@Service()
export class PriceService {
  private decimalPipe = inject(DecimalPipe);

  format(value: number) {
    return this.decimalPipe.transform(value, '1.2-2');
  }
}
```
