# إدارة النص المعلَّم بمعرّفات مخصصة

يولّد مستخرِج Angular ملفًا يحتوي على قيد لوحدة ترجمة (translation unit) لكل حالة من الحالات التالية.

- كل سمة `i18n` في الـ template الخاص بالـ component
- كل سلسلة نصية (string) لرسالة موسومة بـ [`$localize`][ApiLocalizeInitLocalize] في شيفرة الـ component

كما هو موضّح في [كيف تتحكّم المعاني في استخراج النص ودمجه][GuideI18nCommonPrepareHowMeaningsControlTextExtractionAndMerges]، يعيّن Angular لكل وحدة ترجمة معرّفًا (ID) فريدًا.

يعرض المثال التالي وحدات ترجمة ذات معرّفات فريدة.

<docs-code header="messages.fr.xlf" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="generated-id"/>

عندما تغيّر النص القابل للترجمة، يولّد المستخرِج معرّفًا جديدًا لوحدة الترجمة هذه.
في معظم الحالات، تتطلّب التغييرات في النص المصدر تغييرًا في الترجمة أيضًا.
ولذلك، فإن استخدام معرّف جديد يُبقي تغيير النص متزامنًا مع الترجمات.

لكن بعض أنظمة الترجمة تتطلّب شكلًا أو صياغة (syntax) محددة للمعرّف.
لتلبية هذا المتطلّب، استخدم معرّفًا مخصصًا (custom ID) لتعليم النص.
لا يحتاج معظم المطوّرين إلى استخدام معرّف مخصص.
إذا أردت استخدام صياغة فريدة لنقل metadata إضافي، فاستخدم معرّفًا مخصصًا.
قد يتضمّن الـ metadata الإضافي المكتبة أو الـ component أو الجزء من التطبيق الذي يظهر فيه النص.

لتحديد معرّف مخصص في سمة `i18n` أو في سلسلة رسالة موسومة بـ [`$localize`][ApiLocalizeInitLocalize]، استخدم البادئة `@@`.
يعرّف المثال التالي المعرّف المخصص `introductionHeader` في عنصر (element) عنوان.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-attribute-solo-id"/>

يعرّف المثال التالي المعرّف المخصص `introductionHeader` لمتغيّر (variable).

```ts
variableText1 = $localize`:@@introductionHeader:Hello i18n!`;
```

عندما تحدّد معرّفًا مخصصًا، يولّد المستخرِج وحدة ترجمة بالمعرّف المخصص.

<docs-code header="messages.fr.xlf" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="custom-id"/>

إذا غيّرت النص، فلن يغيّر المستخرِج المعرّف.
ونتيجة لذلك، لا يتعيّن عليك اتخاذ خطوة إضافية لتحديث الترجمة.
أما عيب استخدام المعرّفات المخصصة فهو أنك إذا غيّرت النص، فقد تصبح ترجمتك غير متزامنة مع النص المصدر بعد تغييره.

## استخدام معرّف مخصص مع وصف {#use-a-custom-id-with-a-description}

استخدم معرّفًا مخصصًا مقترنًا بوصف ومعنى لمساعدة المترجم بشكل أكبر.

يتضمّن المثال التالي وصفًا، يليه المعرّف المخصص.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-attribute-id"/>

يعرّف المثال التالي المعرّف المخصص `introductionHeader` والوصف لمتغيّر (variable).

```ts
variableText2 = $localize`:An introduction header for this sample@@introductionHeader:Hello i18n!`;
```

يضيف المثال التالي معنى.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-attribute-meaning-and-id"/>

يعرّف المثال التالي المعرّف المخصص `introductionHeader` لمتغيّر.

```ts
variableText3 = $localize`:site header|An introduction header for this sample@@introductionHeader:Hello i18n!`;
```

### تعريف معرّفات مخصصة فريدة {#define-unique-custom-ids}

احرص على تعريف معرّفات مخصصة فريدة.
إذا استخدمت المعرّف نفسه لعنصرَي (element) نص مختلفين، فستستخرج أداة الاستخراج الأول فقط، وسيستخدم Angular الترجمة مكان كلا عنصرَي النص الأصليين.

على سبيل المثال، في مقتطف الشيفرة التالي، عُرّف المعرّف المخصص `myId` نفسه لعنصرَي نص مختلفين.

<docs-code header="app.component.html" path="adev/src/content/examples/i18n/doc-files/app.component.html" region="i18n-duplicate-custom-id"/>

يعرض ما يلي الترجمة بالفرنسية.

<docs-code header="src/locale/messages.fr.xlf" path="adev/src/content/examples/i18n/doc-files/messages.fr.xlf" region="i18n-duplicate-custom-id"/>

يستخدم العنصران الآن الترجمة نفسها \(`Bonjour`\)، لأن كليهما عُرّف بالمعرّف المخصص نفسه.

<docs-code path="adev/src/content/examples/i18n/doc-files/rendered-output.html"/>

[ApiLocalizeInitLocalize]: api/localize/init/$localize '$localize | init - localize - API | Angular'
[GuideI18nCommonPrepareHowMeaningsControlTextExtractionAndMerges]: guide/i18n/prepare#h1-example 'How meanings control text extraction and merges - Prepare components for translations | Angular'
