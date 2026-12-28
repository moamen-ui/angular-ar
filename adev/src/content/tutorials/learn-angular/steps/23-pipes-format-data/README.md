# تنسيق البيانات بالأنابيب

يمكنك الذهاب في استخدام الأنابيب (pipes) إلى أبعد من ذلك بضبطها. إذ يمكن ضبط الأنابيب بتمرير خيارات إليها.

NOTE: تعرّف على المزيد حول [تنسيق البيانات بالأنابيب في الدليل المفصّل](/guide/templates/pipes).

في هذا النشاط، ستعمل مع بعض الأنابيب ومعاملاتها.

<hr>

لتمرير معاملات إلى أنبوب، استخدم الصياغة `:` متبوعةً بقيمة المعامل. إليك مثالًا:

```angular-html
template: `{{ date | date: 'medium' }}`;
```

والناتج هو `Jun 15, 2015, 9:43:11 PM`.

حان وقت تخصيص بعض مخرجات الأنابيب:

<docs-workflow>

<docs-step title="نسّق رقمًا باستخدام `DecimalPipe` {#format-a-number-with-decimalpipe}">

في `app.ts`، حدّث القالب (template) لتضمين معامل للأنبوب `decimal`.

```angular-html {highlight:[2]}
template: ` ...
<li>Number with "decimal" {{ num | number: '3.2-2' }}</li>
`
```

NOTE: ما هذا التنسيق؟ معامل `DecimalPipe` يسمى `digitsInfo`، ويستخدم هذا المعامل الصياغة: `{minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}`

</docs-step>

<docs-step title="نسّق تاريخًا باستخدام `DatePipe` {#format-a-date-with-datepipe}">

والآن، حدّث القالب لاستخدام الأنبوب `date`.

```angular-html {highlight:[2]}
template: ` ...
<li>Date with "date" {{ birthday | date: 'medium' }}</li>
`
```

ولمزيد من المتعة، جرّب معاملات مختلفة للأنبوب `date`. يمكنك العثور على مزيد من المعلومات في [توثيق Angular](guide/templates/pipes).

</docs-step>

<docs-step title="نسّق عملة باستخدام `CurrencyPipe` {#format-a-currency-with-currencypipe}">

في مهمتك الأخيرة، حدّث القالب لاستخدام الأنبوب `currency`.

```angular-html {highlight:[2]}
template: ` ...
<li>Currency with "currency" {{ cost | currency }}</li>
`
```

يمكنك أيضًا تجربة معاملات مختلفة للأنبوب `currency`. يمكنك العثور على مزيد من المعلومات في [توثيق Angular](guide/templates/pipes).

</docs-step>

</docs-workflow>

عمل رائع مع الأنابيب. لقد أحرزت تقدمًا كبيرًا حتى الآن.

هناك المزيد من الأنابيب المدمجة التي يمكنك استخدامها في تطبيقاتك. يمكنك العثور على القائمة في [توثيق Angular](guide/templates/pipes).

وفي حال لم تلبِّ الأنابيب المدمجة احتياجاتك، يمكنك أيضًا إنشاء أنبوب مخصص. اطّلع على الدرس التالي لمعرفة المزيد.
