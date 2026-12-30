# الترجمة البرمجية المسبقة AOT

يتكون تطبيق Angular أساسًا من الـ components والـ HTML templates الخاصة بها.
ولأن المتصفح لا يستطيع فهم الـ components والـ templates التي يوفّرها Angular مباشرةً، فإن تطبيقات Angular تتطلب عملية ترجمة برمجية (compile) قبل أن تتمكن من العمل في المتصفح.

يحوّل مصرِّف (compiler) Angular المسبق (AOT) شيفرة HTML وTypeScript في Angular إلى شيفرة JavaScript فعّالة أثناء مرحلة البناء، _قبل_ أن ينزّل المتصفح تلك الشيفرة ويشغّلها.
وتوفّر ترجمة تطبيقك أثناء عملية البناء عرضًا أسرع في المتصفح.

يشرح هذا الدليل كيفية تحديد الـ metadata وتطبيق خيارات المصرِّف المتاحة لترجمة تطبيقاتك بكفاءة باستخدام مصرِّف AOT.

HELPFUL: [شاهد Alex Rickabaugh وهو يشرح مصرِّف Angular](https://www.youtube.com/watch?v=anphffaCZrQ) في مؤتمر AngularConnect 2019.

إليك بعض الأسباب التي قد تدفعك إلى استخدام AOT.

| الأسباب                                 | التفاصيل                                                                                                                                                                                                                                           |
| :-------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| عرض أسرع                                | مع AOT، ينزّل المتصفح نسخة من التطبيق مصرِّفة مسبقًا. يحمّل المتصفح شيفرة قابلة للتنفيذ، فيمكنه عرض التطبيق فورًا دون انتظار ترجمة التطبيق أولًا.                                                                                                 |
| طلبات غير متزامنة أقل                   | _يضمّن_ المصرِّف الـ HTML templates وأوراق أنماط CSS الخارجية داخل شيفرة JavaScript الخاصة بالتطبيق، مما يلغي طلبات ajax المنفصلة لتلك الملفات المصدرية.                                                                                                   |
| حجم أصغر لتنزيل إطار عمل Angular        | لا حاجة إلى تنزيل مصرِّف Angular إذا كان التطبيق مصرِّفًا بالفعل. يشكّل المصرِّف نحو نصف Angular نفسه، ولذلك فإن حذفه يقلّص حمولة التطبيق تقليصًا كبيرًا.                                                                                            |
| اكتشاف أخطاء الـ templates مبكرًا       | يكتشف مصرِّف AOT أخطاء الـ binding في الـ templates ويبلّغ عنها أثناء خطوة البناء قبل أن يراها المستخدمون.                                                                                                                                                 |
| أمان أفضل                               | يترجم AOT الـ HTML templates والـ components إلى ملفات JavaScript قبل وقت طويل من تقديمها إلى العميل (client). ومع عدم وجود templates تُقرأ، وعدم وجود تقييم محفوف بالمخاطر لشيفرة HTML أو JavaScript من جهة العميل، تقلّ فرص هجمات الحقن.                                  |

## اختيار المصرِّف {#choosing-a-compiler}

يوفّر Angular طريقتين لترجمة تطبيقك:

| ترجمة Angular                     | التفاصيل                                                                             |
| :-------------------------------- | :----------------------------------------------------------------------------------- |
| الترجمة الفورية \(JIT\)           | تترجم تطبيقك في المتصفح وقت التشغيل (runtime). وكانت هي الافتراضية حتى Angular 8.              |
| الترجمة المسبقة \(AOT\)           | تترجم تطبيقك ومكتباتك وقت البناء (build time). وهي الافتراضية ابتداءً من Angular 9.               |

عند تشغيل أمر CLI [`ng build`](cli/build) \(للبناء فقط\) أو [`ng serve`](cli/serve) \(للبناء والتشغيل محليًا\)، يعتمد نوع الترجمة \(JIT أو AOT\) على قيمة الخاصية `aot` في إعدادات البناء المحددة في `angular.json`.
وافتراضيًا، تُضبط `aot` على `true` في تطبيقات CLI الجديدة.

راجع [مرجع أوامر CLI](cli) و[بناء تطبيقات Angular وتشغيلها](tools/cli/build) لمزيد من المعلومات.

## كيف تعمل AOT {#how-aot-works}

يستخرج مصرِّف (compiler) Angular المسبق **الـ metadata** لتفسير أجزاء التطبيق التي يُفترض أن يديرها Angular.
يمكنك تحديد الـ metadata صراحةً في **الـ decorators** مثل `@Component()`، أو ضمنيًا في تصريحات الـ constructor للأصناف (class) المزخرَفة.
ويخبر الـ metadata Angular بكيفية إنشاء نسخ من أصناف تطبيقك والتفاعل معها وقت التشغيل (runtime).

تعتمد الشيفرة التي يولّدها مصرِّف AOT على مجموعة من الـ APIs الداخلية الخاصة بوقت التشغيل تُعرف باسم **Compiler ABI (Application Binary Interface)**. ويحافظ Angular على استقرار ABI عبر جميع إصدارات التصحيح ضمن إصدار ثانوي واحد من إطار العمل (framework). وهذا يضمن أن التطبيقات أو المكتبات المختلفة المبنية بإصدارات تصحيح مختلفة من الإصدار الثانوي نفسه يمكنها مشاركة وقت تشغيل Angular واحد بأمان عند التنفيذ.

في المثال التالي، يخبر كائن (object) الـ metadata `@Component()` والـ constructor الخاص بالصنف Angular بكيفية إنشاء نسخة من `Typical` وعرضها.

```angular-ts
@Component({
  selector: 'app-typical',
  template: '<div>A typical component for {{data().name}}</div>',
})
export class Typical {
  data = input.required<TypicalData>();
  private someService = inject(SomeService);
}
```

يستخرج مصرِّف Angular الـ metadata _مرة واحدة_، ويولّد _factory_ لـ `Typical`.
وعندما يحتاج إلى إنشاء نسخة من `Typical`، يستدعي Angular الـ factory، الذي ينتج عنصرًا (element) مرئيًا جديدًا مربوطًا بنسخة جديدة من صنف الـ component مع الـ dependency المحقون.

### مراحل الترجمة {#compilation-phases}

تتكون ترجمة AOT من ثلاث مراحل.

|     | المرحلة                      | التفاصيل                                                                                                                                                                                                                                                                                                                                         |
| :-- | :--------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | تحليل الشيفرة                | في هذه المرحلة، ينشئ مصرِّف (compiler) TypeScript و_جامع AOT_ (AOT collector) تمثيلًا للشيفرة المصدرية. ولا يحاول الجامع تفسير الـ metadata الذي يجمعه، بل يمثّله بأفضل ما يستطيع ويسجّل الأخطاء عندما يكتشف مخالفة لصياغة (syntax) الـ metadata.                                                                                                              |
| 2   | توليد الشيفرة                | في هذه المرحلة، يفسّر `StaticReflector` في المصرِّف الـ metadata المجموع في المرحلة 1، ويجري تحققًا (validation) إضافيًا منه، ويرمي خطأً إذا اكتشف مخالفة لقيود الـ metadata.                                                                                                                                                                          |
| 3   | التحقق من أنواع الـ templates | في هذه المرحلة، يستخدم _مصرِّف الـ templates_ في Angular مصرِّف TypeScript للتحقق من تعبيرات (expression) الـ binding في الـ templates. ويكون التحقق الصارم في هذه المرحلة مفعّلًا افتراضيًا، ويتحكم فيه خيار الإعدادات `strictTemplates`؛ راجع [خيارات مصرِّف Angular](reference/configs/angular-compiler-options). |

### قيود الـ metadata {#metadata-restrictions}

يُكتب الـ metadata بمجموعة _جزئية_ من TypeScript يجب أن تلتزم بالقيود العامة التالية:

- اقتصر في [صياغة (syntax) التعبيرات (expression)](#expression-syntax-limitations) على المجموعة الجزئية المدعومة من JavaScript
- لا تُشِر إلا إلى الرموز المصدَّرة بعد [طي الشيفرة](#code-folding)
- لا تستدعِ إلا [الدوال (function) المدعومة](#supported-classes-and-functions) من المصرِّف (compiler)
- يجب أن تكون الـ inputs/outputs وأعضاء الصنف (class) المربوطة بالبيانات عامة (public) أو محمية (protected). للمزيد من الإرشادات والتعليمات حول تجهيز تطبيق للترجمة المسبقة، راجع [Angular: كتابة تطبيقات ملائمة لـ AOT](https://medium.com/sparkles-blog/angular-writing-aot-friendly-applications-7b64c8afbe3f).

HELPFUL: تحدث أخطاء الترجمة المسبقة عادةً بسبب metadata لا يتوافق مع متطلبات المصرِّف \(كما هو موضح بتفصيل أكبر أدناه\).
للمساعدة في فهم هذه المشكلات وحلها، راجع [أخطاء الـ metadata في AOT](tools/cli/aot-metadata-errors).

### ضبط الترجمة المسبقة {#configuring-aot-compilation}

يمكنك تقديم خيارات في [ملف إعدادات TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) الذي يتحكم في عملية الترجمة.
راجع [خيارات مصرِّف (compiler) Angular](reference/configs/angular-compiler-options) للاطلاع على قائمة كاملة بالخيارات المتاحة.

## المرحلة 1: تحليل الشيفرة {#phase-1-code-analysis}

يقوم مصرِّف (compiler) TypeScript ببعض العمل التحليلي في المرحلة الأولى.
فهو يُصدر _ملفات تعريف الأنواع_ `.d.ts` التي تحتوي على معلومات الأنواع التي يحتاجها مصرِّف AOT لتوليد شيفرة التطبيق.
وفي الوقت نفسه، يحلل **جامع** AOT الـ metadata المسجَّل في الـ decorators الخاصة بـ Angular، ويُخرج معلومات الـ metadata في ملفات **`.metadata.json`**، ملف واحد لكل ملف `.d.ts`.

يمكنك أن تتصور `.metadata.json` على أنه رسم توضيحي للبنية العامة للـ metadata الخاص بالـ decorator، ممثَّلًا بصورة [شجرة صياغة مجردة (AST)](https://en.wikipedia.org/wiki/Abstract_syntax_tree).

HELPFUL: يصف ملف [schema.ts](https://github.com/angular/angular/blob/12.2.x/packages/compiler-cli/src/metadata/schema.ts) في Angular تنسيق JSON بوصفه مجموعة من واجهات TypeScript (interface).

### قيود صياغة التعبيرات {#expression-syntax-limitations}

لا يفهم جامع AOT إلا مجموعة جزئية من JavaScript.
عرّف كائنات (object) الـ metadata بالصياغة (syntax) المحدودة التالية:

| الصياغة                                  | مثال                                                       |
| :--------------------------------------- | :--------------------------------------------------------- |
| كائن حرفي                                | `{cherry: true, apple: true, mincemeat: false}`            |
| مصفوفة حرفية                             | `['cherries', 'flour', 'sugar']`                           |
| النشر (spread) في مصفوفة حرفية           | `['apples', 'flour', …]`                                   |
| الاستدعاءات                              | `bake(ingredients)`                                        |
| New                                      | `new Oven()`                                               |
| الوصول إلى خاصية                         | `pie.slice`                                                |
| فهرس المصفوفة                            | `ingredients[0]`                                           |
| مرجع المعرِّف                            | `Component`                                                |
| نص قالبي                                 | <code>`pie is ${multiplier} times better than cake`</code> |
| نص حرفي                                  | `'pi'`                                                     |
| رقم حرفي                                 | `3.14153265`                                               |
| قيمة منطقية حرفية                        | `true`                                                     |
| null حرفي                                | `null`                                                     |
| operator بادئ مدعوم                      | `!cake`                                                    |
| operator ثنائي مدعوم                      | `a+b`                                                      |
| operator شرطي                          | `a ? b : c`                                                |
| الأقواس                                  | `(a+b)`                                                    |

إذا استخدم تعبير (expression) صياغة غير مدعومة، يكتب الجامع عقدة (node) خطأ في ملف `.metadata.json`.
ويبلّغ المصرِّف (compiler) لاحقًا عن الخطأ إذا احتاج إلى تلك القطعة من الـ metadata لتوليد شيفرة التطبيق.

HELPFUL: إذا أردت أن يبلّغ `ngc` عن أخطاء الصياغة فورًا بدلًا من إنتاج ملف `.metadata.json` يحتوي على أخطاء، فعيّن الخيار `strictMetadataEmit` في ملف إعدادات TypeScript.

```json

"angularCompilerOptions": {
  …
  "strictMetadataEmit" : true
}

```

تستخدم مكتبات Angular هذا الخيار لضمان نظافة جميع ملفات `.metadata.json` في Angular، ومن أفضل الممارسات أن تفعل الأمر نفسه عند بناء مكتباتك الخاصة.

### طي الشيفرة {#code-folding}

لا يستطيع المصرِّف (compiler) حل المراجع إلا إلى الرموز **_المصدَّرة_**.
غير أن الجامع يستطيع تقييم التعبير (expression) أثناء الجمع وتسجيل النتيجة في `.metadata.json` بدلًا من التعبير الأصلي.
ويتيح لك ذلك استخدامًا محدودًا للرموز غير المصدَّرة داخل التعبيرات.

على سبيل المثال، يستطيع الجامع تقييم التعبير `1 + 2 + 3 + 4` واستبداله بالنتيجة `10`.
تسمى هذه العملية _الطي_ (folding).
والتعبير الذي يمكن اختزاله بهذه الطريقة يسمى _قابلًا للطي_.

يستطيع الجامع تقييم المراجع إلى تصريحات `const` المحلية في الـ module وتصريحات `var` و`let` المهيّأة بقيمة، فيزيلها فعليًا من ملف `.metadata.json`.

تأمّل تعريف الـ component التالي:

```angular-ts
const template = '<div>{{hero().name}}</div>';

@Component({
  selector: 'app-hero',
  template: template,
})
export class Hero {
  hero = input.required<Hero>();
}
```

لم يكن المصرِّف ليتمكن من الإشارة إلى الثابت `template` لأنه غير مصدَّر.
غير أن الجامع يستطيع طي الثابت `template` في تعريف الـ metadata بتضمين محتوياته مباشرةً.
وتكون النتيجة كما لو أنك كتبت:

```angular-ts
@Component({
  selector: 'app-hero',
  template: '<div>{{hero().name}}</div>',
})
export class Hero {
  hero = input.required<Hero>();
}
```

لم يعد هناك مرجع إلى `template`، ولذلك لا يوجد ما يزعج المصرِّف عندما يفسّر لاحقًا مخرجات _الجامع_ في `.metadata.json`.

يمكنك أن تمضي بهذا المثال خطوة أبعد بتضمين الثابت `template` في تعبير آخر:

```angular-ts
const template = '<div>{{hero().name}}</div>';

@Component({
  selector: 'app-hero',
  template: template + '<div>{{hero().title}}</div>',
})
export class Hero {
  hero = input.required<Hero>();
}
```

يختزل الجامع هذا التعبير إلى النص _المطوي_ المكافئ له:

```angular-ts
'<div>{{hero().name}}</div><div>{{hero().title}}</div>';
```

#### الصياغة القابلة للطي {#foldable-syntax}

يصف الجدول التالي التعبيرات (expression) التي يستطيع الجامع طيها والتي لا يستطيع:

| الصياغة                          | قابلة للطي                               |
| :------------------------------- | :--------------------------------------- |
| كائن حرفي                        | نعم                                      |
| مصفوفة حرفية                     | نعم                                      |
| النشر (spread) في مصفوفة حرفية   | لا                                       |
| الاستدعاءات                      | لا                                       |
| New                              | لا                                       |
| الوصول إلى خاصية                 | نعم، إذا كان الهدف قابلًا للطي           |
| فهرس المصفوفة                    | نعم، إذا كان الهدف والفهرس قابلين للطي   |
| مرجع المعرِّف                    | نعم، إذا كان مرجعًا إلى متغير محلي       |
| قالب نصي بلا استبدالات           | نعم                                      |
| قالب نصي مع استبدالات            | نعم، إذا كانت الاستبدالات قابلة للطي     |
| نص حرفي                          | نعم                                      |
| رقم حرفي                         | نعم                                      |
| قيمة منطقية حرفية                | نعم                                      |
| null حرفي                        | نعم                                      |
| operator بادئ مدعوم              | نعم، إذا كان المعامَل قابلًا للطي        |
| operator ثنائي مدعوم              | نعم، إذا كان الطرفان قابلين للطي         |
| operator شرطي                  | نعم، إذا كان الشرط قابلًا للطي           |
| الأقواس                          | نعم، إذا كان التعبير قابلًا للطي         |

إذا لم يكن التعبير قابلًا للطي، يكتبه الجامع في `.metadata.json` بصورة [AST](https://en.wikipedia.org/wiki/Abstract_syntax_tree) ليحله المصرِّف (compiler).

## المرحلة 2: توليد الشيفرة {#phase-2-code-generation}

لا يحاول الجامع فهم الـ metadata الذي يجمعه ويُخرجه إلى `.metadata.json`.
بل يمثّله بأفضل ما يستطيع ويسجّل الأخطاء عندما يكتشف مخالفة لصياغة (syntax) الـ metadata.
ومهمة المصرِّف (compiler) هي تفسير `.metadata.json` في مرحلة توليد الشيفرة.

يفهم المصرِّف جميع أشكال الصياغة التي يدعمها الجامع، لكنه قد يرفض metadata صحيحًا _من حيث الصياغة_ إذا كانت _دلالته_ تخالف قواعد المصرِّف.

### الرموز العامة أو المحمية {#public-or-protected-symbols}

لا يستطيع المصرِّف (compiler) أن يُشير إلا إلى _الرموز المصدَّرة_.

- يجب أن تكون أعضاء صنف (class) الـ component المزخرَفة عامة (public) أو محمية (protected).
  لا يمكنك جعل خاصية `input()` خاصة (private).

- ويجب أيضًا أن تكون الخصائص (property) المربوطة بالبيانات عامة أو محمية

### الأصناف والدوال المدعومة {#supported-classes-and-functions}

يستطيع الجامع تمثيل استدعاء دالة (function) أو إنشاء كائن (object) باستخدام `new` ما دامت الصياغة (syntax) صالحة.
غير أن المصرِّف (compiler) قد يرفض لاحقًا توليد استدعاء لدالة _معيّنة_ أو إنشاء كائن _معيّن_.

لا يستطيع المصرِّف إنشاء نسخ إلا من أصناف (class) معيّنة، ولا يدعم إلا الـ decorators الأساسية، ولا يدعم إلا استدعاءات وحدات الماكرو (macro) \(الدوال أو دوال الأصناف الثابتة\) التي تُرجع تعبيرات (expression).

| إجراء المصرِّف           | التفاصيل                                                                                                                              |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| النسخ الجديدة           | لا يسمح المصرِّف إلا بالـ metadata الذي ينشئ نسخًا من الصنف `InjectionToken` من `@angular/core`.                                  |
| الـ decorators المدعومة | لا يدعم المصرِّف إلا الـ metadata الخاص بـ [الـ decorators الخاصة بـ Angular في الـ module `@angular/core`](/api?type=decorator).     |

### استدعاءات الدوال ودوال الأصناف الثابتة {#functions-and-static-method-calls}

يقبل الجامع أي دالة (function) أو دالة صنف ثابتة (static) تحتوي على عبارة `return` واحدة.
غير أن المصرِّف (compiler) لا يدعم إلا وحدات الماكرو (macro) على شكل دوال أو دوال أصناف ثابتة تُرجع _تعبيرًا_ (expression).

على سبيل المثال، تأمّل الدالة التالية:

```ts
export function wrapInArray<T>(value: T): T[] {
  return [value];
}
```

يمكنك استدعاء `wrapInArray` في تعريف metadata لأنها تُرجع قيمة تعبير يتوافق مع المجموعة الجزئية المقيَّدة من JavaScript التي يدعمها المصرِّف.

قد تستخدم `wrapInArray()` على هذا النحو:

```ts
@NgModule({
  declarations: wrapInArray(Typical),
})
export class TypicalModule {}
```

ويعامل المصرِّف هذا الاستخدام كما لو أنك كتبت:

```ts
@NgModule({
  declarations: [Typical],
})
export class TypicalModule {}
```

يصدّر [`RouterModule`](api/router/RouterModule) في Angular دالتي صنف ثابتتين من نوع الماكرو، هما `forRoot` و`forChild`، للمساعدة في التصريح عن الـ root routes والـ routes الأبناء (child).
راجع [الشيفرة المصدرية](https://github.com/angular/angular/blob/main/packages/router/src/router_module.ts#L139 'RouterModule.forRoot source code')
لهاتين الدالتين لترى كيف يمكن لوحدات الماكرو أن تبسّط ضبط [NgModules](guide/ngmodules/overview) المعقدة.

## المرحلة 3: التحقق من أنواع الـ templates {#phase-3-template-type-checking}

من أكثر ميزات مصرِّف (compiler) Angular فائدةً قدرته على التحقق من أنواع التعبيرات (expression) داخل الـ templates، واكتشاف أي أخطاء قبل أن تتسبب في أعطال وقت التشغيل (runtime).
في مرحلة التحقق من أنواع الـ templates، يستخدم مصرِّف الـ templates في Angular مصرِّف TypeScript للتحقق (validation) من تعبيرات الـ binding في الـ templates.

ويكون التحقق الصارم في هذه المرحلة مفعّلًا افتراضيًا، ويتحكم فيه خيار المصرِّف `"strictTemplates"` ضمن `"angularCompilerOptions"` في ملف إعدادات TypeScript للمشروع
(راجع [خيارات مصرِّف Angular](reference/configs/angular-compiler-options)).

يُنتج التحقق من الـ templates رسائل خطأ عند اكتشاف خطأ في النوع في تعبير binding
داخل الـ template، على غرار الطريقة التي يبلّغ بها مصرِّف TypeScript عن أخطاء الأنواع في الشيفرة الموجودة في ملف
`.ts`.

على سبيل المثال، تأمّل الـ component التالي:

```angular-ts
@Component({
  selector: 'my-component',
  template: '{{person.addresss.street}}',
})
class MyComponent {
  person?: Person;
}
```

ينتج عن ذلك الخطأ التالي:

```shell {hideCopy}

my.component.ts.MyComponent.html(1,1): : Property 'addresss' does not exist on type 'Person'. Did you mean 'address'?

```

اسم الملف المذكور في رسالة الخطأ، `my.component.ts.MyComponent.html`، هو ملف اصطناعي
يولّده مصرِّف الـ templates ويحتوي على محتويات الـ template الخاص بالصنف `MyComponent`.
ولا يكتب المصرِّف هذا الملف على القرص أبدًا.
أرقام السطر والعمود نسبية إلى نص الـ template في التعليق التوضيحي `@Component` للصنف (class)، وهو `MyComponent` في هذه الحالة.
وإذا كان الـ component يستخدم `templateUrl` بدلًا من `template`، فيُبلَّغ عن الأخطاء في ملف HTML الذي يشير إليه `templateUrl` بدلًا من ملف اصطناعي.

موضع الخطأ هو بداية العقدة (node) النصية التي تحتوي على تعبير الـ interpolation المتضمن للخطأ.
وإذا كان الخطأ في binding لسمة (attribute) مثل `[value]="person.address.street"`، فإن موضع
الخطأ هو موضع السمة التي تحتوي على الخطأ.

يستخدم التحقق مدقِّق أنواع TypeScript والخيارات المقدَّمة إلى مصرِّف TypeScript للتحكم في مدى تفصيل التحقق من الأنواع.
على سبيل المثال، إذا كان خيار TypeScript المسمى `strictNullChecks` مفعّلًا، فسيُبلَّغ أيضًا عن الخطأ

```shell {hideCopy}

my.component.ts.MyComponent.html(1,1): : Object is possibly 'undefined'

```

إلى جانب رسالة الخطأ المذكورة أعلاه.

### تضييق الأنواع {#type-narrowing}

يُستخدم التعبير (expression) المستعمل في الـ directive `ngIf` لتضييق اتحادات الأنواع في مصرِّف (compiler) الـ templates في
Angular، بالطريقة نفسها التي يعمل بها تعبير `if` في TypeScript.
على سبيل المثال، لتجنب الخطأ `Object is possibly 'undefined'` في الـ template أعلاه، عدّله بحيث لا يُصدر الـ interpolation إلا إذا كانت قيمة `person` مهيّأة كما هو موضح أدناه:

```angular-ts
@Component({
  selector: 'my-component',
  template: '<span *ngIf="person"> {{person.address.street}} </span>',
})
class MyComponent {
  person?: Person;
}
```

يتيح استخدام `*ngIf` لمصرِّف TypeScript أن يستنتج أن `person` المستخدم في تعبير الـ binding لن يكون `undefined` أبدًا.

لمزيد من المعلومات حول تضييق أنواع الـ inputs، راجع [تحسين التحقق من أنواع الـ templates لـ directives مخصصة](/guide/directives/structural-directives#improving-template-type-checking-for-custom-directives).

### الـ operator الخاص بتأكيد النوع غير الفارغ {#non-null-type-assertion-operator}

استخدم الـ operator الخاص بتأكيد النوع غير الفارغ (non-null) لإسكات الخطأ `Object is possibly 'undefined'` عندما يكون استخدام `*ngIf` غير ملائم، أو عندما يضمن قيد ما في الـ component أن التعبير (expression) لن يكون فارغًا أبدًا وقت إجراء الـ interpolation على تعبير الـ binding.

في المثال التالي، تُعيَّن الخاصيتان `person` و`address` معًا دائمًا، مما يعني أن `address` لا يكون فارغًا أبدًا ما دام `person` غير فارغ.
لا توجد طريقة ملائمة لوصف هذا القيد لـ TypeScript ومصرِّف (compiler) الـ templates، لكن الخطأ يُسكَت في المثال باستخدام `address!.street`.

```angular-ts
@Component({
  selector: 'my-component',
  template: '<span *ngIf="person"> {{person.name}} lives on {{address!.street}} </span>',
})
class MyComponent {
  person?: Person;
  address?: Address;

  setData(person: Person, address: Address) {
    this.person = person;
    this.address = address;
  }
}
```

ينبغي استخدام الـ operator الخاص بتأكيد عدم الفراغ باعتدال، لأن إعادة هيكلة الـ component قد تكسر هذا القيد.

في هذا المثال، يوصى بتضمين التحقق من `address` في `*ngIf` كما هو موضح أدناه:

```angular-ts
@Component({
  selector: 'my-component',
  template: '<span *ngIf="person && address"> {{person.name}} lives on {{address.street}} </span>',
})
class MyComponent {
  person?: Person;
  address?: Address;

  setData(person: Person, address: Address) {
    this.person = person;
    this.address = address;
  }
}
```
