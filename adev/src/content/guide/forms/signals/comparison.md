# المقارنة مع أساليب النماذج الأخرى

يوفّر Angular ثلاثة أساليب لبناء النماذج (forms): الـ signal forms، والـ reactive forms، والـ template-driven forms. ولكل منها أنماطه المميزة في إدارة الحالة (state) والتحقق (validation) وتدفق البيانات. يساعدك هذا الدليل على فهم الفروق واختيار الأسلوب المناسب لمشروعك.

## مقارنة سريعة {#quick-comparison}

| الميزة | Signal Forms | Reactive Forms | Template-driven Forms |
| --- | --- | --- | --- |
| مصدر الحقيقة | نموذج بيانات في signal قابل للكتابة يعرّفه المستخدم | `FormControl`/`FormGroup` | نموذج بيانات المستخدم في الـ component |
| أمان الأنواع | مستنتَج من نموذج البيانات | صريح مع النماذج محددة الأنواع | محدود جدًا |
| التحقق | الـ schema بـ validators تعتمد على المسارات | قائمة validators تُمرَّر إلى الـ controls | يعتمد على الـ directives |
| إدارة الحالة | تعتمد على الـ signals | تعتمد على الـ observables | يديرها Angular |
| الإعداد | signal + دالة الـ schema | شجرة FormControl | NgModel في الـ template |
| الأنسب لـ | التطبيقات المعتمدة على الـ signals | النماذج المعقدة | النماذج البسيطة |
| منحنى التعلم | متوسط | متوسط إلى مرتفع | منخفض |
| الوضع | مستقر (v22+) | مستقر | مستقر |

## بالمثال: نموذج تسجيل الدخول {#by-example-login-form}

أفضل طريقة لفهم الفروق هي أن ترى النموذج نفسه منفَّذًا بالأساليب الثلاثة.

<docs-code-multifile>
  <docs-code language="angular-ts" header="Signal forms" path="adev/src/content/examples/signal-forms/src/comparison/app/signal-forms.ts"/>
  <docs-code header="Reactive forms" path="adev/src/content/examples/signal-forms/src/comparison/app/reactive-forms.ts"/>
  <docs-code header="Template-driven forms" path="adev/src/content/examples/signal-forms/src/comparison/app/template-driven-forms.ts"/>
</docs-code-multifile>

## فهم الفروق {#understanding-the-differences}

تتخذ الأساليب الثلاثة خيارات تصميمية مختلفة تؤثر في طريقة كتابتك للنماذج وصيانتها. وتنبع هذه الفروق من المكان الذي يخزّن فيه كل أسلوب حالة (state) النموذج، ومن طريقة إدارته للتحقق (validation).

### أين تُخزَّن بيانات نموذجك {#where-your-form-data-lives}

الفرق الجوهري الأبرز هو ما يعدّه كل أسلوب «مصدر الحقيقة» لقيم النموذج.

تخزّن الـ signal forms البيانات في signal قابل للكتابة. وعندما تحتاج إلى القيم الحالية للنموذج، تستدعي الـ signal:

```ts
const credentials = this.loginModel(); // { email: '...', password: '...' }
```

يُبقي هذا بيانات نموذجك في حاوية تفاعلية واحدة تُخطر Angular تلقائيًا عند تغيّر القيم. وتطابق بنية النموذج نموذج البيانات لديك تمامًا.

تخزّن الـ reactive forms البيانات داخل نسخ (instances) من FormControl وFormGroup. وتصل إلى القيم عبر التسلسل الهرمي للنموذج:

```ts
const credentials = this.loginForm.value; // { email: '...', password: '...' }
```

يفصل هذا إدارة حالة (state) النموذج عن نموذج البيانات في الـ component. وتكون بنية النموذج صريحة، لكنها تتطلب شيفرة إعداد أكثر.

تخزّن الـ template-driven forms البيانات في خصائص (property) الـ component. وتصل إلى القيم مباشرةً:

```ts
const credentials = {email: this.email, password: this.password};
```

هذا هو الأسلوب الأكثر مباشرة، لكنه يتطلب تجميع القيم يدويًا عندما تحتاج إليها. ويدير Angular حالة النموذج عبر directives في الـ template.

### كيف يعمل التحقق {#how-validation-works}

يعرّف كل أسلوب قواعد التحقق (validation) بطريقة مختلفة، مما يؤثر في المكان الذي يوجد فيه منطق التحقق وفي طريقة صيانتك له.

تستخدم الـ signal forms دالة (function) schema تربط فيها الـ validators بمسارات الحقول:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  required(fieldPath.email, {message: 'Email is required'});
  email(fieldPath.email, {message: 'Enter a valid email address'});
});
```

توجد جميع قواعد التحقق معًا في مكان واحد. تعمل دالة الـ schema مرة واحدة أثناء إنشاء النموذج، وتُنفَّذ الـ validators تلقائيًا عند تغيّر قيم الحقول. ورسائل الخطأ جزء من تعريف التحقق.

أما الـ reactive forms فتُرفق الـ validators عند إنشاء الـ controls:

```ts
loginForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
});
```

ترتبط الـ validators بـ controls منفردة ضمن بنية النموذج. وهذا يوزّع التحقق على أجزاء تعريف النموذج. وتوجد رسائل الخطأ عادةً في الـ template.

وتستخدم الـ template-driven forms سمات (attribute) الـ directives في الـ template:

```html
<input [(ngModel)]="email" required email />
```

توجد قواعد التحقق في الـ template إلى جانب HTML. وهذا يُبقي التحقق قريبًا من واجهة المستخدم، لكنه يوزّع المنطق بين الـ template والـ component.

### أمان الأنواع والإكمال التلقائي {#type-safety-and-autocomplete}

يختلف التكامل مع TypeScript اختلافًا كبيرًا بين الأساليب، مما يؤثر في مقدار ما يساعدك به المصرِّف (compiler) على تجنّب الأخطاء.

تستنتج الـ signal forms الأنواع من بنية نموذج البيانات لديك:

```ts
const loginModel = signal({email: '', password: ''});
const loginForm = form(loginModel);
// TypeScript knows: loginForm.email exists and returns FieldState<string>
```

تعرّف شكل بياناتك مرة واحدة في الـ signal، فيعرف TypeScript تلقائيًا الحقول الموجودة وأنواعها. ويؤدي الوصول إلى `loginForm.username` (وهو غير موجود) إلى خطأ في النوع.

تتطلب الـ reactive forms تعليقات توضيحية صريحة للأنواع باستخدام النماذج محددة الأنواع:

```ts
const loginForm = new FormGroup({
  email: new FormControl<string>(''),
  password: new FormControl<string>(''),
});
// TypeScript knows: loginForm.controls.email is FormControl<string>
```

تحدد الأنواع لكل control على حدة. ويتحقق TypeScript من بنية نموذجك، لكن عليك صيانة معلومات الأنواع بشكل منفصل عن نموذج البيانات.

أما الـ template-driven forms فتوفّر قدرًا محدودًا جدًا من أمان الأنواع:

```ts
email = '';
password = '';
// TypeScript only knows these are strings, no form-level typing
```

يفهم TypeScript خصائص (property) الـ component، لكنه لا يعرف شيئًا عن بنية النموذج أو التحقق (validation). وتفقد الفحص في وقت التصريف (compile time) لعمليات النموذج.

## اختر أسلوبك {#choose-your-approach}

### استخدم الـ signal forms إذا: {#use-signal-forms-if}

- كنت تبني تطبيقات جديدة معتمدة على الـ signals (Angular v22+)
- كنت تريد أمان أنواع مستنتَجًا من بنية نموذج البيانات
- كان التحقق (validation) المعتمد على الـ schema يروق لك
- كان فريقك على دراية بالـ signals

### استخدم الـ reactive forms إذا: {#use-reactive-forms-if}

- كنت تحتاج إلى استقرار جاهز لبيئة الإنتاج
- كنت تبني نماذج معقدة وديناميكية
- كنت تفضّل الأنماط المعتمدة على الـ observables
- كنت تحتاج إلى تحكم دقيق في حالة (state) النموذج
- كنت تعمل على قاعدة شيفرة قائمة تستخدم الـ reactive forms

### استخدم الـ template-driven forms إذا: {#use-template-driven-forms-if}

- كنت تبني نماذج بسيطة (تسجيل دخول، تواصل، بحث)
- كنت تعمل على نمذجة أولية سريعة
- كان منطق نموذجك مباشرًا وبسيطًا
- كنت تفضّل إبقاء منطق النموذج في الـ templates
- كنت تعمل على قاعدة شيفرة قائمة تستخدم الـ template-driven forms

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن كل أسلوب:

- **الـ signal forms**: راجع [دليل النظرة العامة](guide/forms/signals/overview) للبدء، أو تعمّق في [الـ form models](guide/forms/signals/models) و[التحقق](guide/forms/signals/validation) و[إدارة حالة الحقل](guide/forms/signals/field-state-management)
- **الـ reactive forms**: راجع [دليل الـ reactive forms](guide/forms/reactive-forms) في توثيق Angular
- **الـ template-driven forms**: راجع [دليل الـ template-driven forms](guide/forms/template-driven-forms) في توثيق Angular
