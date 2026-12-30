# خيارات مصرِّف Angular

عند استخدام [التصريف المسبق (AOT)](tools/cli/aot-compiler)، يمكنك التحكم في كيفية تصريف تطبيقك بتحديد خيارات مصرِّف (compiler) Angular في [ملف إعدادات TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html).

كائن (object) خيارات Angular، المسمى `angularCompilerOptions`، هو كائن شقيق للكائن `compilerOptions` الذي يزوّد مصرِّف TypeScript بالخيارات القياسية.

<docs-code header="tsconfig.json" path="adev/src/content/examples/angular-compiler-options/tsconfig.json" region="angular-compiler-options"/>

## وراثة الإعدادات باستخدام `extends` {#configuration-inheritance-with-extends}

على غرار مصرِّف (compiler) TypeScript، يدعم مصرِّف AOT في Angular أيضًا `extends` في قسم `angularCompilerOptions` من ملف إعدادات TypeScript.
وتقع خاصية `extends` في المستوى الأعلى، بموازاة `compilerOptions` و`angularCompilerOptions`.

يمكن لإعدادات TypeScript أن ترث الإعدادات من ملف آخر باستخدام خاصية `extends`.
تُحمَّل خيارات الإعدادات من الملف الأساسي أولًا، ثم تتجاوزها الخيارات الموجودة في ملف الإعدادات الوارث.

على سبيل المثال:

<docs-code header="tsconfig.app.json" path="adev/src/content/examples/angular-compiler-options/tsconfig.app.json" region="angular-compiler-options-app"/>

لمزيد من المعلومات، راجع [دليل TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html).

## خيارات الـ templates {#template-options}

تتوفر الخيارات التالية لإعداد مصرِّف (compiler) AOT في Angular.

### `annotationsAs`

يغيّر طريقة إصدار التعليقات التوضيحية (annotations) الخاصة بـ Angular لتحسين الـ tree shaking.
ولا تتأثر التعليقات التوضيحية التي لا تخص Angular.
القيمة إما `static fields` أو `decorators`. والقيمة الافتراضية هي `static fields`.

- افتراضيًا، يضع المصرِّف (compiler) حقلًا ثابتًا (static) في الصنف (class) بدلًا من الـ decorators، مما يتيح لأدوات الـ tree shaking المتقدمة مثل [Closure compiler](https://github.com/google/closure-compiler) إزالة الأصناف غير المستخدمة
- تترك القيمة `decorators` الـ decorators في مكانها، مما يجعل التصريف أسرع.
  يُصدر TypeScript استدعاءات للدالة المساعدة `__decorate`.
  استخدم `--emitDecoratorMetadata` للانعكاس (reflection) في وقت التشغيل (runtime).

  HELPFUL: الشيفرة الناتجة لا يمكن تطبيق الـ tree shaking عليها بشكل سليم.

### `annotateForClosureCompiler`

<!-- vale Angular.Angular_Spelling = NO -->

عند ضبطه على `true`، يُستخدم [Tsickle](https://github.com/angular/tsickle) لإضافة تعليقات [JSDoc](https://jsdoc.app) التي يحتاجها [Closure Compiler](https://github.com/google/closure-compiler) إلى شيفرة JavaScript الصادرة.
القيمة الافتراضية `false`.

<!-- vale Angular.Angular_Spelling = YES -->

### `compilationMode`

يحدّد وضع التصريف المراد استخدامه.
الأوضاع التالية متاحة:

| الأوضاع     | التفاصيل                                                                                                                                                             |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `'full'`    | ينتج شيفرة مصرَّفة بالكامل بأسلوب AOT. تكون واجهة ABI للمصرِّف (الـ APIs الداخلية لوقت التشغيل التي تستخدمها هذه الشيفرة) مستقرة عبر إصدارات التصحيح للإصدار الثانوي نفسه. |
| `'partial'` | ينتج شيفرة بصيغة مستقرة لكنها وسيطة تناسب المكتبات المنشورة بشكل مستقل.                                                                                                |

القيمة الافتراضية هي `'full'`.

في معظم التطبيقات، يكون `'full'` هو وضع التصريف الصحيح.

استخدم `'partial'` للمكتبات المنشورة بشكل مستقل، مثل الـ packages الخاصة بـ NPM.
تُخرج عمليات التصريف بوضع `'partial'` صيغة وسيطة مستقرة تدعم بشكل أفضل استخدامها من تطبيقات مبنية بإصدارات Angular رئيسية أو ثانوية مختلفة عن إصدار المكتبة.
أما المكتبات المبنية عند "HEAD" جنبًا إلى جنب مع تطبيقاتها والتي تستخدم إصدار Angular نفسه، كما في المستودع الأحادي (mono-repository)، فيمكنها استخدام `'full'` إذ لا يوجد خطر تباين الإصدارات بين الإصدارات الثانوية. لاحظ أن واجهة ABI للمصرِّف (compiler) مستقرة عبر إصدارات التصحيح للإصدار الثانوي نفسه، مما يسمح بمشاركة آمنة لوقت تشغيل (runtime) Angular في معماريات الواجهات الأمامية المصغّرة (microfrontend) التي قد تكون فيها التطبيقات المختلفة على مستويات تصحيح مختلفة.

### `disableTypeScriptVersionCheck`

عند ضبطه على `true`، لا يتحقق المصرِّف (compiler) من إصدار TypeScript ولا يبلغ عن خطأ عند استخدام إصدار غير مدعوم من TypeScript.
لا يُنصح بذلك، لأن إصدارات TypeScript غير المدعومة قد يكون لها سلوك غير محدد.
القيمة الافتراضية `false`.

### `enableI18nLegacyMessageIdFormat`

يوجّه مصرِّف (compiler) الـ templates في Angular إلى إنشاء معرّفات قديمة للرسائل المُعلَّمة في الـ templates بالسمة `i18n`.
راجع [تعليم النص للترجمة][GuideI18nCommonPrepareMarkTextInComponentTemplate] لمزيد من المعلومات حول تعليم الرسائل للتوطين (localization).

اضبط هذا الخيار على `false` ما لم يكن مشروعك يعتمد على ترجمات أُنشئت سابقًا باستخدام المعرّفات القديمة.
القيمة الافتراضية `true`.

أنشأت أدوات استخراج الرسائل السابقة لـ Ivy مجموعة متنوعة من الصيغ القديمة لمعرّفات الرسائل المستخرجة.
تعاني صيغ الرسائل هذه من بعض المشكلات، مثل التعامل مع المسافات البيضاء والاعتماد على معلومات داخل HTML الأصلي للـ template.

صيغة الرسائل الجديدة أكثر مقاومة لتغييرات المسافات البيضاء، وهي موحّدة عبر جميع صيغ ملفات الترجمة، ويمكن إنشاؤها مباشرة من استدعاءات `$localize`.
يتيح هذا لرسائل `$localize` في شيفرة التطبيق استخدام المعرّف نفسه الذي تستخدمه رسائل `i18n` المطابقة في الـ templates الخاصة بالـ components.

IMPORTANT: هذا الخيار مدعوم فقط من الـ builder `@angular-devkit/build-angular:browser`.
عند استخدام الـ builder `@angular/build:application` (المبني على esbuild)، لا يكون لهذا الخيار أي تأثير، وتُستخدم دائمًا صيغة المعرّف العشرية الجديدة للرسائل بغض النظر عن هذا الإعداد.

### `enableResourceInlining`

عند ضبطه على `true`، يضع محتوى مضمّنًا (inline) في الخاصيتين `template` و`styles` بدلًا من الخاصيتين `templateUrl` و`styleUrls` في جميع الـ decorators `@Component`.

عند تفعيله، لا يتضمن ناتج `.js` من `ngc` أي عناوين URL لـ templates أو أنماط تُحمَّل بأسلوب lazy.

### `flatModuleId`

معرّف الـ module المستخدم لاستيراد flat module \(عندما يكون `flatModuleOutFile` مساويًا `true`\).
تستخدم المراجع التي ينشئها مصرِّف (compiler) الـ templates اسم الـ module هذا عند استيراد الرموز من الـ flat module.
يُتجاهل إذا كان `flatModuleOutFile` مساويًا `false`.

### `flatModuleOutFile`

عند ضبطه على `true`، ينشئ فهرس flat module باسم الملف المعطى والـ metadata المقابلة للـ flat module.
استخدمه لإنشاء flat modules محزَّمة بطريقة مشابهة لـ `@angular/core` و`@angular/common`.
عند استخدام هذا الخيار، ينبغي أن يشير ملف `package.json` الخاص بالمكتبة إلى فهرس الـ flat module المُنشأ بدلًا من ملف فهرس المكتبة.

لا ينتج سوى ملف `.metadata.json` واحد، يحتوي على جميع الـ metadata اللازمة للرموز المُصدَّرة من فهرس المكتبة.
وفي ملفات `.ngfactory.js` المُنشأة، يُستخدم فهرس الـ flat module لاستيراد الرموز. وتشمل هذه الرموز كلًا من الـ API العام من فهرس المكتبة والرموز الداخلية المحجوبة.

افتراضيًا، يُفترض أن ملف `.ts` المُعطى في حقل `files` هو فهرس المكتبة.
إذا حُدِّد أكثر من ملف `.ts` واحد، يُستخدم `libraryIndex` لاختيار الملف المراد استخدامه.
وإذا زُوِّد أكثر من ملف `.ts` دون `libraryIndex`، ينتج خطأ.

يُنشأ ملفا `.d.ts` و`.js` لفهرس الـ flat module بالاسم المعطى في `flatModuleOutFile` في الموقع نفسه الذي يوجد فيه ملف `.d.ts` لفهرس المكتبة.

على سبيل المثال، إذا كانت المكتبة تستخدم ملف `public_api.ts` بوصفه فهرس المكتبة للـ module، فسيكون حقل `files` في `tsconfig.json` هو `["public_api.ts"]`.
ويمكن عندئذ ضبط خيار `flatModuleOutFile` على `"index.js"` مثلًا، مما ينتج ملفي `index.d.ts` و`index.metadata.json`.
وسيكون حقل `module` في ملف `package.json` الخاص بالمكتبة هو `"index.js"` وحقل `typings` هو `"index.d.ts"`.

### `generateCodeForLibraries`

عند ضبطه على `true`، ينشئ ملفات الـ factory \(`.ngfactory.js` و`.ngstyle.js`\) لملفات `.d.ts` التي لها ملف `.metadata.json` مقابل. والقيمة الافتراضية `true`.

عند ضبطه على `false`، تُنشأ ملفات الـ factory لملفات `.ts` فقط.
افعل ذلك عند استخدام الـ factory summaries.

### `preserveWhitespaces`

عند ضبطه على `false`، وهي القيمة الافتراضية، تُزال عقد (node) النص الفارغة من الـ templates المصرَّفة، مما يؤدي إلى factory modules صادرة أصغر حجمًا للـ templates.
اضبطه على `true` للإبقاء على عقد النص الفارغة.

HELPFUL: عند استخدام الـ hydration، يُنصح باستخدام `preserveWhitespaces: false`، وهي القيمة الافتراضية. وإذا اخترت تفعيل الحفاظ على المسافات البيضاء بإضافة `preserveWhitespaces: true` إلى ملف tsconfig، فمن المحتمل أن تواجه مشكلات في الـ hydration. فهذا الإعداد ليس مدعومًا بالكامل بعد. تأكد أيضًا من ضبطه بشكل متسق بين ملفي tsconfig للخادم (server) والعميل (client). راجع [دليل الـ hydration](guide/hydration#preserve-whitespaces-configuration) لمزيد من التفاصيل.

### `skipMetadataEmit`

عند ضبطه على `true`، لا ينتج ملفات `.metadata.json`.
القيمة الافتراضية `false`.

تحتوي ملفات `.metadata.json` على معلومات يحتاجها مصرِّف (compiler) الـ templates من ملف `.ts` ولا يتضمنها ملف `.d.ts` الذي ينتجه مصرِّف TypeScript.
تشمل هذه المعلومات، على سبيل المثال، محتوى التعليقات التوضيحية (annotations)، مثل الـ template الخاص بالـ component، الذي يُصدره TypeScript إلى ملف `.js` لا إلى ملف `.d.ts`.

يمكنك ضبطه على `true` عند استخدام الـ factory summaries، لأن الـ factory summaries تتضمن نسخة من المعلومات الموجودة في ملف `.metadata.json`.

اضبطه على `true` إذا كنت تستخدم خيار `--outFile` في TypeScript، لأن ملفات الـ metadata غير صالحة لهذا النمط من مخرجات TypeScript.
لا يوصي مجتمع Angular باستخدام `--outFile` مع Angular.
استخدم الـ bundler، مثل [webpack](https://webpack.js.org)، بدلًا من ذلك.

### `skipTemplateCodegen`

عند ضبطه على `true`، لا يُصدر ملفات `.ngfactory.js` و`.ngstyle.js`.
يؤدي هذا إلى إيقاف معظم مصرِّف (compiler) الـ templates وتعطيل الإبلاغ عن تشخيصات الـ templates.

يمكن استخدامه لتوجيه مصرِّف الـ templates إلى إنتاج ملفات `.metadata.json` لتوزيعها مع package خاص بـ `npm`. ويتجنب هذا إنتاج ملفات `.ngfactory.js` و`.ngstyle.js` التي لا يمكن توزيعها على `npm`.

### `strictMetadataEmit`

عند ضبطه على `true`، يبلغ عن خطأ في ملف `.metadata.json` إذا كان `"skipMetadataEmit"` مساويًا `false`.
القيمة الافتراضية `false`.
استخدمه فقط عندما يكون `"skipMetadataEmit"` مساويًا `false` و`"skipTemplateCodegen"` مساويًا `true`.

الغرض من هذا الخيار التحقق من ملفات `.metadata.json` الصادرة للـ bundling مع package خاص بـ `npm`.
التحقق (validation) صارم، وقد يُصدر أخطاء لـ metadata لن تسبب أبدًا خطأً عند استخدامها من مصرِّف (compiler) الـ templates.
يمكنك اختيار إخفاء الخطأ الذي يصدره هذا الخيار لرمز مُصدَّر بتضمين `@dynamic` في التعليق الموثّق للرمز.

من المقبول أن تحتوي ملفات `.metadata.json` على أخطاء.
يبلغ مصرِّف الـ templates عن هذه الأخطاء إذا استُخدمت الـ metadata لتحديد محتويات تعليق توضيحي (annotation).
لا يستطيع جامع الـ metadata التنبؤ بالرموز المصممة للاستخدام في تعليق توضيحي. لذلك يُدرج استباقيًا عقد (node) أخطاء في الـ metadata للرموز المُصدَّرة.
ويمكن لمصرِّف الـ templates بعد ذلك استخدام عقد الأخطاء للإبلاغ عن خطأ إذا استُخدمت هذه الرموز.

إذا كان عميل (client) المكتبة ينوي استخدام رمز في تعليق توضيحي، فإن مصرِّف الـ templates لا يبلغ عن ذلك عادةً. بل يُبلَّغ عنه بعد أن يستخدم العميل الرمز فعليًا.
يتيح هذا الخيار اكتشاف هذه الأخطاء أثناء مرحلة بناء المكتبة، ويُستخدم مثلًا في إنتاج مكتبات Angular نفسها.

### `strictInjectionParameters`

عند ضبطه على `true`، يبلغ عن خطأ إذا تعذّر تحديد نوع الحقن لمعامل (parameter) مُقدَّم.
وعند ضبطه على `false`، تنتج معاملات الـ constructor في الأصناف (class) المُعلَّمة بـ `@Injectable` التي يتعذر تحديد نوعها تحذيرًا.
القيمة الموصى بها `true`، لكن القيمة الافتراضية `false`.

عند استخدام أمر Angular CLI المسمى `ng new --strict`، يُضبط على `true` في إعدادات المشروع المُنشأ.

### `strictTemplates`

عند ضبطه على `true`، يفعّل [التحقق الصارم من أنواع الـ templates](tools/cli/template-typecheck#strict-mode).

تتيح لك خيارات الصرامة التي يفعّلها هذا الخيار تشغيل أنواع معينة من التحقق الصارم من أنواع الـ templates وإيقافها.
راجع [استكشاف أخطاء الـ templates وإصلاحها](tools/cli/template-typecheck#troubleshooting-template-errors).
القيمة الافتراضية `true`.

### `strictStandalone`

عند ضبطه على `true`، يبلغ عن خطأ إذا كان أحد الـ components أو الـ directives أو الـ pipes ليس من نوع standalone.

### `trace`

عند ضبطه على `true`، يطبع معلومات إضافية أثناء تصريف الـ templates.
القيمة الافتراضية `false`.

### `typeCheckHostBindings`

عند ضبطه على `true`، يفعّل التحقق من أنواع التعبيرات (expression) في الكائن الحرفي (object literal) `host` والـ decorators `@HostBinding`/`@HostListener` في الـ components والـ directives.
القيمة الافتراضية `true`.

## خيارات سطر الأوامر {#command-line-options}

في معظم الأحيان، تتعامل مع مصرِّف (compiler) Angular بشكل غير مباشر باستخدام [Angular CLI](reference/configs/angular-compiler-options). وعند تصحيح بعض المشكلات، قد تجد من المفيد استدعاء مصرِّف Angular مباشرةً.
يمكنك استخدام الأمر `ngc` الذي يوفّره الـ npm package المسمى `@angular/compiler-cli` لاستدعاء المصرِّف من سطر الأوامر.

الأمر `ngc` هو wrapper حول أمر مصرِّف TypeScript المسمى `tsc`. يُضبط مصرِّف Angular أساسًا عبر `tsconfig.json` بينما يُضبط Angular CLI أساسًا عبر `angular.json`.

إلى جانب ملف الإعدادات، يمكنك أيضًا استخدام [خيارات سطر أوامر `tsc`](https://www.typescriptlang.org/docs/handbook/compiler-options.html) لضبط `ngc`.

[GuideI18nCommonPrepareMarkTextInComponentTemplate]: guide/i18n/prepare#mark-text-in-component-template 'Mark text in component template - Prepare component for translation | Angular'
