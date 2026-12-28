# الأنابيب

## نظرة عامة {#overview}

الأنابيب (pipes) عوامل خاصة في تعبيرات قوالب (templates) Angular تتيح لك تحويل البيانات بأسلوب تصريحي داخل القالب. تتيح لك الأنابيب تعريف دالة تحويل مرة واحدة ثم استخدام هذا التحويل في عدة قوالب. تستخدم أنابيب Angular محرف الشريط العمودي (`|`)، المستوحى من [أنبوب Unix](<https://en.wikipedia.org/wiki/Pipeline_(Unix)>).

NOTE: تختلف صياغة الأنابيب في Angular عن JavaScript القياسية، التي تستخدم محرف الشريط العمودي لـ[عامل OR على مستوى البِتّات](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR). ولا تدعم تعبيرات قوالب Angular عوامل البِتّات.

فيما يلي مثال يستخدم بعض الأنابيب المدمجة التي يوفرها Angular:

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

عندما يعرض Angular المكوّن (component)، سيضمن استخدام تنسيق التاريخ والعملة المناسبين بناءً على الإعدادات المحلية (locale) للمستخدم. فإذا كان المستخدم في الولايات المتحدة، فسيعرض:

```angular-html
<main>
  <h1>Purchases from Acme Corporation on Jul 8, 2024</h1>
  <p>Total: $123.45</p>
</main>
```

راجع [الدليل المتعمق حول i18n](/guide/i18n) لمعرفة المزيد عن كيفية توطين Angular للقيم.

### الأنابيب المدمجة {#built-in-pipes}

يتضمن Angular مجموعة من الأنابيب المدمجة في الحزمة `@angular/common`:

| الاسم                                         | الوصف                                                                         |
| --------------------------------------------- | ----------------------------------------------------------------------------- |
| [`AsyncPipe`](api/common/AsyncPipe)           | يقرأ القيمة من `Promise` أو من `Observable` في RxJS.                          |
| [`CurrencyPipe`](api/common/CurrencyPipe)     | يحوّل رقمًا إلى نص عملة منسق وفقًا لقواعد الإعدادات المحلية.                  |
| [`DatePipe`](api/common/DatePipe)             | ينسّق قيمة من نوع `Date` وفقًا لقواعد الإعدادات المحلية.                      |
| [`DecimalPipe`](api/common/DecimalPipe)       | يحوّل رقمًا إلى نص بفاصلة عشرية، منسق وفقًا لقواعد الإعدادات المحلية.         |
| [`I18nPluralPipe`](api/common/I18nPluralPipe) | يربط قيمة بنص يصوغها بصيغة الجمع المناسبة وفقًا لقواعد الإعدادات المحلية.          |
| [`I18nSelectPipe`](api/common/I18nSelectPipe) | يربط مفتاحًا بمحدِّد مخصص يُرجع القيمة المطلوبة.                              |
| [`JsonPipe`](api/common/JsonPipe)             | يحوّل كائنًا إلى تمثيل نصي عبر `JSON.stringify`، وهو مخصص لتصحيح الأخطاء.     |
| [`KeyValuePipe`](api/common/KeyValuePipe)     | يحوّل Object أو Map إلى مصفوفة من أزواج المفاتيح والقيم.                      |
| [`LowerCasePipe`](api/common/LowerCasePipe)   | يحوّل النص كله إلى أحرف صغيرة.                                                |
| [`PercentPipe`](api/common/PercentPipe)       | يحوّل رقمًا إلى نص نسبة مئوية منسق وفقًا لقواعد الإعدادات المحلية.            |
| [`SlicePipe`](api/common/SlicePipe)           | يُنشئ Array أو String جديدًا يحتوي على مجموعة فرعية (slice) من العناصر.       |
| [`TitleCasePipe`](api/common/TitleCasePipe)   | يحوّل النص إلى صيغة العناوين (أول حرف من كل كلمة كبير).                       |
| [`UpperCasePipe`](api/common/UpperCasePipe)   | يحوّل النص كله إلى أحرف كبيرة.                                                |

## استخدام الأنابيب {#using-pipes}

يستخدم عامل الأنبوب في Angular محرف الشريط العمودي (`|`) داخل تعبير القالب. وعامل الأنبوب عامل ثنائي، فالطرف الأيسر هو القيمة المُمرَّرة إلى دالة التحويل، والطرف الأيمن هو اسم الأنبوب وأي وسائط إضافية (موضحة أدناه).

```angular-html
<p>Total: {{ amount | currency }}</p>
```

في هذا المثال، تُمرَّر قيمة `amount` إلى `CurrencyPipe`، واسم الأنبوب هنا `currency`. ثم تُعرض العملة الافتراضية وفق الإعدادات المحلية للمستخدم.

### دمج عدة أنابيب في التعبير نفسه {#combining-multiple-pipes-in-the-same-expression}

يمكنك تطبيق عدة تحويلات على قيمة باستخدام عدة عوامل أنابيب. ينفّذ Angular الأنابيب من اليسار إلى اليمين.

يوضح المثال التالي دمجًا للأنابيب لعرض تاريخ موطَّن بأحرف كبيرة كلها:

```angular-html
<p>The event will occur on {{ scheduledOn | date | uppercase }}.</p>
```

### تمرير المعاملات إلى الأنابيب {#passing-parameters-to-pipes}

تقبل بعض الأنابيب معاملات (parameters) لضبط التحويل. لتحديد معامل، أتبِع اسم الأنبوب بنقطتين رأسيتين (`:`) تليهما قيمة المعامل.

على سبيل المثال، يستطيع `DatePipe` استقبال معاملات لتنسيق التاريخ بطريقة محددة.

```angular-html
<p>The event will occur at {{ scheduledOn | date: 'hh:mm' }}.</p>
```

قد تقبل بعض الأنابيب عدة معاملات. يمكنك تحديد قيم معاملات إضافية مفصولة بمحرف النقطتين (`:`).

على سبيل المثال، يمكننا أيضًا تمرير معامل ثانٍ اختياري للتحكم في المنطقة الزمنية.

```angular-html
<p>The event will occur at {{ scheduledOn | date: 'hh:mm' : 'UTC' }}.</p>
```

## كيف تعمل الأنابيب {#how-pipes-work}

من الناحية المفاهيمية، الأنابيب دوال تقبل قيمة مُدخلة وتُرجع قيمة محوَّلة.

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
1. تُمرَّر بيانات `amount` إلى الأنبوب `currency`

### أسبقية عامل الأنبوب {#pipe-operator-precedence}

لعامل الأنبوب أسبقية أدنى من العوامل الثنائية الأخرى، ومنها `+` و`-` و`*` و`/` و`%` و`&&` و`||` و`??`.

```angular-html
<!-- firstName and lastName are concatenated before the result is passed to the uppercase pipe -->
{{ firstName + lastName | uppercase }}
```

ولعامل الأنبوب أسبقية أعلى من العامل الشرطي (الثلاثي).

```angular-html
{{ (isAdmin ? 'Access granted' : 'Access denied') | uppercase }}
```

إذا كُتب التعبير نفسه دون أقواس:

<!-- prettier-ignore -->
```angular-html
{{ isAdmin ? 'Access granted' : 'Access denied' | uppercase }}
```

فسيُحلَّل بدلًا من ذلك على النحو التالي:

```angular-html
{{ isAdmin ? 'Access granted' : ('Access denied' | uppercase) }}
```

استخدم الأقواس دائمًا في تعبيراتك عندما يُحتمل أن تلتبس أسبقية العوامل.

### كشف التغييرات مع الأنابيب {#change-detection-with-pipes}

افتراضيًا، تُعدّ كل الأنابيب `pure` (نقية)، أي أنها لا تُنفَّذ إلا عندما تتغير قيمة مُدخلة أولية (مثل `String` أو `Number` أو `Boolean` أو `Symbol`) أو مرجع كائن (مثل `Array` أو `Object` أو `Function` أو `Date`). وتمنح الأنابيب النقية ميزة في الأداء، لأن Angular يستطيع تجنب استدعاء دالة التحويل إذا لم تتغير القيمة المُمرَّرة.

ونتيجة لذلك، فإن التعديلات على خصائص الكائن أو عناصر المصفوفة لا تُكتشف ما لم يُستبدل مرجع الكائن أو المصفوفة كاملًا بنسخة (instance) مختلفة. إذا أردت هذا المستوى من كشف التغييرات، فراجع [كشف التغييرات داخل المصفوفات أو الكائنات](#detecting-change-within-arrays-or-objects).

## إنشاء أنابيب مخصصة {#creating-custom-pipes}

يمكنك تعريف أنبوب مخصص بتنفيذ صنف TypeScript مع المزخرِف (decorator) `@Pipe`. يجب أن يتوفر في الأنبوب أمران:

- اسم يُحدَّد في مزخرِف الأنبوب
- دالة (method) اسمها `transform` تنفّذ تحويل القيمة.

وينبغي كذلك أن ينفّذ صنف TypeScript الواجهة `PipeTransform` لضمان مطابقته لتوقيع النوع الخاص بالأنبوب.

فيما يلي مثال لأنبوب مخصص يحوّل النصوص إلى صيغة kebab case:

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

### استخدام المزخرِف `@Pipe` {#using-the-pipe-decorator}

عند إنشاء أنبوب مخصص، استورد `Pipe` من الحزمة `@angular/core` واستخدمه مزخرِفًا لصنف TypeScript.

```angular-ts
import {Pipe} from '@angular/core';

@Pipe({
  name: 'myCustomTransformation',
})
export class MyCustomTransformationPipe {}
```

يتطلب المزخرِف `@Pipe` خاصية `name` تتحكم في كيفية استخدام الأنبوب في القالب.

### اصطلاح تسمية الأنابيب المخصصة {#naming-convention-for-custom-pipes}

يتكون اصطلاح تسمية الأنابيب المخصصة من اصطلاحين:

- `name` - يُوصى باستخدام camelCase. لا تستخدم الشرطات.
- `class name` - صيغة PascalCase من `name` مع إضافة `Pipe` في آخرها

### تنفيذ الواجهة `PipeTransform` {#implement-the-pipetransform-interface}

إضافةً إلى المزخرِف `@Pipe`، ينبغي أن تنفّذ الأنابيب المخصصة دائمًا الواجهة `PipeTransform` من `@angular/core`.

```angular-ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'myCustomTransformation',
})
export class MyCustomTransformationPipe implements PipeTransform {}
```

يضمن تنفيذ هذه الواجهة أن يكون لصنف الأنبوب البنية الصحيحة.

### تحويل قيمة الأنبوب {#transforming-the-value-of-a-pipe}

يُستدعى كل تحويل عبر الدالة `transform`، ويكون المعامل الأول فيها هو القيمة المُمرَّرة، والقيمة المُرجَعة هي القيمة المحوَّلة.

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

### إضافة معاملات إلى أنبوب مخصص {#adding-parameters-to-a-custom-pipe}

يمكنك إضافة معاملات إلى تحويلك بإضافة معاملات أخرى إلى الدالة `transform`:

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

### كشف التغييرات داخل المصفوفات أو الكائنات {#detecting-change-within-arrays-or-objects}

عندما تريد أن يكتشف أنبوب التغييرات داخل المصفوفات أو الكائنات، يجب وسمه بأنه دالة غير نقية (impure) بتمرير الراية `pure` بالقيمة `false`.

IMPORTANT: تجنّب إنشاء الأنابيب غير النقية ما لم يكن ذلك ضروريًا جدًا، إذ قد تسبب تدهورًا كبيرًا في الأداء إذا استُخدمت دون عناية.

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

كثيرًا ما يتبنى مطورو Angular اصطلاح تضمين `Impure` في `name` الأنبوب واسم الصنف، لتنبيه المطورين الآخرين إلى مشكلة الأداء المحتملة.

## استخدام منطق الأنابيب خارج القوالب {#using-pipe-logic-outside-templates}

الأنابيب عوامل قوالب مصممة لتحويل البيانات بأسلوب تصريحي في القوالب. وعندما تحتاج إلى منطق التحويل نفسه في خدمة (service) أو صنف مساعد أو أي سياق آخر غير القوالب، **تجنّب حقن صنف الأنبوب**. فالأنابيب ليست مصممة لتكون خدمات قابلة للحقن.

### استخراج المنطق من الأنابيب المخصصة {#extract-the-logic-from-custom-pipes}

عندما تنشئ أنبوبًا مخصصًا، استخرج التحويل في دالة مستقلة. واجعل دالة `transform()` في الأنبوب تفوّض العمل إلى تلك الدالة، واستورد الدالة مباشرةً في أي موضع آخر تحتاج إليها فيه.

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

### استخدام دوال التنسيق للأنابيب المدمجة {#use-formatting-functions-for-built-in-pipes}

لكل أنبوب من أنابيب Angular المدمجة المراعية للإعدادات المحلية دالة تنسيق مستقلة مقابلة مُصدَّرة من `@angular/common`. استخدم هذه الدوال بدلًا من حقن صنف الأنبوب.

| الأنبوب        | الدالة المستقلة  |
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
