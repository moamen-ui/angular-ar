# محدِّدات المكوّنات

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يعرّف كل مكوّن (component)
[محدِّد CSS](https://developer.mozilla.org/docs/Web/CSS/CSS_selectors) (selector) يحدد
كيفية استخدام المكوّن:

```angular-ts {highlight: [2]}
@Component({
  selector: 'profile-photo',
  ...
})
export class ProfilePhoto { }
```

تستخدم المكوّن بإنشاء عنصر HTML مطابق له في قوالب (templates) مكوّنات _أخرى_:

```angular-ts {highlight: [3]}
@Component({
  template: `
    <profile-photo />
    <button>Upload a new profile photo</button>`,
  ...,
})
export class UserProfile { }
```

**يطابق Angular المحدِّدات بشكل ثابت في وقت التصريف (compile)**. تغيير DOM في وقت التشغيل، سواء عبر
عمليات الربط (bindings) في Angular أو عبر واجهات DOM البرمجية، لا يؤثر في المكوّنات المعروضة.

**لا يمكن للعنصر أن يطابق إلا محدِّد مكوّن واحدًا بالضبط.** إذا طابقت محدِّدات مكوّنات متعددة
عنصرًا واحدًا، يُبلغ Angular عن خطأ.

**محدِّدات المكوّنات حساسة لحالة الأحرف.**

## أنواع المحدِّدات {#types-of-selectors}

يدعم Angular مجموعة فرعية محدودة
من [أنواع محدِّدات CSS الأساسية](https://developer.mozilla.org/docs/Web/CSS/CSS_Selectors) في
محدِّدات المكوّنات:

| **نوع المحدِّد**  | **الوصف**                                                                                                 | **أمثلة**                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| محدِّد النوع      | يطابق العناصر بناءً على اسم وسم HTML أو اسم العقدة.                                                    | `profile-photo`               |
| محدِّد السمة | يطابق العناصر بناءً على وجود سمة (attribute) HTML، واختياريًا على قيمة محددة تمامًا لتلك السمة. | `[dropzone]` `[type="reset"]` |
| محدِّد الصنف     | يطابق العناصر بناءً على وجود صنف CSS.                                                          | `.menu-item`                  |

بالنسبة إلى قيم السمات، يدعم Angular مطابقة قيمة سمة محددة تمامًا بعامل المساواة (`=`).
ولا يدعم Angular عوامل قيم السمات الأخرى.

لا تدعم محدِّدات مكوّنات Angular المُركِّبات (combinators)، ومنها
[مُركِّب السليل](https://developer.mozilla.org/docs/Web/CSS/Descendant_combinator)
أو [مُركِّب الابن](https://developer.mozilla.org/docs/Web/CSS/Child_combinator).

لا تدعم محدِّدات مكوّنات Angular
تحديد [فضاءات الأسماء](https://developer.mozilla.org/docs/Web/SVG/Namespaces_Crash_Course).

### الصنف الزائف `:not` {#the-not-pseudo-class}

يدعم Angular [الصنف الزائف `:not`](https://developer.mozilla.org/docs/Web/CSS/:not).
يمكنك إلحاق هذا الصنف الزائف بأي محدِّد آخر لتضييق العناصر التي يطابقها محدِّد
المكوّن. على سبيل المثال، يمكنك تعريف محدِّد سمة `[dropzone]` ومنع
مطابقة عناصر `textarea`:

```angular-ts {highlight: [2]}
@Component({
  selector: '[dropzone]:not(textarea)',
  ...
})
export class DropZone { }
```

لا يدعم Angular أي أصناف زائفة أو عناصر زائفة أخرى في محدِّدات المكوّنات.

### دمج المحدِّدات {#combining-selectors}

يمكنك دمج عدة محدِّدات بلصقها معًا. على سبيل المثال، يمكنك مطابقة عناصر `<button>`
التي تحدد `type="reset"`:

```angular-ts {highlight: [2]}
@Component({
  selector: 'button[type="reset"]',
  ...
})
export class ResetButton { }
```

يمكنك أيضًا تعريف محدِّدات متعددة بقائمة مفصولة بفواصل:

```angular-ts {highlight: [2]}
@Component({
  selector: 'drop-zone, [dropzone]',
  ...
})
export class DropZone { }
```

ينشئ Angular مكوّنًا لكل عنصر يطابق _أيًّا_ من المحدِّدات في القائمة.

## اختيار المحدِّد {#choosing-a-selector}

ينبغي للغالبية العظمى من المكوّنات أن تستخدم اسم عنصر مخصص محدِّدًا لها. وينبغي أن تتضمن جميع أسماء
العناصر المخصصة شَرطة كما تنص
[مواصفة HTML](https://html.spec.whatwg.org/multipage/custom-elements.html#valid-custom-element-name).
افتراضيًا، يُبلغ Angular عن خطأ إذا صادف اسم وسم مخصص لا يطابق أيًّا من
المكوّنات المتاحة، مما يمنع الأخطاء الناتجة عن كتابة أسماء المكوّنات خطأً.

راجع [الإعداد المتقدم للمكوّنات](guide/components/advanced-configuration) للتفاصيل حول
استخدام [العناصر المخصصة الأصلية](https://developer.mozilla.org/docs/Web/Web_Components) في
قوالب Angular.

### بادئات المحدِّدات {#selector-prefixes}

يوصي فريق Angular باستخدام بادئة قصيرة ومتسقة لجميع المكوّنات المخصصة
المعرَّفة داخل مشروعك. على سبيل المثال، لو كنت ستبني YouTube باستخدام Angular، فقد
تبدأ أسماء مكوّناتك بالبادئة `yt-`، بمكوّنات مثل `yt-menu` و`yt-player` وغيرها. وضع
محدِّداتك في فضاء أسماء بهذه الطريقة يوضّح فورًا مصدر كل مكوّن.
وافتراضيًا، يستخدم Angular CLI البادئة `app-`.

IMPORTANT: يستخدم Angular بادئة المحدِّد `ng` لواجهاته البرمجية الخاصة بإطار العمل. لا تستخدم `ng` أبدًا بادئةً لمحدِّدات مكوّناتك المخصصة.

### متى تستخدم محدِّد السمة {#when-to-use-an-attribute-selector}

ينبغي أن تفكر في محدِّد السمة عندما تريد إنشاء مكوّن على عنصر أصلي
قياسي. على سبيل المثال، إذا أردت إنشاء مكوّن زر مخصص، يمكنك الاستفادة من
عنصر `<button>` القياسي باستخدام محدِّد سمة:

```angular-ts {highlight: [2]}
@Component({
  selector: 'button[yt-upload]',
   ...
})
export class YouTubeUploadButton { }
```

يتيح هذا الأسلوب لمستخدمي المكوّن استخدام جميع الواجهات البرمجية القياسية للعنصر مباشرةً
دون عمل إضافي. وهذا مفيد بشكل خاص لسمات ARIA مثل `aria-label`.

لا يُبلغ Angular عن أخطاء عندما يصادف سمات مخصصة لا تطابق أي مكوّن
متاح. عند استخدام مكوّنات ذات محدِّدات سمات، قد ينسى المستخدمون استيراد
المكوّن أو الـ NgModule الخاص به، مما يؤدي إلى عدم عرض المكوّن.
راجع [استيراد المكوّنات واستخدامها](guide/components#imports-in-the-component-decorator) لمزيد من المعلومات.

ينبغي للمكوّنات التي تعرّف محدِّدات سمات أن تستخدم سمات بأحرف صغيرة مفصولة بشرطات. ويمكنك
اتباع توصية البادئات نفسها الموضحة أعلاه.
