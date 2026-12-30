# الـ selectors في الـ components

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يعرّف كل component
[CSS selector](https://developer.mozilla.org/docs/Web/CSS/CSS_selectors) يحدد
كيفية استخدام الـ component:

```angular-ts {highlight: [2]}
@Component({
  selector: 'profile-photo',
  ...
})
export class ProfilePhoto { }
```

تستخدم الـ component بإنشاء عنصر (element) HTML مطابق له في الـ templates الخاصة بـ components _أخرى_:

```angular-ts {highlight: [3]}
@Component({
  template: `
    <profile-photo />
    <button>Upload a new profile photo</button>`,
  ...,
})
export class UserProfile { }
```

**يطابق Angular الـ selectors بشكل ثابت (static) في وقت التصريف (compile time)**. تغيير الـ DOM في وقت التشغيل (runtime)، سواء عبر
الـ bindings في Angular أو عبر الـ DOM APIs، لا يؤثر في الـ components المعروضة.

**لا يمكن للعنصر أن يطابق إلا component selector واحدًا بالضبط.** إذا طابقت component selectors متعددة
عنصرًا واحدًا، يُبلغ Angular عن خطأ.

**الـ component selectors حساسة لحالة الأحرف.**

## أنواع الـ selectors {#types-of-selectors}

يدعم Angular مجموعة فرعية محدودة
من [أنواع الـ CSS selectors الأساسية](https://developer.mozilla.org/docs/Web/CSS/CSS_Selectors) في
الـ component selectors:

| **نوع الـ selector**  | **الوصف**                                                                                                 | **أمثلة**                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| الـ type selector      | يطابق العناصر بناءً على اسم وسم HTML أو اسم العقدة.                                                    | `profile-photo`               |
| الـ attribute selector | يطابق العناصر بناءً على وجود سمة (attribute) HTML، واختياريًا على قيمة محددة تمامًا لتلك السمة. | `[dropzone]` `[type="reset"]` |
| الـ class selector     | يطابق العناصر بناءً على وجود صنف CSS (CSS class).                                                          | `.menu-item`                  |

بالنسبة إلى قيم السمات، يدعم Angular مطابقة قيمة سمة محددة تمامًا بالـ operator الخاص بالمساواة (`=`).
ولا يدعم Angular الـ operators الأخرى الخاصة بقيم السمات.

لا تدعم الـ component selectors في Angular المُركِّبات (combinators)، ومنها
[مُركِّب السليل](https://developer.mozilla.org/docs/Web/CSS/Descendant_combinator)
أو [مُركِّب الابن (child)](https://developer.mozilla.org/docs/Web/CSS/Child_combinator).

لا تدعم الـ component selectors في Angular
تحديد [فضاءات الأسماء](https://developer.mozilla.org/docs/Web/SVG/Namespaces_Crash_Course).

### الصنف الزائف `:not` {#the-not-pseudo-class}

يدعم Angular [الصنف الزائف `:not`](https://developer.mozilla.org/docs/Web/CSS/:not).
يمكنك إلحاق هذا الصنف الزائف (pseudo-class) بأي selector آخر لتضييق العناصر (element) التي يطابقها الـ selector
الخاص بالـ component. على سبيل المثال، يمكنك تعريف attribute selector `[dropzone]` ومنع
مطابقة عناصر `textarea`:

```angular-ts {highlight: [2]}
@Component({
  selector: '[dropzone]:not(textarea)',
  ...
})
export class DropZone { }
```

لا يدعم Angular أي أصناف زائفة أو عناصر زائفة أخرى في الـ component selectors.

### دمج الـ selectors {#combining-selectors}

يمكنك دمج عدة selectors بلصقها معًا. على سبيل المثال، يمكنك مطابقة عناصر `<button>`
التي تحدد `type="reset"`:

```angular-ts {highlight: [2]}
@Component({
  selector: 'button[type="reset"]',
  ...
})
export class ResetButton { }
```

يمكنك أيضًا تعريف selectors متعددة بقائمة مفصولة بفواصل:

```angular-ts {highlight: [2]}
@Component({
  selector: 'drop-zone, [dropzone]',
  ...
})
export class DropZone { }
```

ينشئ Angular component لكل عنصر (element) يطابق _أيًّا_ من الـ selectors في القائمة.

## اختيار الـ selector {#choosing-a-selector}

ينبغي للغالبية العظمى من الـ components أن تستخدم اسم عنصر (element) مخصص كـ selector لها. وينبغي أن تتضمن جميع أسماء
العناصر المخصصة شَرطة كما تنص
[مواصفة HTML](https://html.spec.whatwg.org/multipage/custom-elements.html#valid-custom-element-name).
افتراضيًا، يُبلغ Angular عن خطأ إذا صادف اسم وسم مخصص لا يطابق أيًّا من
الـ components المتاحة، مما يمنع الأخطاء الناتجة عن كتابة أسماء الـ components خطأً.

راجع [الإعداد المتقدم للـ components](guide/components/advanced-configuration) للتفاصيل حول
استخدام [العناصر المخصصة الأصلية](https://developer.mozilla.org/docs/Web/Web_Components) في
الـ templates في Angular.

### بادئات الـ selectors {#selector-prefixes}

يوصي فريق Angular باستخدام بادئة قصيرة ومتسقة لجميع الـ components المخصصة
المعرَّفة داخل مشروعك. على سبيل المثال، لو كنت ستبني YouTube باستخدام Angular، فقد
تبدأ أسماء الـ components بالبادئة `yt-`، بـ components مثل `yt-menu` و`yt-player` وغيرها. وضع
الـ selectors في فضاء أسماء بهذه الطريقة يوضّح فورًا مصدر كل component.
وافتراضيًا، يستخدم Angular CLI البادئة `app-`.

IMPORTANT: يستخدم Angular بادئة الـ selector `ng` للـ APIs الخاصة بإطار العمل (framework). لا تستخدم `ng` أبدًا بادئةً للـ selectors في الـ components المخصصة التي تكتبها.

### متى تستخدم الـ attribute selector {#when-to-use-an-attribute-selector}

ينبغي أن تفكر في الـ attribute selector عندما تريد إنشاء component على عنصر (element) أصلي
قياسي. على سبيل المثال، إذا أردت إنشاء component زر مخصص، يمكنك الاستفادة من
عنصر `<button>` القياسي باستخدام attribute selector:

```angular-ts {highlight: [2]}
@Component({
  selector: 'button[yt-upload]',
   ...
})
export class YouTubeUploadButton { }
```

يتيح هذا الأسلوب لمستخدمي الـ component استخدام جميع الـ APIs القياسية للعنصر مباشرةً
دون عمل إضافي. وهذا مفيد بشكل خاص لسمات (attribute) ARIA مثل `aria-label`.

لا يُبلغ Angular عن أخطاء عندما يصادف سمات مخصصة لا تطابق أي component
متاح. عند استخدام components ذات attribute selectors، قد ينسى المستخدمون استيراد
الـ component أو الـ NgModule الخاص به، مما يؤدي إلى عدم عرض الـ component.
راجع [استيراد الـ components واستخدامها](guide/components#imports-in-the-component-decorator) لمزيد من المعلومات.

ينبغي للـ components التي تعرّف attribute selectors أن تستخدم سمات بأحرف صغيرة مفصولة بشرطات. ويمكنك
اتباع توصية البادئات نفسها الموضحة أعلاه.
