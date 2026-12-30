# تنسيق البيانات بالـ pipes

يمكنك الذهاب في استخدام الـ pipes إلى أبعد من ذلك بضبطها. إذ يمكن ضبط الـ pipes بتمرير خيارات إليها.

NOTE: تعرّف على المزيد حول [تنسيق البيانات بالـ pipes في الدليل المفصّل](/guide/templates/pipes).

في هذا النشاط، ستعمل مع بعض الـ pipes ومع معاملات (parameter) الـ pipe.

<hr>

لتمرير معاملات إلى pipe، استخدم الصياغة (syntax) `:` متبوعةً بقيمة المعامل. إليك مثالًا:

```angular-html
template: `{{ date | date: 'medium' }}`;
```

والناتج هو `Jun 15, 2015, 9:43:11 PM`.

حان وقت تخصيص بعض مخرجات الـ pipes:

<docs-workflow>

<docs-step title="نسّق رقمًا باستخدام `DecimalPipe` {#format-a-number-with-decimalpipe}">

في `app.ts`، حدّث الـ template لتضمين معامل للـ pipe `decimal`.

```angular-html {highlight:[2]}
template: ` ...
<li>Number with "decimal" {{ num | number: '3.2-2' }}</li>
`
```

NOTE: ما هذا التنسيق؟ معامل `DecimalPipe` يسمى `digitsInfo`، ويستخدم هذا المعامل الصياغة: `{minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}`

</docs-step>

<docs-step title="نسّق تاريخًا باستخدام `DatePipe` {#format-a-date-with-datepipe}">

والآن، حدّث الـ template لاستخدام الـ pipe `date`.

```angular-html {highlight:[2]}
template: ` ...
<li>Date with "date" {{ birthday | date: 'medium' }}</li>
`
```

ولمزيد من المتعة، جرّب معاملات مختلفة للـ pipe `date`. يمكنك العثور على مزيد من المعلومات في [توثيق Angular](guide/templates/pipes).

</docs-step>

<docs-step title="نسّق عملة باستخدام `CurrencyPipe` {#format-a-currency-with-currencypipe}">

في مهمتك الأخيرة، حدّث الـ template لاستخدام الـ pipe `currency`.

```angular-html {highlight:[2]}
template: ` ...
<li>Currency with "currency" {{ cost | currency }}</li>
`
```

يمكنك أيضًا تجربة معاملات مختلفة للـ pipe `currency`. يمكنك العثور على مزيد من المعلومات في [توثيق Angular](guide/templates/pipes).

</docs-step>

</docs-workflow>

عمل رائع مع الـ pipes. لقد أحرزت تقدمًا كبيرًا حتى الآن.

هناك المزيد من الـ pipes المدمجة التي يمكنك استخدامها في تطبيقاتك. يمكنك العثور على القائمة في [توثيق Angular](guide/templates/pipes).

وفي حال لم تلبِّ الـ pipes المدمجة احتياجاتك، يمكنك أيضًا إنشاء pipe مخصص. اطّلع على الدرس التالي لمعرفة المزيد.
