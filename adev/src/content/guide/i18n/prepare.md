# إعداد الـ component للترجمة

لإعداد مشروعك للترجمة، نفّذ الإجراءات التالية.

- استخدم السمة `i18n` لتعليم النص في الـ component templates
- استخدم السمة `i18n-` لتعليم السلاسل النصية (string) في السمات (attribute) داخل الـ component templates
- استخدم سلسلة الرسالة الموسومة `$localize` لتعليم السلاسل النصية في شيفرة الـ component

## تعليم النص في الـ component template {#mark-text-in-component-template}

في الـ component template، يكون الـ i18n metadata هو قيمة السمة `i18n`.

```html
<element i18n="{i18n_metadata}">{string_to_translate}</element>
```

استخدم السمة `i18n` لتعليم رسالة نصية ثابتة (static) في الـ component templates كي تُترجم.
ضعها على كل وسم عنصر (element) يحتوي على نص ثابت تريد ترجمته.

HELPFUL: السمة `i18n` سمة (attribute) مخصصة تتعرف عليها أدوات Angular ومصرِّفاتها (compiler).

### مثال `i18n` {#i18n-example}

يعرض وسم `<h1>` التالي تحية بسيطة باللغة الإنجليزية، "Hello i18n!".

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="greeting"/>

لتعليم التحية كي تُترجم، أضف السمة `i18n` إلى وسم `<h1>`.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-attribute"/>

### استخدام عبارة شرطية مع `i18n` {#using-conditional-statement-with-i18n}

سيعرض وسم `<div>` التالي النص المترجم ضمن `div` و`aria-label` بناءً على حالة (state) التبديل

<docs-code-multifile>
    <docs-code header="app.component.html" path="adev/src/content/examples/i18n/src/app/app.component.html"  region="i18n-conditional"/>
    <docs-code header="app.component.ts" path="adev/src/content/examples/i18n/src/app/app.component.ts" visibleLines="[[13,18],[32,34]]"/>
</docs-code-multifile>

### ترجمة نص مضمَّن دون عنصر HTML {#translate-inline-text-without-html-element}

استخدم العنصر `<ng-container>` لربط سلوك ترجمة بنص محدد دون تغيير طريقة عرض النص.

HELPFUL: ينشئ كل عنصر HTML (element) عنصر DOM جديدًا.
لتجنب إنشاء عنصر DOM جديد، غلّف النص في عنصر `<ng-container>`.
يبيّن المثال التالي العنصر `<ng-container>` وقد تحوّل إلى تعليق HTML لا يُعرض.

<docs-code path="adev/src/content/examples/i18n/src/app/app.component.html" region="i18n-ng-container"/>

### تسمية الـ interpolation placeholder {#name-the-interpolation-placeholder}

يولّد Angular افتراضيًا اسمًا لـ placeholder لكل interpolation في الرسالة المترجمة. ولمنحه اسمًا ذا معنى يساعد المترجمين على فهم السياق، أضف تعليق `//i18n(ph="name")` داخل الـ interpolation.

```html
<element i18n>{{ expression //i18n(ph="placeholder_name") }}</element>
```

على سبيل المثال:

```html
<p i18n>Hello, {{ username //i18n(ph="name") }}!</p>
```

وهذا يقابل في الـ template تسمية placeholder في شيفرة الـ component باستخدام [`$localize`][ApiLocalizeInitLocalize]:

```ts
$localize`Hello, ${username}:name:!`;
```

## تعليم سمات العناصر للترجمة {#mark-element-attributes-for-translations}

في الـ component template، يكون الـ i18n metadata هو قيمة السمة `i18n-{attribute_name}`.

```html
<element i18n-{attribute_name}="{i18n_metadata}" {attribute_name}="{attribute_value}" />
```

تتضمن سمات (attribute) عناصر (element) HTML نصًا ينبغي ترجمته مع بقية النص المعروض في الـ component template.

استخدم `i18n-{attribute_name}` مع أي سمة في أي عنصر، واستبدل `{attribute_name}` باسم السمة.
استخدم الصياغة (syntax) التالية لتعيين معنى ووصف ومعرّف مخصص.

```html
i18n-{attribute_name}="{meaning}|{description}@@{id}"
```

### مثال `i18n-title` {#i18n-title-example}

لترجمة عنوان صورة، راجع هذا المثال.
يعرض المثال التالي صورة ذات سمة `title`.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-title"/>

لتعليم سمة (attribute) العنوان للترجمة، نفّذ الإجراء التالي.

أضف السمة `i18n-title`

يبيّن المثال التالي كيفية تعليم السمة `title` في وسم `img` بإضافة `i18n-title`.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/src/app/app.component.html" region="i18n-title-translate"/>

## تعليم النص في شيفرة الـ component {#mark-text-in-component-code}

في شيفرة الـ component، يُحاط النص المصدر للترجمة والـ metadata الخاص به بعلامتي الاقتباس المائلة (backtick) \(<code>&#96;</code>\).

استخدم سلسلة الرسالة الموسومة [`$localize`][ApiLocalizeInitLocalize] لتعليم سلسلة نصية (string) في شيفرتك كي تُترجم.

```ts
$localize`string_to_translate`;
```

يُحاط الـ i18n metadata بنقطتين رأسيتين \(`:`\) ويسبق النص المصدر للترجمة.

```ts
$localize`:{i18n_metadata}:string_to_translate`;
```

### تضمين نص يحتوي على interpolation {#include-interpolated-text}

ضمّن [الـ interpolations](guide/templates/binding#render-dynamic-text-with-text-interpolation) في سلسلة رسالة موسومة بـ [`$localize`][ApiLocalizeInitLocalize].

```ts
$localize`string_to_translate ${variable_name}`;
```

### تسمية الـ interpolation placeholder {#name-the-interpolation-placeholder-in-code}

```ts
$localize`string_to_translate ${variable_name}:placeholder_name:`;
```

### الصياغة الشرطية للترجمات {#conditional-syntax-for-translations}

```ts
return this.show ? $localize`Show Tabs` : $localize`Hide tabs`;
```

## الـ i18n metadata للترجمة {#i18n-metadata-for-translation}

```html
{meaning}|{description}@@{custom_id}
```

توفر المعاملات (parameter) التالية سياقًا ومعلومات إضافية لتقليل الالتباس لدى المترجم.

| معامل الـ metadata     | التفاصيل                                  |
| :--------------------- | :---------------------------------------- |
| المعرّف المخصص         | توفير معرّف مخصص                          |
| الوصف                  | توفير معلومات أو سياق إضافي               |
| المعنى                 | توفير معنى النص أو قصده ضمن السياق المحدد |

لمزيد من المعلومات عن المعرّفات المخصصة، راجع [إدارة النص المعلَّم بمعرّفات مخصصة][GuideI18nOptionalManageMarkedText].

### إضافة أوصاف ومعانٍ مفيدة {#add-helpful-descriptions-and-meanings}

لترجمة رسالة نصية بدقة، وفّر للمترجم معلومات أو سياقًا إضافيًا.

أضف _وصفًا_ للرسالة النصية بوصفه قيمة السمة `i18n` أو سلسلة الرسالة الموسومة [`$localize`][ApiLocalizeInitLocalize].

يبيّن المثال التالي قيمة السمة `i18n`.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-attribute-desc"/>

يبيّن المثال التالي قيمة سلسلة الرسالة الموسومة [`$localize`][ApiLocalizeInitLocalize] مع وصف.

```ts
$localize`:An introduction header for this sample:Hello i18n!`;
```

قد يحتاج المترجم أيضًا إلى معرفة معنى الرسالة النصية أو قصدها ضمن سياق التطبيق المحدد هذا، كي يترجمها بالطريقة نفسها التي يُترجم بها أي نص آخر له المعنى نفسه.
ابدأ قيمة السمة `i18n` بـ _المعنى_ وافصله عن _الوصف_ بالحرف `|`: `{meaning}|{description}`.

#### مثال `h1` {#h1-example}

على سبيل المثال، قد ترغب في تحديد أن وسم `<h1>` ترويسة للموقع تحتاج إلى ترجمتها بالطريقة نفسها، سواء استُخدمت ترويسةً أو أُشير إليها في قسم آخر من النص.

يبيّن المثال التالي كيفية تحديد أن وسم `<h1>` يجب أن يُترجم بوصفه ترويسة أو مشارًا إليه في موضع آخر.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-attribute-meaning"/>

والنتيجة أن أي نص معلَّم بـ `site header` بوصفه _المعنى_ يُترجم بالطريقة نفسها تمامًا.

يبيّن مثال الشيفرة التالي قيمة سلسلة الرسالة الموسومة [`$localize`][ApiLocalizeInitLocalize] مع معنى ووصف.

```ts
$localize`:site header|An introduction header for this sample:Hello i18n!`;
```

<docs-callout title="كيف تتحكم المعاني في استخراج النص ودمجه">

تولّد أداة الاستخراج في Angular قيدًا لوحدة ترجمة (translation unit) لكل سمة `i18n` في الـ template.
وتعيّن أداة الاستخراج في Angular لكل وحدة ترجمة معرّفًا فريدًا بناءً على نصها المصدر و _معناها_. أما _الوصف_ فلا يؤثر في المعرّف.

HELPFUL: لمزيد من المعلومات عن أداة الاستخراج في Angular، راجع [العمل مع ملفات الترجمة](guide/i18n/translation-files).

تُستخرج عناصر (element) النص المتطابقة ذات _المعاني_ المختلفة بمعرّفات مختلفة.
على سبيل المثال، إذا استُخدمت كلمة "right" بالتعريفين التاليين في موضعين مختلفين، فإنها تُترجم بطريقتين مختلفتين وتُدمج مجددًا في التطبيق بوصفها قيود ترجمة مختلفة.

- `correct` كما في "you are right"
- `direction` كما في "turn right"

أما إذا استوفت عناصر النص المتطابقة الشرطين التاليين، فإنها تُستخرج مرة واحدة فقط وتستخدم المعرّف نفسه.

- المعنى أو التعريف نفسه
- أوصاف مختلفة

ويُدمج قيد الترجمة الواحد هذا مجددًا في التطبيق أينما ظهرت عناصر النص نفسها.

</docs-callout>

## تعبيرات ICU {#icu-expressions}

تساعدك تعبيرات (expression) ICU على تعليم نص بديل في الـ component templates لتلبية شروط معينة.
يتضمن تعبير ICU خاصية (property) في الـ component، وعبارة ICU، وعبارات (statement) الحالات محاطةً بقوس معقوف مفتوح \(`{`\) وقوس معقوف مغلق \(`}`\).

```html
{ component_property, icu_clause, case_statements }
```

تحدد خاصية الـ component المتغير (variable).
وتحدد عبارة ICU نوع النص الشرطي.

| عبارة ICU                                                            | التفاصيل                                                        |
| :------------------------------------------------------------------- | :-------------------------------------------------------------- |
| [`plural`][GuideI18nCommonPrepareMarkPlurals]                        | تعليم استخدام صيغ الجمع العددية                                 |
| [`select`][GuideI18nCommonPrepareMarkAlternatesAndNestedExpressions] | تعليم خيارات النص البديل بناءً على قيم السلاسل النصية التي تحددها |

لتبسيط الترجمة، استخدم عبارات International Components for Unicode \(عبارات ICU\) مع التعبيرات النمطية.

HELPFUL: تلتزم عبارات ICU بـ [تنسيق رسائل ICU][GithubUnicodeOrgIcuUserguideFormatParseMessages] المحدد في [قواعد صيغ الجمع في CLDR][UnicodeCldrIndexCldrSpecPluralRules].

### تعليم صيغ الجمع {#mark-plurals}

للغات المختلفة قواعد جمع مختلفة تزيد من صعوبة الترجمة.
ولأن اللغات المحلية (locales) الأخرى تعبّر عن العدد بطرق مختلفة، فقد تحتاج إلى تعيين فئات جمع لا تتوافق مع الإنجليزية.
استخدم العبارة `plural` لتعليم التعبيرات (expression) التي قد لا يكون لها معنى إذا تُرجمت كلمة بكلمة.

```html
{ component_property, plural, pluralization_categories }
```

بعد فئة الجمع، أدخل النص الافتراضي \(بالإنجليزية\) محاطًا بقوس معقوف مفتوح \(`{`\) وقوس معقوف مغلق \(`}`\).

```html
pluralization_category { }
```

فئات الجمع التالية متاحة للغة الإنجليزية، وقد تتغير حسب اللغة المحلية.

| فئة الجمع | التفاصيل            | مثال                       |
| :-------- | :------------------ | :------------------------- |
| `zero`    | الكمية صفر          | `=0 { }` <br /> `zero { }` |
| `one`     | الكمية 1            | `=1 { }` <br /> `one { }`  |
| `two`     | الكمية 2            | `=2 { }` <br /> `two { }`  |
| `few`     | الكمية 2 أو أكثر    | `few { }`                  |
| `many`    | الكمية عدد كبير     | `many { }`                 |
| `other`   | الكمية الافتراضية   | `other { }`                |

إذا لم تتطابق أي من فئات الجمع، يستخدم Angular الفئة `other` لمطابقة البديل القياسي للفئة المفقودة.

```html
other { default_quantity }
```

HELPFUL: لمزيد من المعلومات عن فئات الجمع، راجع [اختيار أسماء فئات الجمع][UnicodeCldrIndexCldrSpecPluralRulesTocChoosingPluralCategoryNames] في [CLDR - مستودع بيانات اللغات المحلية المشترك في Unicode][UnicodeCldrMain].

<docs-callout title="خلفية: قد لا تدعم اللغات المحلية بعض فئات الجمع">

لا تدعم لغات محلية كثيرة بعض فئات الجمع.
تستخدم اللغة المحلية الافتراضية \(`en-US`\) دالة `plural()` بسيطة جدًا لا تدعم فئة الجمع `few`.
ومن اللغات المحلية الأخرى ذات دالة `plural()` البسيطة `es`.
يبيّن مثال الشيفرة التالي دالة [`plural()` في en-US][GithubAngularAngularBlobEcffc3557fe1bff9718c01277498e877ca44588dPackagesCoreSrcI18nLocaleEnTsL14L18].

<docs-code path="adev/src/content/examples/i18n/doc-files/locale_plural_function.ts" class="no-box" hideCopy/>

لا تُرجع الدالة `plural()` إلا 1 \(`one`\) أو 5 \(`other`\).
أما الفئة `few` فلا تتطابق أبدًا.

</docs-callout>

#### مثال `minutes` {#minutes-example}

إذا أردت عرض العبارة التالية بالإنجليزية، حيث `x` عدد.

<!--todo: replace output docs-code with screen capture image --->

```html
updated x minutes ago
```

وتريد أيضًا عرض العبارات التالية بناءً على قيمة العدد `x`.

<!--todo: replace output docs-code with screen capture image --->

```html
updated just now
```

<!--todo: replace output docs-code with screen capture image --->

```html
updated one minute ago
```

استخدم ترميز HTML و[الـ interpolations](guide/templates/binding#render-dynamic-text-with-text-interpolation).
يبيّن مثال الشيفرة التالي كيفية استخدام العبارة `plural` للتعبير عن الحالات الثلاث السابقة في عنصر `<span>`.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/src/app/app.component.html" region="i18n-plural"/>

راجع التفاصيل التالية في مثال الشيفرة السابق.

| المعاملات                         | التفاصيل                                                                                                  |
| :-------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `minutes`                         | يحدد المعامل الأول أن خاصية الـ component هي `minutes`، وهي تحدد عدد الدقائق.                                   |
| `plural`                          | يحدد المعامل الثاني أن عبارة ICU هي `plural`.                                                             |
| `=0 {just now}`                   | عندما يكون عدد الدقائق صفرًا، تكون فئة الجمع `=0`. والقيمة هي `just now`.                                 |
| `=1 {one minute}`                 | عندما تكون الدقيقة واحدة، تكون فئة الجمع `=1`. والقيمة هي `one minute`.                                   |
| `other {{{minutes}} minutes ago}` | لأي عدد لا يتطابق مع غيره، تكون فئة الجمع الافتراضية `other`. والقيمة هي `{{minutes}} minutes ago`.       |

`{{minutes}}` هو [interpolation](guide/templates/binding#render-dynamic-text-with-text-interpolation).

### تعليم البدائل والتعبيرات المتداخلة {#mark-alternates-and-nested-expressions}

تعلّم العبارة `select` خيارات النص البديل بناءً على قيم السلاسل النصية (string) التي تحددها.

```html
{ component_property, select, selection_categories }
```

ترجم جميع البدائل لعرض النص البديل بناءً على قيمة متغير (variable).

بعد فئة الاختيار، أدخل النص \(بالإنجليزية\) محاطًا بقوس معقوف مفتوح \(`{`\) وقوس معقوف مغلق \(`}`\).

```html
selection_category { text }
```

للغات المحلية المختلفة تراكيب نحوية مختلفة تزيد من صعوبة الترجمة.
استخدم ترميز HTML.
إذا لم تتطابق أي من فئات الاختيار، يستخدم Angular الفئة `other` لمطابقة البديل القياسي للفئة المفقودة.

```html
other { default_value }
```

#### مثال `gender` {#gender-example}

إذا أردت عرض العبارة التالية بالإنجليزية.

<!--todo: replace output docs-code with screen capture image --->

```html
The author is other
```

وتريد أيضًا عرض العبارات التالية بناءً على الخاصية `gender` في الـ component.

<!--todo: replace output docs-code with screen capture image --->

```html
The author is female
```

<!--todo: replace output docs-code with screen capture image --->

```html
The author is male
```

يبيّن مثال الشيفرة التالي كيفية ربط الخاصية `gender` في الـ component واستخدام العبارة `select` للتعبير عن الحالات الثلاث السابقة في عنصر `<span>`.

تربط الخاصية `gender` المُخرجات بكل من قيم السلاسل النصية (string) التالية.

| القيمة | القيمة بالإنجليزية |
| :----- | :----------------- |
| female | `female`           |
| male   | `male`             |
| other  | `other`            |

تربط العبارة `select` القيم بالترجمات المناسبة.
يبيّن مثال الشيفرة التالي الخاصية `gender` مستخدمةً مع العبارة select.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/src/app/app.component.html" region="i18n-select"/>

#### مثال `gender` و`minutes` {#gender-and-minutes-example}

ادمج عبارات مختلفة معًا، مثل العبارتين `plural` و`select`.
يبيّن مثال الشيفرة التالي عبارات متداخلة (nested) مبنية على مثالَي `gender` و`minutes`.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/src/app/app.component.html" region="i18n-nested"/>

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/i18n/translation-files" title="العمل مع ملفات الترجمة"/>
</docs-pill-row>

[ApiLocalizeInitLocalize]: api/localize/init/$localize '$localize | init - localize - API  | Angular'
[GuideI18nCommonPrepareMarkAlternatesAndNestedExpressions]: guide/i18n/prepare#mark-alternates-and-nested-expressions 'Mark alternates and nested expressions - Prepare templates for translation | Angular'
[GuideI18nCommonPrepareMarkPlurals]: guide/i18n/prepare#mark-plurals 'Mark plurals - Prepare component for translation | Angular'
[GuideI18nOptionalManageMarkedText]: guide/i18n/manage-marked-text 'Manage marked text with custom IDs | Angular'
[GithubAngularAngularBlobEcffc3557fe1bff9718c01277498e877ca44588dPackagesCoreSrcI18nLocaleEnTsL14L18]: https://github.com/angular/angular/blob/ecffc3557fe1bff9718c01277498e877ca44588d/packages/core/src/i18n/locale_en.ts#L14-L18 'Line 14 to 18 - angular/packages/core/src/i18n/locale_en.ts | angular/angular | GitHub'
[GithubUnicodeOrgIcuUserguideFormatParseMessages]: https://unicode-org.github.io/icu/userguide/format_parse/messages 'ICU Message Format - ICU Documentation | Unicode | GitHub'
[UnicodeCldrMain]: https://cldr.unicode.org 'Unicode CLDR Project'
[UnicodeCldrIndexCldrSpecPluralRules]: https://cldr.unicode.org/index/cldr-spec/plural-rules 'Plural Rules | CLDR - Unicode Common Locale Data Repository | Unicode'
[UnicodeCldrIndexCldrSpecPluralRulesTocChoosingPluralCategoryNames]: https://cldr.unicode.org/index/cldr-spec/plural-rules#TOC-Choosing-Plural-Category-Names 'Choosing Plural Category Names - Plural Rules | CLDR - Unicode Common Locale Data Repository | Unicode'
