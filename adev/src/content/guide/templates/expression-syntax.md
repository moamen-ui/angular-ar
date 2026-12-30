# صياغة التعبيرات

تستند تعبيرات (expression) Angular إلى JavaScript، لكنها تختلف عنها في بعض الجوانب الأساسية. يستعرض هذا الدليل أوجه التشابه والاختلاف بين تعبيرات Angular وJavaScript القياسية.

## القيم الحرفية {#value-literals}

يدعم Angular مجموعة فرعية من [القيم الحرفية (literal values)](https://developer.mozilla.org/en-US/docs/Glossary/Literal) في JavaScript.

### القيم الحرفية المدعومة {#supported-value-literals}

| نوع القيمة الحرفية      | أمثلة على القيم                 |
| ----------------------- | ------------------------------- |
| سلسلة نصية              | `'Hello'`, `"World"`            |
| قيمة منطقية             | `true`, `false`                 |
| عدد                     | `123`, `3.14`                   |
| كائن                    | `{name: 'Alice'}`               |
| مصفوفة                  | `['Onion', 'Cheese', 'Garlic']` |
| null                    | `null`                          |
| RegExp                  | `/\d+/`                         |
| سلسلة القالب النصي      | `` `Hello ${name}` ``           |
| سلسلة قالب نصي موسومة   | `` tag`Hello ${name}` ``        |

### القيم الحرفية غير المدعومة {#unsupported-value-literals}

| نوع القيمة الحرفية | أمثلة على القيم |
| ------------------ | --------------- |
| BigInt             | `1n`            |

## الكائنات العامة {#globals}

تدعم تعبيرات (expression) Angular [الكائنات العامة (globals)](https://developer.mozilla.org/en-US/docs/Glossary/Global_object) التالية:

- [undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)
- [$any](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#any)

لا تُدعم أي كائنات عامة أخرى من JavaScript. ومن الكائنات العامة الشائعة في JavaScript: `Number` و`Boolean` و`NaN` و`Infinity` و`parseInt` وغيرها.

## المتغيّرات المحلية {#local-variables}

يوفّر Angular تلقائيًا متغيّرات (variable) محلية خاصة يمكن استخدامها في التعبيرات (expression) في سياقات معيّنة. وتبدأ هذه المتغيّرات الخاصة دائمًا بعلامة الدولار (`$`).

فمثلًا، توفّر كتل `@for` عدة متغيّرات محلية تقابل معلومات عن الحلقة، مثل `$index`.

## ما العوامل المدعومة؟ {#what-operators-are-supported}

### العوامل المدعومة {#supported-operators}

يدعم Angular العوامل التالية من JavaScript القياسية.

| العامل                          | أمثلة                                          |
| ------------------------------- | ---------------------------------------------- |
| الجمع / الدمج                   | `1 + 2`                                        |
| الطرح                           | `52 - 3`                                       |
| الضرب                           | `41 * 6`                                       |
| القسمة                          | `20 / 4`                                       |
| باقي القسمة (Modulo)            | `17 % 5`                                       |
| الأس                            | `10 ** 3`                                      |
| الأقواس                         | `9 * (8 + 4)`                                  |
| الشرطي (الثلاثي)                | `a > b ? true : false`                         |
| «و» المنطقية                    | `&&`                                           |
| «أو» المنطقية                   | `\|\|`                                         |
| «النفي» المنطقي                 | `!`                                            |
| دمج القيم الفارغة (Nullish Coalescing) | `possiblyNullValue ?? 'default'`              |
| عوامل المقارنة                  | `<`, `<=`, `>`, `>=`, `==`, `===`, `!==`, `!=` |
| السالب الأحادي                  | `-x`                                           |
| الموجب الأحادي                  | `+y`                                           |
| الوصول إلى الخاصية              | `person['name']`                               |
| typeof                          | `typeof 42`                                    |
| void                            | `void 1`                                       |
| in                              | `'model' in car`                               |
| instanceof                      | `car instanceof Automobile`                    |
| الإسناد                         | `a = b`                                        |
| الزيادة                         | `a++`, `++a`                                   |
| الإنقاص                         | `a--`, `--a`                                   |
| الإسناد مع الجمع                | `a += b`                                       |
| الإسناد مع الطرح                | `a -= b`                                       |
| الإسناد مع الضرب                | `a *= b`                                       |
| الإسناد مع القسمة               | `a /= b`                                       |
| الإسناد مع باقي القسمة          | `a %= b`                                       |
| الإسناد مع الأس                 | `a **= b`                                      |
| الإسناد مع «و» المنطقية         | `a &&= b`                                      |
| الإسناد مع «أو» المنطقية        | `a \|\|= b`                                    |
| الإسناد مع دمج القيم الفارغة    | `a ??= b`                                      |
| النشر في الكائنات الحرفية       | `{...obj, foo: 'bar'}`                         |
| النشر في المصفوفات الحرفية      | `[...arr, 1, 2, 3]`                            |
| المعاملات المتبقية في استدعاء الدوال | `fn(...args)`                             |
| الدالة السهمية                  | `items.filter((i) => i.active)`                |

NOTE: لا تصح عوامل الإسناد والزيادة والإنقاص إلا في [عبارات مستمعي الأحداث (event listener statement)](#event-listener-statements). ويُعدّ استخدامها في الـ binding أو الـ interpolation خطأً في وقت التصريف (compile time)، ما لم تكن داخل دالة سهمية (arrow function).

يجب أن يكون جسم الدالة السهمية تعبيرًا (expression). ولا يمكن استخدام الـ pipes داخل دالة سهمية، لكن يمكنك تمرير دالة سهمية بوصفها وسيطًا (argument) إلى الـ pipe.

تدعم تعبيرات Angular كذلك العوامل غير القياسية التالية:

| العامل                                       | أمثلة                          |
| -------------------------------------------- | ------------------------------ |
| [الـ pipe](/guide/templates/pipes)            | `{{ total \| currency }}`      |
| التسلسل الاختياري\*                          | `someObj.someProp?.nestedProp` |
| التأكيد على عدم الفراغ (TypeScript)          | `someObj!.someProp`            |

### الـ migration الخاص بالتنقّل الآمن {#safe-navigation-migration}

قبل Angular 22، كان عامل التسلسل الاختياري (`?.`) يُرجع `null` عندما يكون الطرف الأيسر `null` أو `undefined`، في حين يُرجع `?.` في JavaScript القياسية `undefined`.
ومنذ Angular 22، أصبح سلوك عامل التسلسل الاختياري في تعبيرات Angular متوافقًا مع سلوك JavaScript القياسي.

أثناء الـ migration إلى v22، تضيف الـ schematics في `ng update` دالة `$safeNavigationMigration` إلى التعبيرات (expression) الموجودة للحفاظ على السلوك السابق.

```html
{{ $safeNavigationMigration(foo?.bar) }}
```

الدالة `$safeNavigationMigration` **أداة migration مؤقتة فحسب**. فهي توجّه المصرِّف (compiler) إلى تصريف تعبير التنقّل الآمن المغلَّف باستخدام الدلالات القديمة التي تُرجع null، بدلًا من دلالات `?.` في JavaScript القياسية. وهي ليست دالة (function) حقيقية ولا يمكن استدعاؤها من TypeScript.

NOTE: يُفضَّل إجراء الـ migration للتعبيرات بحيث لا تعود تعتمد على التمييز بين `null` و`undefined`، ليصبح من الممكن إزالة `$safeNavigationMigration`. وقد تُزال هذه الدالة في إصدار مستقبلي من Angular.

### العوامل غير المدعومة {#unsupported-operators}

| العامل                     | أمثلة                             |
| -------------------------- | --------------------------------- |
| جميع عوامل مستوى البِت (bitwise) | `&`, `&=`, `~`, `\|=`, `^=`، إلخ. |
| تفكيك الكائنات             | `const { name } = person`         |
| تفكيك المصفوفات            | `const [firstItem] = items`       |
| عامل الفاصلة               | `x = (x++, x)`                    |
| new                        | `new Car()`                       |

## السياق المعجمي للتعبيرات {#lexical-context-for-expressions}

تُقيَّم تعبيرات (expression) Angular ضمن سياق الصنف (class) الخاص بالـ component، إضافةً إلى أي [template variables](/guide/templates/variables) ومتغيّرات (variable) محلية وكائنات عامة ذات صلة.

عند الإشارة إلى أعضاء صنف الـ component، تكون `this` ضمنية دائمًا. لكن إذا صرّح الـ template عن [template variable](guide/templates/variables) يحمل اسم أحد الأعضاء نفسه، فإن المتغيّر يحجب ذلك العضو. ويمكنك الإشارة إلى عضو الصنف هذا دون لبس باستخدام `this.` صراحةً. وقد يفيد ذلك عند إنشاء تصريح `@let` يحجب عضوًا في الصنف، مثلًا لأغراض تضييق نوع (type) الـ signal.

## التصريحات {#declarations}

بشكل عام، لا تُدعم التصريحات في تعبيرات (expression) Angular. ويشمل ذلك على سبيل المثال لا الحصر:

| التصريحات                        | أمثلة                                       |
| -------------------------------- | ------------------------------------------- |
| المتغيّرات                       | `let label = 'abc'`, `const item = 'apple'` |
| الدوال                           | `function myCustomFunction() { }`           |
| الدوال السهمية ذات الأجسام الكتلية | `() => { }`                               |
| الأصناف                          | `class Rectangle { }`                       |

## عبارات مستمعي الأحداث {#event-listener-statements}

معالجات الأحداث (event handler) **عبارات (statement)** وليست تعبيرات (expression). ومع أنها تدعم صياغة (syntax) تعبيرات Angular كلها، فثمة فرقان أساسيان:

1. العبارات **تدعم** عوامل الإسناد (لكنها لا تدعم الإسناد التفكيكي)
1. العبارات **لا تدعم** الـ pipes
