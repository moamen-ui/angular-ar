# مقدمة إلى الرسوم المتحركة في Angular

IMPORTANT: أصبح الـ package `@angular/animations` مهملًا (deprecated) الآن. يوصي فريق Angular باستخدام CSS الأصلية مع `animate.enter` و`animate.leave` للرسوم المتحركة في كل شيفرة جديدة. اعرف المزيد في [دليل الرسوم المتحركة](guide/animations) الجديد الخاص بالدخول والخروج. وانظر أيضًا [الانتقال من الـ package الخاص بالرسوم المتحركة في Angular](guide/animations/migration) لتعرف كيف يمكنك البدء بالانتقال إلى رسوم CSS المتحركة الخالصة في تطبيقاتك.

توفّر الرسوم المتحركة إيهامًا بالحركة: إذ تتغير أنماط عناصر (element) HTML مع مرور الوقت.
يمكن للرسوم المتحركة المصمَّمة جيدًا أن تجعل تطبيقك أكثر بديهية وجاذبية، لكنها ليست مجرد زينة.
ويمكن للرسوم المتحركة أن تحسّن تطبيقك وتجربة المستخدم بعدة طرق:

- من دون الرسوم المتحركة، قد تبدو انتقالات صفحات الويب مفاجئة ومزعجة
- تعزّز الحركة تجربة المستخدم كثيرًا، فالرسوم المتحركة تمنح المستخدمين فرصة لملاحظة استجابة (response) التطبيق لأفعالهم
- الرسوم المتحركة الجيدة تلفت انتباه المستخدم بصورة بديهية إلى حيث يلزم

عادةً ما تتضمن الرسوم المتحركة عدة _تحولات_ في الأنماط مع مرور الوقت.
فيمكن لعنصر HTML أن يتحرك، أو يغيّر لونه، أو يكبر أو يصغر، أو يتلاشى، أو ينزلق خارج الصفحة.
ويمكن أن تحدث هذه التغييرات في وقت واحد أو بالتتابع. ويمكنك التحكم في توقيت كل تحوّل.

نظام الرسوم المتحركة في Angular مبني على وظائف CSS، مما يعني أنه يمكنك تحريك أي خاصية (property) يعدّها المتصفح قابلة للتحريك.
ويشمل ذلك المواضع والأحجام والتحويلات والألوان والحدود وغيرها.
ويحتفظ W3C بقائمة بالخصائص القابلة للتحريك في صفحته [CSS Transitions](https://www.w3.org/TR/css-transitions-1).

## حول هذا الدليل {#about-this-guide}

يغطي هذا الدليل ميزات الرسوم المتحركة الأساسية في Angular لتبدأ بإضافة رسوم Angular المتحركة إلى مشروعك.

## البدء {#getting-started}

الـ modules الرئيسية للرسوم المتحركة في Angular هي `@angular/animations` و`@angular/platform-browser`.

للبدء بإضافة رسوم Angular المتحركة إلى مشروعك، استورد الـ modules الخاصة بالرسوم المتحركة إلى جانب وظائف Angular القياسية.

<docs-workflow>
<docs-step title="تفعيل الـ module الخاص بالرسوم المتحركة {#enabling-the-animations-module}">
استورد `provideAnimationsAsync` من `@angular/platform-browser/animations/async` وأضفه إلى قائمة الـ providers في استدعاء الدالة `bootstrapApplication`.

```ts {header: "Enabling Animations", linenums}
bootstrapApplication(AppComponent, {
  providers: [provideAnimationsAsync()],
});
```

<docs-callout important title="إذا كنت تحتاج إلى رسوم متحركة فورية في تطبيقك">
  إذا كنت تحتاج إلى أن تحدث رسوم متحركة فور تحميل تطبيقك،
  فسيلزمك التبديل إلى الـ module الخاص بالرسوم المتحركة الذي يُحمَّل بأسلوب eager. استورد `provideAnimations`
  من `@angular/platform-browser/animations` بدلًا من ذلك، واستخدم `provideAnimations` **بدلًا من**
  `provideAnimationsAsync` في استدعاء الدالة `bootstrapApplication`.
</docs-callout>

في التطبيقات المبنية على `NgModule`، استورد `BrowserAnimationsModule`، الذي يضيف قدرات الرسوم المتحركة إلى الـ root module للتطبيق في Angular.

<docs-code header="app.module.ts" path="adev/src/content/examples/animations/src/app/app.module.1.ts"/>
</docs-step>
<docs-step title="استيراد دوال الرسوم المتحركة إلى ملفات الـ components {#importing-animation-functions-into-component-files}">
إذا كنت تخطط لاستخدام دوال (function) رسوم متحركة محددة في ملفات الـ components، فاستورد تلك الدوال من `@angular/animations`.

<docs-code header="app.ts" path="adev/src/content/examples/animations/src/app/app.ts" region="imports"/>

اطّلع على جميع [دوال الرسوم المتحركة المتاحة](guide/legacy-animations#animations-api-summary) في نهاية هذا الدليل.

</docs-step>
<docs-step title="إضافة خاصية الـ metadata الخاص بالرسوم المتحركة {#adding-the-animation-metadata-property}">
في ملف الـ component، أضف خاصية (property) metadata باسم `animations:` داخل الـ decorator `@Component()`.
وتضع الـ trigger الذي يعرّف رسمًا متحركًا داخل خاصية الـ metadata `animations`.

<docs-code header="app.ts" path="adev/src/content/examples/animations/src/app/app.ts" region="decorator"/>
</docs-step>
</docs-workflow>

## تحريك انتقال {#animating-a-transition}

لنحرّك انتقالًا يغيّر عنصر (element) HTML واحدًا من حالة (state) إلى أخرى.
فمثلًا، يمكنك تحديد أن يعرض زر إما **Open** أو **Closed** بناءً على آخر إجراء للمستخدم.
عندما يكون الزر في الحالة `open`، يكون مرئيًا وأصفر.
وعندما يكون في الحالة `closed`، يكون شبه شفاف وأزرق.

في HTML، تُضبط هذه السمات (attribute) باستخدام أنماط CSS العادية مثل اللون والعتامة (opacity).
وفي Angular، استخدم الدالة `style()` لتحديد مجموعة من أنماط CSS لاستخدامها مع الرسوم المتحركة.
اجمع مجموعة من الأنماط في حالة رسوم متحركة، وأعط الحالة اسمًا، مثل `open` أو `closed`.

HELPFUL: لننشئ component جديدًا باسم `open-close` لنحرّكه بانتقالات بسيطة.

نفّذ الأمر التالي في الطرفية لتوليد الـ component:

```shell
ng g component open-close
```

سينشئ هذا الأمر الـ component في `src/app/open-close.ts`.

### حالة الرسوم المتحركة وأنماطها {#animation-state-and-styles}

استخدم دالة Angular [`state()`](api/animations/state) لتعريف حالات (state) مختلفة تُستدعى في نهاية كل انتقال.
تأخذ هذه الدالة (function) وسيطتين (argument):
اسمًا فريدًا مثل `open` أو `closed`، ودالة `style()`.

استخدم الدالة `style()` لتعريف مجموعة من الأنماط المرتبطة باسم حالة معين.
يجب استخدام _camelCase_ لسمات (attribute) الأنماط التي تحتوي على شرطات، مثل `backgroundColor`، أو وضعها بين علامتي اقتباس، مثل `'background-color'`.

لنرَ كيف تعمل دالة Angular [`state()`](api/animations/state) مع الدالة `style⁣­(⁠)` لضبط سمات أنماط CSS.
في مقتطف الشيفرة هذا، تُضبط عدة سمات أنماط في الوقت نفسه للحالة.
في الحالة `open`، يكون ارتفاع الزر 200 بكسل، وعتامته 1، ولون خلفيته أصفر.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="state1"/>

وفي حالة `closed` التالية، يكون ارتفاع الزر 100 بكسل، وعتامته 0.8، ولون خلفيته أزرق.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="state2"/>

### الانتقالات والتوقيت {#transitions-and-timing}

في Angular، يمكنك ضبط عدة أنماط من دون أي رسوم متحركة.
لكن من دون مزيد من التحسين، يتحول الزر فورًا بلا تلاشٍ ولا انكماش ولا أي مؤشر مرئي آخر على حدوث تغيير.

لجعل التغيير أقل مفاجأة، تحتاج إلى تعريف _انتقال_ للرسوم المتحركة يحدد التغييرات التي تحدث بين حالة (state) وأخرى خلال مدة من الزمن.
تقبل الدالة `transition()` وسيطتين (argument):
تقبل الوسيطة الأولى تعبيرًا (expression) يحدد الاتجاه بين حالتي الانتقال، وتقبل الوسيطة الثانية خطوة `animate()` واحدة أو سلسلة منها.

استخدم الدالة `animate()` لتحديد مدة الانتقال وتأخيره ومنحنى تسارعه (easing)، ولتعيين دالة (function) الأنماط التي تحدد الأنماط أثناء حدوث الانتقالات.
واستخدم الدالة `animate()` لتعريف الدالة `keyframes()` للرسوم المتحركة متعددة الخطوات.
وتوضع هذه التعريفات في الوسيطة الثانية للدالة `animate()`.

#### الـ metadata الخاص بالرسوم المتحركة: المدة والتأخير ومنحنى التسارع {#animation-metadata-duration-delay-and-easing}

تقبل الدالة `animate()` \(الوسيطة الثانية لدالة الانتقال\) معاملي (parameter) الإدخال `timings` و`styles`.

يأخذ المعامل `timings` إما رقمًا أو سلسلة نصية (string) مكوّنة من ثلاثة أجزاء.

```ts
animate(duration);
```

أو

```ts
animate('duration delay easing');
```

الجزء الأول، `duration`، مطلوب.
يمكن التعبير عن المدة بالميلي ثانية كرقم من دون علامتي اقتباس، أو بالثواني مع علامتي اقتباس ومحدد للوقت.
فمثلًا، يمكن التعبير عن مدة عُشر ثانية كما يلي:

- كرقم مجرد، بالميلي ثانية:
  `100`

- في سلسلة نصية، بالميلي ثانية:
  `'100ms'`

- في سلسلة نصية، بالثواني:
  `'0.1s'`

للوسيطة الثانية (argument)، `delay`، صياغة `duration` نفسها.
على سبيل المثال:

- الانتظار 100ms ثم التشغيل مدة 200ms: `'0.2s 100ms'`

تتحكم الوسيطة الثالثة، `easing`، في كيفية [تسارع الرسوم المتحركة وتباطئها](https://easings.net) أثناء تشغيلها.
فمثلًا، تجعل `ease-in` الرسوم المتحركة تبدأ ببطء، ثم تزداد سرعتها مع تقدمها.

- الانتظار 100ms، ثم التشغيل مدة 200ms.
  استخدم منحنى تباطؤ للبدء بسرعة ثم التباطؤ تدريجيًا حتى السكون:
  `'0.2s 100ms ease-out'`

- التشغيل مدة 200ms من دون تأخير.
  استخدم منحنى قياسيًا للبدء ببطء، والتسارع في المنتصف، ثم التباطؤ تدريجيًا في النهاية:
  `'0.2s ease-in-out'`

- البدء فورًا، والتشغيل مدة 200ms.
  استخدم منحنى تسارع للبدء ببطء والانتهاء بأقصى سرعة:
  `'0.2s ease-in'`

HELPFUL: انظر موضوع [منحنيات التسارع الطبيعية](https://material.io/design/motion/speed.html#easing) في موقع Material Design للاطلاع على معلومات عامة عن منحنيات التسارع (easing).

يقدم هذا المثال انتقال حالة (state) من `open` إلى `closed` مع انتقال مدته ثانية واحدة بين الحالتين.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="transition1"/>

في مقتطف الشيفرة السابق، يشير الـ operator `=>` إلى انتقالات أحادية الاتجاه، أما `<=>` فثنائي الاتجاه.
وضمن الانتقال، تحدد `animate()` المدة التي يستغرقها الانتقال.
وفي هذه الحالة، يستغرق تغيّر الحالة من `open` إلى `closed` ثانية واحدة، يُعبَّر عنها هنا بـ `1s`.

يضيف هذا المثال انتقال حالة من الحالة `closed` إلى الحالة `open` مع رسم متحرك للانتقال مدته 0.5 ثانية.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="transition2"/>

HELPFUL: بعض الملاحظات الإضافية حول استخدام الأنماط ضمن الدالتين [`state`](api/animations/state) و`transition`.

- استخدم [`state()`](api/animations/state) لتعريف الأنماط المطبَّقة في نهاية كل انتقال، فهي تبقى بعد اكتمال الرسوم المتحركة
- استخدم `transition()` لتعريف الأنماط الوسيطة التي تخلق إيهام الحركة أثناء الرسوم المتحركة
- عندما تكون الرسوم المتحركة معطلة، يمكن تخطي أنماط `transition()`، لكن لا يمكن تخطي أنماط [`state()`](api/animations/state)
- ضمّن عدة أزواج من الحالات في وسيطة `transition()` نفسها:

  ```ts
  transition('on => off, off => void');
  ```

### تشغيل الرسوم المتحركة {#triggering-the-animation}

تحتاج الرسوم المتحركة إلى _trigger_ لتعرف متى تبدأ.
تجمع الدالة `trigger()` الحالات (state) والانتقالات، وتمنح الرسوم المتحركة اسمًا، حتى تتمكن من ربطها بالعنصر (element) المُطلِق في الـ HTML template.

تصف الدالة `trigger()` اسم الخاصية (property) المطلوب مراقبة تغيّرها.
وعندما يحدث تغيير، يبدأ الـ trigger الإجراءات المضمَّنة في تعريفه.
ويمكن أن تكون هذه الإجراءات انتقالات أو دوالَّ (function) أخرى، كما سنرى لاحقًا.

في هذا المثال، سنسمّي الـ trigger `openClose`، ونربطه بالعنصر `button`.
ويصف الـ trigger حالتي الفتح والإغلاق، وتوقيتَي الانتقالين.

HELPFUL: ضمن كل استدعاء للدالة `trigger()`، لا يمكن للعنصر أن يكون إلا في حالة واحدة في أي وقت.
لكن من الممكن أن تكون عدة triggers نشطة في وقت واحد.

### تعريف الرسوم المتحركة وربطها بالـ HTML template {#defining-animations-and-attaching-them-to-the-html-template}

تُعرَّف الرسوم المتحركة في الـ metadata الخاص بالـ component الذي يتحكم في عنصر (element) HTML المراد تحريكه.
ضع الشيفرة التي تعرّف رسومك المتحركة تحت الخاصية `animations:` داخل الـ decorator `@Component()`.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="component"/>

بعد أن تعرّف trigger للرسوم المتحركة في component، اربطه بعنصر في الـ template الخاص بذلك الـ component بإحاطة اسم الـ trigger بقوسين مربعين وسبقه بالرمز `@`.
بعدها يمكنك ربط الـ trigger بتعبير (expression) في الـ template باستخدام صياغة (syntax) الـ property binding القياسية في Angular كما هو موضح أدناه، حيث `triggerName` هو اسم الـ trigger، وتُقيَّم `expression` إلى حالة (state) رسوم متحركة معرَّفة.

```angular-html
<div [@triggerName]="expression">…</div>
```

تُنفَّذ الرسوم المتحركة أو تُشغَّل عندما تتغير قيمة التعبير إلى حالة جديدة.

يربط مقتطف الشيفرة التالي الـ trigger بقيمة الخاصية `isOpen`.

<docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.1.html" region="trigger"/>

في هذا المثال، عندما يُقيَّم التعبير `isOpen` إلى حالة معرَّفة هي `open` أو `closed`، فإنه يُعلم الـ trigger `openClose` بتغيّر الحالة.
ثم يعود الأمر إلى شيفرة `openClose` لمعالجة تغيّر الحالة وبدء رسوم تغيّر الحالة المتحركة.

بالنسبة للعناصر التي تدخل الصفحة أو تغادرها \(تُدرج في الـ DOM أو تُزال منه\)، يمكنك جعل الرسوم المتحركة شرطية.
فمثلًا، استخدم `*ngIf` مع الـ trigger الخاص بالرسوم المتحركة في الـ HTML template.

HELPFUL: في ملف الـ component، عيّن الـ trigger الذي يعرّف الرسوم المتحركة قيمةً للخاصية `animations:` في الـ decorator `@Component()`.

وفي ملف الـ HTML template، استخدم اسم الـ trigger لربط الرسوم المتحركة المعرَّفة بعنصر HTML المراد تحريكه.

### مراجعة الشيفرة {#code-review}

فيما يلي ملفات الشيفرة التي نوقشت في مثال الانتقال.

<docs-code-multifile>
    <docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="component"/>
    <docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.1.html" region="trigger"/>
    <docs-code header="open-close.css" path="adev/src/content/examples/animations/src/app/open-close.css"/>
</docs-code-multifile>

### خلاصة {#summary}

تعلمت كيف تضيف رسومًا متحركة إلى انتقال بين حالتين (state)، باستخدام `style()` و[`state()`](api/animations/state) إضافةً إلى `animate()` للتوقيت.

تعرّف على ميزات أكثر تقدمًا في رسوم Angular المتحركة ضمن قسم الرسوم المتحركة، بدءًا بالأساليب المتقدمة في [الانتقالات والـ triggers](guide/legacy-animations/transition-and-triggers).

## ملخص الـ API للرسوم المتحركة {#animations-api-summary}

يوفّر الـ API الوظيفي في الـ module `@angular/animations` لغة خاصة بالمجال \(DSL\) لإنشاء الرسوم المتحركة والتحكم فيها في تطبيقات Angular.
انظر [مرجع الـ API](api?package=angular_animations&status=8) للاطلاع على قائمة كاملة وتفاصيل الصياغة (syntax) للدوال (function) الأساسية وبنى البيانات المرتبطة بها.

| اسم الدالة                        | ما تفعله                                                                                                                                                                                                  |
| :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trigger()`                       | تبدأ الرسوم المتحركة وتعمل حاويةً لجميع استدعاءات دوال الرسوم المتحركة الأخرى. يرتبط الـ HTML template بـ `triggerName`. استخدم الوسيطة الأولى للتصريح باسم فريد للـ trigger. تستخدم صياغة المصفوفة. |
| `style()`                         | تعرّف نمط CSS واحدًا أو أكثر لاستخدامه في الرسوم المتحركة. تتحكم في المظهر المرئي لعناصر HTML أثناء الرسوم المتحركة. تستخدم صياغة الكائن.                                                                 |
| [`state()`](api/animations/state) | تنشئ مجموعة مسمّاة من أنماط CSS ينبغي تطبيقها عند نجاح الانتقال إلى حالة معينة. ويمكن بعدها الإشارة إلى الحالة باسمها داخل دوال الرسوم المتحركة الأخرى.                              |
| `animate()`                       | تحدد معلومات التوقيت للانتقال. قيم اختيارية لـ `delay` و`easing`. يمكن أن تحتوي على استدعاءات `style()` بداخلها.                                                                            |
| `transition()`                    | تعرّف تسلسل الرسوم المتحركة بين حالتين مسمّاتين. تستخدم صياغة المصفوفة.                                                                                                                                 |
| `keyframes()`                     | تتيح تغييرًا متتابعًا بين الأنماط ضمن فترة زمنية محددة. استخدمها داخل `animate()`. تحتوي على استدعاء `style()` واحد لكل خطوة. تستخدم صياغة المصفوفة.                                           |
| [`group()`](api/animations/group) | تحدد مجموعة من خطوات الرسوم المتحركة \(_رسوم داخلية_\) تُشغَّل بالتوازي. ولا تستمر الرسوم المتحركة إلا بعد اكتمال جميع خطوات الرسوم الداخلية. تُستخدم داخل `sequence()` أو `transition()`.     |
| `query()`                         | تعثر على عنصر HTML داخلي واحد أو أكثر ضمن العنصر الحالي.                                                                                                                                           |
| `sequence()`                      | تحدد قائمة من خطوات الرسوم المتحركة التي تُشغَّل بالتتابع، واحدة تلو الأخرى.                                                                                                                                  |
| `stagger()`                       | تطبّق التحريك المتتالي على أوقات بدء الرسوم المتحركة لعدة عناصر.                                                                                                                                            |
| `animation()`                     | تنتج رسمًا متحركًا قابلًا لإعادة الاستخدام يمكن استدعاؤه من مكان آخر. تُستخدم مع `useAnimation()`.                                                                                                      |
| `useAnimation()`                  | تفعّل رسمًا متحركًا قابلًا لإعادة الاستخدام. تُستخدم مع `animation()`.                                                                                                                                                    |
| `animateChild()`                  | تتيح تشغيل الرسوم المتحركة في الـ components الأبناء (child) ضمن الإطار الزمني نفسه للـ component الأب (parent).                                                                                                                    |

</table>

## المزيد عن الرسوم المتحركة في Angular {#more-on-angular-animations}

HELPFUL: اطّلع على هذا [العرض التقديمي](https://www.youtube.com/watch?v=rnTK9meY5us)، المقدَّم في مؤتمر AngularConnect في نوفمبر 2017، وعلى [الشيفرة المصدرية](https://github.com/matsko/animationsftw.in) المرافقة له.

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/legacy-animations/transition-and-triggers" title="الانتقالات والـ triggers"/>
  <docs-pill href="guide/legacy-animations/complex-sequences" title="تسلسلات الرسوم المتحركة المعقدة"/>
  <docs-pill href="guide/legacy-animations/reusable-animations" title="رسوم متحركة قابلة لإعادة الاستخدام"/>
  <docs-pill href="guide/routing/route-transition-animations" title="الرسوم المتحركة لانتقالات الـ routes"/>
  <docs-pill href="guide/animations/migration" title="الانتقال إلى رسوم CSS المتحركة الأصلية"/>
</docs-pill-row>
