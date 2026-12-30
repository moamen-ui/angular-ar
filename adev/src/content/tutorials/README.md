# الدرس التعليمي المضمّن في توثيق Angular

- [ملفات الدرس](#tutorial-files)
- [بنية مجلد الدروس](#tutorials-directory-structure)
- [مجلدات الدروس المحجوزة](#reserved-tutorials-directories)

## ملفات الدرس {#tutorial-files}

يتكوّن محتوى الدروس من محتوى الدرس والشيفرة المصدرية والإعدادات.

### المحتوى: `README.md` {#content-readmemd}

يجب أن يوضع محتوى الدرس في ملف `README.md` داخل مجلد الدرس.

خذ درس `learn-angular` مثالًا، وانظر: [`adev/src/content/tutorials/learn-angular/intro/README.md`](/adev/src/content/tutorials/learn-angular/intro/README.md)

### الإعدادات: `config.json` {#configuration-configjson}

يُعرَّف كل درس بملف `config.json`، ويمكن أن يحتوي على الخيارات التالية:

- `title`: يحدّد عنوان الدرس المستخدم في شريط التنقل بين الدروس
- `nextTutorial`: مسار الدرس التالي (في خطوة `intro/` فقط)
- `src`: المسار النسبي إلى مجلد خارجي يحدّد الشيفرة المصدرية للدرس المستخدمة في المحرّر المضمّن
- `answerSrc`: المسار النسبي إلى مجلد خارجي يحدّد إجابة الدرس المستخدمة في المحرّر المضمّن
- `openFiles`: مصفوفة (array) بالملفات التي تُفتح في المحرّر
- `type`: يدلّ النوع على طريقة عرض الدرس والـ components اللازمة له
  - `cli`: الدرس من النوع `cli` يحتوي فقط على المحتوى وطرفية تفاعلية مع Angular CLI
  - `editor`: يُستخدم للمحرّر المضمّن الكامل، الذي يحتوي على محرّر الشيفرة والمعاينة وطرفية تفاعلية ووحدة التحكم مع مخرجات خادم (server) التطوير
  - `local`: يعطّل المحرّر المضمّن ويعرض المحتوى فقط
  - `editor-only`: إعداد خاص يُستخدم لساحة تجربة الدروس وساحة تجربة الصفحة الرئيسية، ويعطّل المحتوى ويعرض المحرّر المضمّن فقط

### الشيفرة المصدرية {#source-code}

تشمل الشيفرة المصدرية للدرس كل ملف في مجلد الدرس، باستثناء `README.md` و`config.json`.

للشيفرة المصدرية للدرس الأولوية على ملفات المشروع [`common`](#common)، لذا إذا وُجد ملف في كلٍّ من [`common`](#common) ومجلد الدرس بالمسار النسبي نفسه، فإن ملف الدرس يتجاوز ملف [`common`](#common).

## بنية مجلد الدروس {#tutorials-directory-structure}

يتكوّن الدرس من مقدّمة وخطوات. وتحتوي المقدّمة وكل خطوة على محتواها وإعداداتها وشيفرتها المصدرية الخاصة.

خذ درس `learn-angular` مثالًا:

### المقدّمة {#introduction}

[`adev/src/content/tutorials/learn-angular/intro`](/adev/src/content/tutorials/learn-angular/intro)

هي مقدّمة الدرس، وتظهر في الـ route `/tutorials/learn-angular`.

### الخطوات {#steps}

[`adev/src/content/tutorials/learn-angular/steps`](/adev/src/content/tutorials/learn-angular/steps) هو المجلد الذي يحتوي على خطوات الدرس.

فيما يلي بعض الأمثلة من درس `learn-angular`:

- [`learn-angular/steps/1-components-in-angular`](/adev/src/content/tutorials/learn-angular/steps/1-components-in-angular): سيكون الـ route `/tutorials/learn-angular/1-components-in-angular`
- [`learn-angular/steps/2-updating-the-component-class`](/adev/src/content/tutorials/learn-angular/steps/2-updating-the-component-class): سيكون الـ route `/tutorials/learn-angular/2-updating-the-component-class`

يجب أن يبدأ اسم مجلد كل خطوة برقم تليه شرطة، ثم اسم مسار الخطوة.

- يدلّ الرقم على الخطوة، ويحدّد الخطوة السابقة والتالية داخل الدرس.
- الشرطة فاصل :).
- اسم المجلد، بما فيه الرقم والشرطة، يحدّد عنوان URL للخطوة.

## مجلدات الدروس المحجوزة {#reserved-tutorials-directories}

### `common`

المشروع المشترك مشروع Angular كامل تعيد جميع الدروس استخدامه. وهو يحتوي على جميع
الـ dependencies (`package.json`، `package-lock.json`) وإعدادات المشروع (`tsconfig.json`، `angular.json`) والملفات الرئيسية التي تعمل bootstrap للتطبيق (`index.html`، `main.ts`، `app.config.ts`).

يُستخدم المشروع المشترك لأسباب متعددة:

- تجنّب تكرار الملفات في الدروس.
- تحسين الأداء داخل التطبيق بطلب (request) ملفات المشروع المشترك والـ dependencies الخاصة به مرة واحدة فقط، والاستفادة
  من الـ cache في المتصفّح في الطلبات اللاحقة.
- الاكتفاء بتنفيذ `npm install` مرة واحدة لجميع الدروس، ما يقلّل الوقت اللازم حتى يصبح الدرس تفاعليًا
  عند التنقل بين الدروس والخطوات.
- توفير بيئة متّسقة لجميع الدروس.
- إتاحة الفرصة لكل درس من التركيز على الشيفرة المصدرية الخاصة بما يُدرَّس، لا على إعداد المشروع.

انظر [`adev/shared-docs/pipeline/tutorials/common`](/adev/shared-docs/pipeline/tutorials/common)

يمكن للدرس أيضًا أن يوفّر مجلد `common` خاصًا به، تُطبَّق ملفاته فوق المشروع المشترك العام في المقدّمة وفي كل خطوة من خطوات ذلك الدرس. انظر [`adev/src/content/tutorials/signals/common`](/adev/src/content/tutorials/signals/common) للاطلاع على مثال.

### `playground`

يحتوي هذا المجلد على الشيفرة المصدرية لساحة تجربة الدروس في `/playground`. ويجب ألا يحتوي على أي محتوى.

انظر [`adev/src/content/tutorials/playground`](/adev/src/content/tutorials/playground)

### `homepage`

يحتوي هذا المجلد على الشيفرة المصدرية لساحة تجربة الصفحة الرئيسية. ويجب ألا يحتوي على أي محتوى.

انظر [`adev/src/content/tutorials/homepage`](/adev/src/content/tutorials/homepage)

## تحديث الـ dependencies {#update-dependencies}

لتحديث الـ dependencies الخاصة بجميع الدروس يمكنك تشغيل السكربت التالي

```bash
rm ./adev/src/content/tutorials/homepage/package-lock.json  ./adev/src/content/tutorials/first-app/common/package-lock.json ./adev/src/content/tutorials/learn-angular/common/package-lock.json ./adev/src/content/tutorials/playground/common/package-lock.json ./adev/src/content/tutorials/deferrable-views/common/package-lock.json ./adev/src/content/tutorials/signals/common/package-lock.json ./adev/src/content/tutorials/signal-forms/common/package-lock.json ./adev/shared-docs/pipeline/tutorials/common/package-lock.json

npm i --package-lock-only --prefix ./adev/src/content/tutorials/homepage
npm i --package-lock-only --prefix ./adev/src/content/tutorials/first-app/common
npm i --package-lock-only --prefix ./adev/src/content/tutorials/learn-angular/common
npm i --package-lock-only --prefix ./adev/src/content/tutorials/playground/common
npm i --package-lock-only --prefix ./adev/src/content/tutorials/deferrable-views/common
npm i --package-lock-only --prefix ./adev/src/content/tutorials/signals/common
npm i --package-lock-only --prefix ./adev/src/content/tutorials/signal-forms/common
npm i --package-lock-only --prefix ./adev/shared-docs/pipeline/tutorials/common
```
