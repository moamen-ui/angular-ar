# تنسيق البيانات حسب اللغة المحلية

يوفر Angular الـ [pipes](guide/templates/pipes) المدمجة لتحويل البيانات، وهي التالية.
تستخدم الـ pipes الخاصة بتحويل البيانات الـ token [`LOCALE_ID`][ApiCoreLocaleId] لتنسيق البيانات وفق قواعد كل لغة محلية (locale).

| الـ pipe لتحويل البيانات                | التفاصيل                                  |
| :-------------------------------------- | :---------------------------------------- |
| [`DatePipe`][ApiCommonDatepipe]         | ينسّق قيمة تاريخ.                         |
| [`CurrencyPipe`][ApiCommonCurrencypipe] | يحوّل عددًا إلى سلسلة نصية (string) لمبلغ بعملة. |
| [`DecimalPipe`][ApiCommonDecimalpipe]   | يحوّل عددًا إلى سلسلة نصية لعدد عشري.     |
| [`PercentPipe`][ApiCommonPercentpipe]   | يحوّل عددًا إلى سلسلة نصية لنسبة مئوية.   |

## استخدام DatePipe لعرض التاريخ الحالي {#use-datepipe-to-display-the-current-date}

لعرض التاريخ الحالي بتنسيق اللغة المحلية الحالية، استخدم الصياغة التالية لـ `DatePipe`.

```angular-html
{{ today | date }}
```

## تجاوز اللغة المحلية الحالية في CurrencyPipe {#override-current-locale-for-currencypipe}

أضف المعامل `locale` إلى الـ pipe لتجاوز القيمة الحالية للـ token `LOCALE_ID`.

لإجبار العملة على استخدام الإنجليزية الأمريكية \(`en-US`\)، استخدم الصياغة التالية لـ `CurrencyPipe`

```angular-html
{{ amount | currency: 'USD' : 'symbol' : '1.2-2' : 'en-US' }}
```

HELPFUL: اللغة المحلية المحددة لـ `CurrencyPipe` تتجاوز الـ token `LOCALE_ID` العام في تطبيقك.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/i18n/prepare" title="إعداد الـ component للترجمة"/>
</docs-pill-row>

[ApiCommonCurrencypipe]: api/common/CurrencyPipe 'CurrencyPipe | Common - API | Angular'
[ApiCommonDatepipe]: api/common/DatePipe 'DatePipe | Common - API | Angular'
[ApiCommonDecimalpipe]: api/common/DecimalPipe 'DecimalPipe | Common - API | Angular'
[ApiCommonPercentpipe]: api/common/PercentPipe 'PercentPipe | Common - API | Angular'
[ApiCoreLocaleId]: api/core/LOCALE_ID 'LOCALE_ID | Core - API | Angular'
