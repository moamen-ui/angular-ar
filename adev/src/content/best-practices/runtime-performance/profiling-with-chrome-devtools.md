# تحليل الأداء باستخدام Chrome DevTools

يتكامل Angular مع [الـ extensibility API في Chrome DevTools](https://developer.chrome.com/docs/devtools/performance/extension) ليعرض البيانات والمعلومات الخاصة بإطار العمل (framework) مباشرة في [لوحة الأداء في Chrome DevTools](https://developer.chrome.com/docs/devtools/performance/overview).

مع تفعيل التكامل، يمكنك [تسجيل ملف تحليل أداء (performance profile)](https://developer.chrome.com/docs/devtools/performance#record) يحتوي على مجموعتين من البيانات:

- إدخالات الأداء القياسية المستندة إلى فهم Chrome لشيفرتك التي تُنفَّذ في المتصفح، و
- إدخالات خاصة بـ Angular يساهم بها إطار العمل أثناء وقت التشغيل (runtime).

تُعرض مجموعتا البيانات معًا في علامة التبويب نفسها، لكن في مسارين منفصلين:

<img alt="مسار Angular المخصص في محلل الأداء في Chrome DevTools" src="assets/images/best-practices/runtime-performance/angular-perf-in-chrome.png">

يُعبَّر عن البيانات الخاصة بـ Angular بمفاهيم إطار العمل (الـ components، والـ change detection، والـ lifecycle hooks، وما إلى ذلك) إلى جانب استدعاءات الدوال (function) ذات المستوى الأدنى التي يلتقطها المتصفح. ومجموعتا البيانات هاتان مترابطتان، ويمكنك التبديل بين العروض ومستويات التفصيل المختلفة.

يمكنك استخدام مسار Angular لفهم كيفية عمل شيفرتك في المتصفح بشكل أفضل، ويشمل ذلك:

- تحديد ما إذا كانت كتلة معينة من الشيفرة جزءًا من تطبيق Angular، أم أنها تنتمي إلى سكربت آخر يعمل في الصفحة نفسها.
- تحديد اختناقات الأداء ونسبتها إلى components أو services معينة.
- اكتساب فهم أعمق لطريقة عمل Angular الداخلية من خلال تفصيل مرئي لكل دورة من دورات الـ change detection.

## تسجيل ملف تحليل أداء {#recording-a-profile}

### تفعيل التكامل {#enable-integration}

يمكنك تفعيل تحليل الأداء في Angular بإحدى طريقتين:

1. شغّل [`ng.enableProfiling()`](api/core/enableProfiling) في لوحة وحدة التحكم (console) في Chrome، أو
1. ضمِّن استدعاءً لـ [`enableProfiling()`](api/core/enableProfiling) في شيفرة بدء تشغيل تطبيقك (مستوردةً من `@angular/core`).

NOTE: يعمل تحليل الأداء في Angular في وضع التطوير حصرًا.

إليك مثالًا على كيفية تفعيل التكامل أثناء الـ bootstrap الخاص بالتطبيق لالتقاط جميع الأحداث (event) الممكنة:

```ts
import {enableProfiling} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {MyApp} from './my-app';

// Turn on profiling *before* bootstrapping your application
// in order to capture all of the code run on start-up.
enableProfiling();
bootstrapApplication(MyApp);
```

### تسجيل ملف تحليل {#record-a-profile}

استخدم زر **Record** في لوحة الأداء في Chrome DevTools:

<img alt="تسجيل ملف تحليل أداء" src="assets/images/best-practices/runtime-performance/recording-profile-in-chrome.png">

راجع [توثيق Chrome DevTools](https://developer.chrome.com/docs/devtools/performance#record) لمزيد من التفاصيل حول تسجيل ملفات التحليل.

## فتح component في Angular DevTools {#open-a-component-in-angular-devtools}

بعد تسجيل ملف التحليل، حدد حدث (event) الـ component في مسار **Angular**.
يمكن أن تتضمن علامة التبويب **Summary** رابط **Component** يستخدم مخطط عناوين URL من نوع `angular-devtools://component/...`.

<img alt="لوحة الأداء في Chrome DevTools تظهر مسار Angular المخصص مع تحديد حدث _MainComponent. تعرض علامة التبويب Summary رابط Component يستخدم مخطط عناوين URL من نوع angular-devtools://component." src="assets/images/best-practices/runtime-performance/chrome-performance-deep-link.png">

انقر على الرابط لفتح Angular DevTools وتحديد الـ component المطابق في علامة التبويب **Components**.
يساعدك هذا على الانتقال من ملف تحليل على مستوى المتصفح إلى حالة (state) الـ component والـ metadata الخاص به لحدث محدد.

NOTE: يتطلب فتح روابط الـ components إضافة Angular DevTools لمتصفح Chrome وتفعيل الخيار التجريبي (experimental) `chrome://flags/#enable-devtools-deep-link-via-extensibility-api` في Chrome.

## تفسير ملف التحليل المسجل {#interpreting-a-recorded-profile}

يمكنك استخدام المسار المخصص "Angular" لتحديد مشكلات الأداء وتشخيصها بسرعة. تصف الأقسام التالية بعض سيناريوهات تحليل الأداء الشائعة.

### التمييز بين تطبيق Angular والمهام الأخرى في الصفحة نفسها {#differentiating-between-your-angular-application-and-other-tasks-on-the-same-page}

نظرًا لأن بيانات Angular وبيانات Chrome تُعرض في مسارين منفصلين لكنهما مترابطان، يمكنك رؤية متى تُنفَّذ شيفرة تطبيق Angular في مقابل معالجة أخرى يقوم بها المتصفح (عادةً التخطيط والرسم) أو سكربتات أخرى تعمل في الصفحة نفسها (وفي هذه الحالة لا يحتوي مسار Angular المخصص على أي بيانات):

<img alt="بيانات ملف التحليل: تنفيذ Angular مقارنةً بالسكربتات الخارجية" src="assets/images/best-practices/runtime-performance/profile-angular-vs-3rd-party.png">

يتيح لك ذلك تحديد ما إذا كان ينبغي أن يركز البحث اللاحق على شيفرة تطبيق Angular أم على أجزاء أخرى من قاعدة الشيفرة أو الـ dependencies.

### الترميز بالألوان {#color-coding}

يستخدم Angular الألوان في مخطط اللهب (flame chart) للتمييز بين أنواع المهام:

- 🟦 يمثل اللون الأزرق شيفرة TypeScript التي كتبها مطور التطبيق (مثلًا: الـ services، ودوال البناء للـ components، والـ lifecycle hooks، وما إلى ذلك).
- 🟪 يمثل اللون البنفسجي شيفرة الـ templates التي كتبها مطور التطبيق وحوّلها مصرِّف (compiler) Angular.
- 🟩 يمثل اللون الأخضر نقاط الدخول إلى شيفرة التطبيق ويحدد _أسباب_ تنفيذ الشيفرة.

توضح الأمثلة التالية الترميز بالألوان الموصوف في تسجيلات متنوعة من الواقع.

#### مثال: الـ bootstrap الخاص بالتطبيق {#example-application-bootstrapping}

تتكون عملية الـ bootstrap الخاصة بالتطبيق عادةً مما يلي:

- المُطلِقات المعلَّمة باللون الأزرق، مثل استدعاء `bootstrapApplication`، وإنشاء الـ root component، والـ change detection الأولي
- الـ DI services المتنوعة التي تُنشأ أثناء الـ bootstrap، والمعلَّمة باللون الأخضر.

<img alt="بيانات ملف التحليل: الـ bootstrap الخاص بالتطبيق" src="assets/images/best-practices/runtime-performance/profile-bootstrap-application.png">

#### مثال: تنفيذ الـ component {#example-component-execution}

تُمثَّل معالجة component واحد عادةً بنقطة دخول (أزرق) يليها تنفيذ الـ template الخاص به (بنفسجي). وقد يؤدي الـ template بدوره إلى إنشاء directives وتنفيذ الـ lifecycle hooks (أخضر):

<img alt="بيانات ملف التحليل: معالجة الـ component" src="assets/images/best-practices/runtime-performance/profile-component-processing.png">

#### مثال: الـ change detection {#example-change-detection}

تتكون دورة الـ change detection عادةً من تمريرة واحدة أو أكثر لمزامنة البيانات (أزرق)، تمر كل تمريرة منها على مجموعة فرعية من الـ components.

<img alt="بيانات ملف التحليل: الـ change detection" src="assets/images/best-practices/runtime-performance/profile-change-detection.png">

بفضل هذا العرض المرئي للبيانات، يمكنك فورًا تحديد الـ components التي شملها الـ change detection وتلك التي جرى تخطيها (عادةً الـ components التي تستخدم `OnPush` ولم تُعلَّم على أنها dirty).

بالإضافة إلى ذلك، يمكنك فحص عدد تمريرات المزامنة في عملية واحدة من الـ change detection. إن وجود أكثر من تمريرة مزامنة يشير إلى أن الحالة (state) تُحدَّث أثناء الـ change detection. ينبغي أن تتجنب ذلك، لأنه يبطئ تحديثات الصفحة وقد يؤدي في أسوأ الحالات إلى حلقات لا نهائية.
