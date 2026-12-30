# دمج الترجمات في التطبيق

لدمج الترجمات المكتملة في مشروعك، أكمل الإجراءات التالية.

1. استخدم [Angular CLI][CliMain] لبناء نسخة من الملفات القابلة للتوزيع في مشروعك
1. استخدم الخيار `"localize"` لاستبدال جميع رسائل i18n بالترجمات الصالحة وبناء نسخة موطَّنة (variant) من التطبيق.
   هذه النسخة الموطَّنة نسخة كاملة من الملفات القابلة للتوزيع لتطبيقك، مترجمة إلى لغة محلية (locale) واحدة.

بعد دمج الترجمات، قدّم كل نسخة قابلة للتوزيع من التطبيق باستخدام كشف اللغة من جهة الخادم (server) أو باستخدام مجلدات فرعية مختلفة.

HELPFUL: لمزيد من المعلومات حول كيفية تقديم كل نسخة قابلة للتوزيع من التطبيق، راجع [نشر عدة لغات محلية](guide/i18n/deploy).

لترجمة التطبيق في وقت التصريف (compile time)، تستخدم عملية البناء التصريف المسبق (ahead-of-time (AOT)) لإنتاج تطبيق صغير وسريع وجاهز للتشغيل.

HELPFUL: للحصول على شرح مفصّل لعملية البناء، راجع [بناء تطبيقات Angular وتقديمها][GuideBuild].
تعمل عملية البناء مع ملفات الترجمة بصيغة `.xlf` أو بصيغة أخرى يفهمها Angular، مثل `.xtb`.
لمزيد من المعلومات حول صيغ ملفات الترجمة التي يستخدمها Angular، راجع [تغيير تنسيق ملف اللغة المصدر][GuideI18nCommonTranslationFilesChangeTheSourceLanguageFileFormat]

لبناء نسخة قابلة للتوزيع منفصلة من التطبيق لكل لغة محلية، [عرّف اللغات المحلية في إعدادات البناء][GuideI18nCommonMergeDefineLocalesInTheBuildConfiguration] في ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig] في مشروعك.

تقصّر هذه الطريقة عملية البناء بإلغاء الحاجة إلى إجراء بناء كامل للتطبيق لكل لغة محلية.

من أجل [توليد نسخ التطبيق لكل لغة محلية][GuideI18nCommonMergeGenerateApplicationVariantsForEachLocale]، استخدم الخيار `"localize"` في ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig].
وأيضًا، من أجل [البناء من سطر الأوامر][GuideI18nCommonMergeBuildFromTheCommandLine]، استخدم أمر [`build`][CliBuild] في [Angular CLI][CliMain] مع الخيار `--localize`.

HELPFUL: اختياريًا، [طبّق خيارات بناء محددة على لغة محلية واحدة فقط][GuideI18nCommonMergeApplySpecificBuildOptionsForJustOneLocale] لإعدادات لغة محلية مخصصة.

## تعريف اللغات المحلية في إعدادات البناء {#define-locales-in-the-build-configuration}

استخدم خيار المشروع `i18n` في ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig] في مشروعك لتعريف اللغات المحلية للمشروع.

تحدّد الخيارات الفرعية التالية اللغة المصدر وتخبر المصرِّف (compiler) بمكان العثور على الترجمات المدعومة للمشروع.

| الخيار الفرعي  | التفاصيل                                                                                                                                                |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sourceLocale` | اللغة المحلية التي تستخدمها داخل الشيفرة المصدرية للتطبيق \(`en-US` افتراضيًا\). ويمكن أن تكون أيضًا كائنًا (object) له الخصائص `code` و`baseHref` و`subPath`. |
| `locales`      | خريطة تربط معرّفات اللغات المحلية بملفات الترجمة. ويمكن أن يكون كل مدخل أيضًا كائنًا له الخصائص `translation` و`baseHref` و`subPath`.           |

للاطلاع على القائمة الكاملة لخصائص `i18n` وأنواعها (type)، راجع [خيارات i18n][GuideWorkspaceConfigI18n].

### مثال `angular.json` لـ `en-US` و`fr` {#angularjson-for-en-us-and-fr-example}

على سبيل المثال، يضبط المقتطف التالي من ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig] اللغة المحلية المصدر على `en-US` ويوفّر مسار ملف ترجمة اللغة المحلية الفرنسية \(`fr`\).

<docs-code header="angular.json" path="adev/src/content/examples/i18n/angular.json" region="locale-config"/>

## توليد نسخ التطبيق لكل لغة محلية {#generate-application-variants-for-each-locale}

لاستخدام تعريف اللغة المحلية في إعدادات البناء، استخدم الخيار `"localize"` في ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig] لإخبار CLI باللغات المحلية التي يجب توليدها لإعدادات البناء.

- اضبط `"localize"` على `true` لجميع اللغات المحلية المعرّفة سابقًا في إعدادات البناء.
- اضبط `"localize"` على مصفوفة (array) تضم مجموعة فرعية من معرّفات اللغات المحلية المعرّفة سابقًا لبناء نسخ تلك اللغات المحلية فقط.
- اضبط `"localize"` على `false` لتعطيل التوطين وعدم توليد أي نسخ خاصة بلغة محلية.

HELPFUL: التصريف المسبق (AOT) مطلوب لتوطين الـ templates الخاصة بالـ components.

إذا غيّرت هذا الإعداد، فاضبط `"aot"` على `true` لاستخدام AOT.

HELPFUL: بسبب تعقيدات نشر i18n والحاجة إلى تقليل وقت إعادة البناء، يدعم خادم التطوير (development server) توطين لغة محلية واحدة فقط في كل مرة.
إذا ضبطت الخيار `"localize"` على `true` أو على مصفوفة تضم أكثر من لغة محلية واحدة، واستخدمت `ng serve`، فإن خادم التطوير يسجّل تحذيرًا ويعطّل التوطين.
إذا أردت التطوير على لغة محلية محددة، فاضبط الخيار `"localize"` على لغة محلية محددة.
على سبيل المثال، للفرنسية \(`fr`\)، حدّد `"localize": ["fr"]`.

يحمّل CLI بيانات اللغة المحلية ويسجّلها، ويضع كل نسخة مولَّدة في مجلد خاص باللغة المحلية لإبقائها منفصلة عن نسخ اللغات المحلية الأخرى، ويضع المجلدات داخل `outputPath` المضبوط للمشروع.
في كل نسخة من نسخ التطبيق، تُضبط السمة `lang` في عنصر `html` على اللغة المحلية.
كما يعدّل CLI قيمة HTML base HREF لكل نسخة من التطبيق بإضافة اللغة المحلية إلى `baseHref` المضبوط.

اضبط الخاصية `"localize"` بوصفها إعدادًا مشتركًا كي ترثها فعليًا جميع الإعدادات.
واضبط الخاصية (property) أيضًا لتجاوز الإعدادات الأخرى.

### مثال `angular.json` لتضمين جميع اللغات المحلية في البناء {#angularjson-include-all-locales-from-build-example}

يعرض المثال التالي الخيار `"localize"` مضبوطًا على `true` في ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig]، بحيث تُبنى جميع اللغات المحلية المعرّفة في إعدادات البناء.

<docs-code header="angular.json" path="adev/src/content/examples/i18n/angular.json" region="build-localize-true"/>

## البناء من سطر الأوامر {#build-from-the-command-line}

استخدم أيضًا الخيار `--localize` مع أمر [`ng build`][CliBuild] وإعدادات `production` الموجودة لديك.
يبني CLI جميع اللغات المحلية المعرّفة في إعدادات البناء.
إذا ضبطت اللغات المحلية في إعدادات البناء، فالأمر يشبه ضبط الخيار `"localize"` على `true`.

HELPFUL: لمزيد من المعلومات حول كيفية ضبط اللغات المحلية، راجع [توليد نسخ التطبيق لكل لغة محلية][GuideI18nCommonMergeGenerateApplicationVariantsForEachLocale].

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="build-localize"/>

## تطبيق خيارات بناء محددة على لغة محلية واحدة فقط {#apply-specific-build-options-for-just-one-locale}

لتطبيق خيارات بناء محددة على لغة محلية واحدة فقط، حدّد لغة محلية واحدة لإنشاء إعدادات مخصصة خاصة بتلك اللغة المحلية.

IMPORTANT: استخدم خادم التطوير (development server) في [Angular CLI][CliMain] \(`ng serve`\) مع لغة محلية واحدة فقط.

### مثال البناء للفرنسية {#build-for-french-example}

يعرض المثال التالي إعدادات مخصصة خاصة بلغة محلية باستخدام لغة محلية واحدة.

<docs-code header="angular.json" path="adev/src/content/examples/i18n/angular.json" region="build-single-locale"/>

مرّر هذه الإعدادات إلى أمرَي `ng serve` أو `ng build`.
يعرض مثال الشيفرة التالي كيفية تقديم ملف اللغة الفرنسية.

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="serve-french"/>

لعمليات البناء للإنتاج، استخدم تركيب الإعدادات (configuration composition) لتشغيل كلا الإعدادين.

<docs-code path="adev/src/content/examples/i18n/doc-files/commands.sh" region="build-production-french"/>

<docs-code header="angular.json" path="adev/src/content/examples/i18n/angular.json" region="build-production-french" />

## الإبلاغ عن الترجمات المفقودة {#report-missing-translations}

عندما تكون إحدى الترجمات مفقودة، ينجح البناء لكنه يولّد تحذيرًا مثل `Missing translation for message "{translation_text}"`.
لضبط مستوى التحذير الذي يولّده مصرِّف (compiler) Angular، حدّد أحد المستويات التالية.

| مستوى التحذير | التفاصيل                                             | المخرجات                                               |
| :------------ | :--------------------------------------------------- | :----------------------------------------------------- |
| `error`       | رمي خطأ وفشل البناء                                | لا ينطبق                                               |
| `ignore`      | عدم فعل أي شيء                                       | لا ينطبق                                               |
| `warning`     | عرض التحذير الافتراضي في وحدة التحكم (console) أو الصدفة (shell) | `Missing translation for message "{translation_text}"` |

حدّد مستوى التحذير في قسم `options` الخاص بهدف `build` في ملف إعدادات بناء الـ workspace [`angular.json`][GuideWorkspaceConfig].

### مثال تحذير `error` في `angular.json` {#angularjson-error-warning-example}

يعرض المثال التالي كيفية ضبط مستوى التحذير على `error`.

<docs-code header="angular.json" path="adev/src/content/examples/i18n/angular.json" region="missing-translation-error" />

HELPFUL: عندما تترجم مشروع Angular برمجيًا (compile) إلى تطبيق Angular، تحلّ مواضع السلسلة النصية (string) للرسالة الموسومة بـ [`$localize`][ApiLocalizeInitLocalize] محلّ مواضع السمة `i18n`.
وهذا يعني أن تطبيق Angular يُترجَم بعد التصريف.
ويعني هذا أيضًا أنه يمكنك إنشاء نسخ موطَّنة من تطبيق Angular دون إعادة ترجمة مشروع Angular بالكامل لكل لغة محلية.

عندما تترجم تطبيق Angular، يستبدل _تحويل الترجمة_ (translation transformation) أجزاء سلسلة الـ template literal النصية \(السلاسل الثابتة والتعبيرات (expression)\) ويعيد ترتيبها باستخدام سلاسل من مجموعة (collection) ترجمات.
لمزيد من المعلومات، راجع [`$localize`][ApiLocalizeInitLocalize].

TLDR: ترجم برمجيًا مرة واحدة، ثم ترجم لكل لغة محلية.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/i18n/deploy" title="نشر عدة لغات محلية"/>
</docs-pill-row>

[ApiLocalizeInitLocalize]: api/localize/init/$localize '$localize | init - localize - API | Angular'
[CliMain]: cli 'CLI Overview and Command Reference | Angular'
[CliBuild]: cli/build 'ng build | CLI | Angular'
[GuideBuild]: tools/cli/build 'Building and serving Angular apps | Angular'
[GuideI18nCommonMergeApplySpecificBuildOptionsForJustOneLocale]: guide/i18n/merge#apply-specific-build-options-for-just-one-locale 'Apply specific build options for just one locale - Merge translations into the application | Angular'
[GuideI18nCommonMergeBuildFromTheCommandLine]: guide/i18n/merge#build-from-the-command-line 'Build from the command line - Merge translations into the application | Angular'
[GuideI18nCommonMergeDefineLocalesInTheBuildConfiguration]: guide/i18n/merge#define-locales-in-the-build-configuration 'Define locales in the build configuration - Merge translations into the application | Angular'
[GuideI18nCommonMergeGenerateApplicationVariantsForEachLocale]: guide/i18n/merge#generate-application-variants-for-each-locale 'Generate application variants for each locale - Merge translations into the application | Angular'
[GuideI18nCommonTranslationFilesChangeTheSourceLanguageFileFormat]: guide/i18n/translation-files#change-the-source-language-file-format 'Change the source language file format - Work with translation files | Angular'
[GuideWorkspaceConfig]: reference/configs/workspace-config 'Angular workspace configuration | Angular'
[GuideWorkspaceConfigI18n]: reference/configs/workspace-config#i18n-options 'i18n options - Angular workspace configuration | Angular'
