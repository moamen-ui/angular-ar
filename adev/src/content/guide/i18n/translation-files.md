# العمل مع ملفات الترجمة

بعد أن تُعدّ الـ component للترجمة، استخدم الأمر [`extract-i18n`][CliExtractI18n] في [Angular CLI][CliMain] لاستخراج النص المعلَّم في الـ component إلى ملف _اللغة المصدر_.

يشمل النص المعلَّم النص المعلَّم بـ `i18n`، والسمات (attribute) المعلَّمة بـ `i18n-`_attribute_، والنص الموسوم بـ `$localize` كما هو موضح في [إعداد الـ component للترجمة][GuideI18nCommonPrepare].

أكمل الخطوات التالية لإنشاء ملفات الترجمة لمشروعك وتحديثها.

1. [استخرج ملف اللغة المصدر][GuideI18nCommonTranslationFilesExtractTheSourceLanguageFile].
   1. اختياريًا، غيّر الموقع والتنسيق والاسم.
1. انسخ ملف اللغة المصدر من أجل [إنشاء ملف ترجمة لكل لغة][GuideI18nCommonTranslationFilesCreateATranslationFileForEachLanguage].
1. [ترجم كل ملف ترجمة][GuideI18nCommonTranslationFilesTranslateEachTranslationFile].
1. ترجم صيغ الجمع والتعبيرات (expression) البديلة بشكل منفصل.
   1. [ترجم صيغ الجمع][GuideI18nCommonTranslationFilesTranslatePlurals].
   1. [ترجم التعبيرات البديلة][GuideI18nCommonTranslationFilesTranslateAlternateExpressions].
   1. [ترجم التعبيرات المتداخلة][GuideI18nCommonTranslationFilesTranslateNestedExpressions].

## استخراج ملف اللغة المصدر {#extract-the-source-language-file}

لاستخراج ملف اللغة المصدر، نفّذ الإجراءات التالية.

1. افتح نافذة طرفية.
1. انتقل إلى المجلد الجذر لمشروعك.
1. شغّل أمر CLI التالي.

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="extract-i18n-default"/>

ينشئ الأمر `extract-i18n` ملف لغة مصدر باسم `messages.xlf` في المجلد الجذر لمشروعك.
لمزيد من المعلومات عن تنسيق ملفات تبادل التوطين المبني على XML (XML Localization Interchange File Format) \(XLIFF، الإصدار 1.2\)، راجع [XLIFF][WikipediaWikiXliff].

استخدم خيارات الأمر [`extract-i18n`][CliExtractI18n] التالية لتغيير موقع ملف اللغة المصدر وتنسيقه واسمه.

| خيار الأمر      | التفاصيل                  |
| :-------------- | :------------------------ |
| `--format`      | تعيين تنسيق الملف الناتج  |
| `--out-file`    | تعيين اسم الملف الناتج    |
| `--output-path` | تعيين مسار مجلد المخرجات  |

### تغيير موقع ملف اللغة المصدر {#change-the-source-language-file-location}

لإنشاء ملف في المجلد `src/locale`، حدد مسار المخرجات بوصفه خيارًا.

#### مثال `extract-i18n --output-path` {#extract-i18n---output-path-example}

يحدد المثال التالي مسار المخرجات بوصفه خيارًا.

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="extract-i18n-output-path"/>

### تغيير تنسيق ملف اللغة المصدر {#change-the-source-language-file-format}

ينشئ الأمر `extract-i18n` الملفات بتنسيقات الترجمة التالية.

| تنسيق الترجمة | التفاصيل                                                                                                         | امتداد الملف      |
| :------------ | :--------------------------------------------------------------------------------------------------------------- | :---------------- |
| ARB           | [Application Resource Bundle][GithubGoogleAppResourceBundleWikiApplicationresourcebundlespecification]           | `.arb`            |
| JSON          | [JavaScript Object Notation][JsonMain]                                                                           | `.json`           |
| XLIFF 1.2     | [تنسيق ملفات تبادل التوطين المبني على XML، الإصدار 1.2][OasisOpenDocsXliffXliffCoreXliffCoreHtml]                | `.xlf`            |
| XLIFF 2       | [تنسيق ملفات تبادل التوطين المبني على XML، الإصدار 2][OasisOpenDocsXliffXliffCoreV20Cos01XliffCoreV20Cose01Html] | `.xlf`            |
| XMB           | [XML Message Bundle][UnicodeCldrDevelopmentDevelopmentProcessDesignProposalsXmb]                                 | `.xmb` \(`.xtb`\) |

حدد تنسيق الترجمة صراحةً بخيار الأمر `--format`.

HELPFUL: يولّد تنسيق XMB ملفات لغة مصدر بامتداد `.xmb`، لكنه يستخدم ملفات ترجمة بامتداد `.xtb`.

#### مثال `extract-i18n --format` {#extract-i18n---format-example}

يوضح المثال التالي عدة تنسيقات للترجمة.

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="extract-i18n-formats"/>

### تغيير اسم ملف اللغة المصدر {#change-the-source-language-file-name}

لتغيير اسم ملف اللغة المصدر الذي تولّده أداة الاستخراج، استخدم خيار الأمر `--out-file`.

#### مثال `extract-i18n --out-file` {#extract-i18n---out-file-example}

يوضح المثال التالي تسمية الملف الناتج.

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="extract-i18n-out-file"/>

## إنشاء ملف ترجمة لكل لغة {#create-a-translation-file-for-each-language}

لإنشاء ملف ترجمة للغة محلية (locale) أو للغة، نفّذ الإجراءات التالية.

1. [استخرج ملف اللغة المصدر][GuideI18nCommonTranslationFilesExtractTheSourceLanguageFile].
1. أنشئ نسخة من ملف اللغة المصدر لإنشاء ملف _ترجمة_ لكل لغة.
1. أعد تسمية ملف _الترجمة_ لإضافة اللغة المحلية.

   ```file {hideCopy}

   messages.xlf --> messages.{locale}.xlf

   ```

1. أنشئ مجلدًا جديدًا في جذر مشروعك باسم `locale`.

   ```file {hideCopy}

   src/locale

   ```

1. انقل ملف _الترجمة_ إلى المجلد الجديد.
1. أرسل ملف _الترجمة_ إلى المترجم.
1. كرر الخطوات أعلاه لكل لغة تريد إضافتها إلى تطبيقك.

### مثال `extract-i18n` للغة الفرنسية {#extract-i18n-example-for-french}

على سبيل المثال، لإنشاء ملف ترجمة فرنسي، نفّذ الإجراءات التالية.

1. شغّل الأمر `extract-i18n`.
1. أنشئ نسخة من ملف اللغة المصدر `messages.xlf`.
1. أعد تسمية النسخة إلى `messages.fr.xlf` من أجل الترجمة إلى اللغة الفرنسية \(`fr`\).
1. انقل ملف الترجمة `fr` إلى المجلد `src/locale`.
1. أرسل ملف الترجمة `fr` إلى المترجم.

## ترجمة كل ملف ترجمة {#translate-each-translation-file}

ما لم تكن تتقن اللغة ولديك الوقت لتحرير الترجمات، فالأرجح أنك ستكمل الخطوات التالية.

1. أرسل كل ملف ترجمة إلى مترجم.
1. يستخدم المترجم محرر ملفات XLIFF لإتمام الإجراءات التالية.
   1. إنشاء الترجمة.
   1. تحرير الترجمة.

### مثال على عملية الترجمة للغة الفرنسية {#translation-process-example-for-french}

لتوضيح العملية، راجع ملف `messages.fr.xlf` في [تطبيق المثال للتدويل في Angular][GuideI18nExample]. يتضمن [تطبيق المثال للتدويل في Angular][GuideI18nExample] ترجمة فرنسية يمكنك تحريرها دون محرر XLIFF خاص ودون معرفة بالفرنسية.

تصف الإجراءات التالية عملية الترجمة إلى الفرنسية.

1. افتح `messages.fr.xlf` وابحث عن أول عنصر `<trans-unit>`.
   هذه _وحدة ترجمة (translation unit)_، وتُعرف أيضًا باسم _العقدة النصية (text node)_، وهي تمثل ترجمة وسم تحية `<h1>` الذي علّمته سابقًا بالسمة `i18n`.

   <docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translated-hello-before"/>

   الجزء `id="introductionHeader"` هو [معرّف مخصص][GuideI18nOptionalManageMarkedText]، لكن دون البادئة `@@` المطلوبة في HTML المصدر.

1. انسخ العنصر `<source>... </source>` في العقدة النصية، وأعد تسمية النسخة إلى `target`، ثم استبدل محتواها بالنص الفرنسي.

   <docs-code header="src/locale/messages.fr.xlf (<trans-unit>, after translation)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translated-hello"/>

   في الترجمات الأكثر تعقيدًا، تساعدك المعلومات والسياق الموجودان في [عنصرَي (element) الوصف والمعنى][GuideI18nCommonPrepareAddHelpfulDescriptionsAndMeanings] على اختيار الكلمات المناسبة للترجمة.

1. ترجم العقد النصية الأخرى.
   يعرض المثال التالي طريقة الترجمة.

   <docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translated-other-nodes"/>

IMPORTANT: لا تغيّر معرّفات وحدات الترجمة.
يولّد Angular كل سمة `id`، وهي تعتمد على محتوى نص الـ component والمعنى المعيَّن له.

إذا غيّرت النص أو المعنى، فإن السمة `id` تتغير.
للمزيد عن إدارة تحديثات النصوص والمعرّفات، راجع [المعرّفات المخصصة][GuideI18nOptionalManageMarkedText].

## ترجمة صيغ الجمع {#translate-plurals}

أضف حالات الجمع أو احذفها حسب حاجة كل لغة.

HELPFUL: لمعرفة قواعد الجمع في اللغات، راجع [قواعد الجمع في CLDR][GithubUnicodeOrgCldrStagingChartsLatestSupplementalLanguagePluralRulesHtml].

### مثال `plural` لـ `minute` {#minute-plural-example}

لترجمة `plural`، ترجم قيم المطابقة في تنسيق ICU.

- `just now`
- `one minute ago`
- `<x id="INTERPOLATION" equiv-text="{{minutes}}"/> minutes ago`

يعرض المثال التالي طريقة الترجمة.

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translated-plural"/>

## ترجمة التعبيرات البديلة {#translate-alternate-expressions}

يستخرج Angular أيضًا تعبيرات `select` البديلة من نوع ICU بوصفها وحدات ترجمة منفصلة.

### مثال `select` لـ `gender` {#gender-select-example}

يعرض المثال التالي تعبير (expression) ICU من نوع `select` في الـ component template.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/src/app/app.component.html" region="i18n-select"/>

في هذا المثال، يستخرج Angular التعبير إلى وحدتَي ترجمة.
تحتوي الأولى على النص الواقع خارج العبارة `select`، وتستخدم placeholder للعبارة `select` \(`<x id="ICU">`\):

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translate-select-1"/>

IMPORTANT: عند ترجمة النص، انقل الـ placeholder إذا لزم الأمر، لكن لا تحذفه.
إذا حذفت الـ placeholder، فسيُزال تعبير ICU من تطبيقك المترجم.

يعرض المثال التالي وحدة الترجمة الثانية التي تحتوي على العبارة `select`.

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translate-select-2"/>

يعرض المثال التالي وحدتَي الترجمة بعد اكتمال الترجمة.

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translated-select"/>

## ترجمة التعبيرات المتداخلة {#translate-nested-expressions}

يعامل Angular التعبير المتداخل (nested expression) بالطريقة نفسها التي يعامل بها التعبير البديل.
يستخرج Angular التعبير إلى وحدتَي ترجمة.

### مثال `plural` المتداخل {#nested-plural-example}

يعرض المثال التالي وحدة الترجمة الأولى التي تحتوي على النص الواقع خارج التعبير المتداخل (nested expression).

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translate-nested-1"/>

يعرض المثال التالي وحدة الترجمة الثانية التي تحتوي على التعبير المتداخل كاملًا.

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translate-nested-2"/>

يعرض المثال التالي وحدتَي الترجمة بعد ترجمتهما.

<docs-code header="src/locale/messages.fr.xlf (<trans-unit>)" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="translate-nested"/>

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/i18n/merge" title="دمج الترجمات في التطبيق"/>
</docs-pill-row>

[CliMain]: cli 'CLI Overview and Command Reference | Angular'
[CliExtractI18n]: cli/extract-i18n 'ng extract-i18n | CLI | Angular'
[GuideI18nCommonPrepare]: guide/i18n/prepare 'Prepare component for translation | Angular'
[GuideI18nCommonPrepareAddHelpfulDescriptionsAndMeanings]: guide/i18n/prepare#add-helpful-descriptions-and-meanings 'Add helpful descriptions and meanings - Prepare component for translation | Angular'
[GuideI18nCommonTranslationFilesCreateATranslationFileForEachLanguage]: guide/i18n/translation-files#create-a-translation-file-for-each-language 'Create a translation file for each language - Work with translation files | Angular'
[GuideI18nCommonTranslationFilesExtractTheSourceLanguageFile]: guide/i18n/translation-files#extract-the-source-language-file 'Extract the source language file - Work with translation files | Angular'
[GuideI18nCommonTranslationFilesTranslateAlternateExpressions]: guide/i18n/translation-files#translate-alternate-expressions 'Translate alternate expressions - Work with translation files | Angular'
[GuideI18nCommonTranslationFilesTranslateEachTranslationFile]: guide/i18n/translation-files#translate-each-translation-file 'Translate each translation file - Work with translation files | Angular'
[GuideI18nCommonTranslationFilesTranslateNestedExpressions]: guide/i18n/translation-files#translate-nested-expressions 'Translate nested expressions - Work with translation files | Angular'
[GuideI18nCommonTranslationFilesTranslatePlurals]: guide/i18n/translation-files#translate-plurals 'Translate plurals - Work with translation files | Angular'
[GuideI18nExample]: guide/i18n/example 'Example Angular Internationalization application | Angular'
[GuideI18nOptionalManageMarkedText]: guide/i18n/manage-marked-text 'Manage marked text with custom IDs | Angular'
[GithubGoogleAppResourceBundleWikiApplicationresourcebundlespecification]: https://github.com/google/app-resource-bundle/wiki/ApplicationResourceBundleSpecification 'ApplicationResourceBundleSpecification | google/app-resource-bundle | GitHub'
[GithubUnicodeOrgCldrStagingChartsLatestSupplementalLanguagePluralRulesHtml]: https://cldr.unicode.org/index/cldr-spec/plural-rules 'Language Plural Rules - CLDR Charts | Unicode | GitHub'
[JsonMain]: https://www.json.org 'Introducing JSON | JSON'
[OasisOpenDocsXliffXliffCoreXliffCoreHtml]: https://docs.oasis-open.org/xliff/v1.2/os/xliff-core.html 'XLIFF Version 1.2 Specification | Oasis Open Docs'
[OasisOpenDocsXliffXliffCoreV20Cos01XliffCoreV20Cose01Html]: https://docs.oasis-open.org/xliff/xliff-core/v2.0/cos01/xliff-core-v2.0-cos01.html 'XLIFF Version 2.0 | Oasis Open Docs'
[UnicodeCldrDevelopmentDevelopmentProcessDesignProposalsXmb]: https://cldr.unicode.org/development/development-process/design-proposals/xmb 'XMB | CLDR - Unicode Common Locale Data Repository | Unicode'
[WikipediaWikiXliff]: https://en.wikipedia.org/wiki/XLIFF 'XLIFF | Wikipedia'
