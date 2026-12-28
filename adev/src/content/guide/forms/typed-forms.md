# النماذج محددة الأنواع

بدءًا من Angular 14، أصبحت النماذج التفاعلية (reactive forms) محددة الأنواع بصرامة افتراضيًا.

كخلفية لهذا الدليل، يُفترض أن تكون ملمًا بـ [النماذج التفاعلية في Angular](guide/forms/reactive-forms).

## نظرة عامة على النماذج محددة الأنواع {#overview-of-typed-forms}

<docs-video src="https://www.youtube.com/embed/L-odCf4MfJc" title="النماذج محددة الأنواع في Angular" />

في النماذج التفاعلية في Angular، تحدد صراحةً _نموذج البيانات_ الخاص بالنموذج (form model). وكمثال بسيط، تأمل نموذج تسجيل دخول المستخدم الأساسي هذا:

```ts
const login = new FormGroup({
  email: new FormControl(''),
  password: new FormControl(''),
});
```

يوفر Angular العديد من الواجهات البرمجية للتفاعل مع `FormGroup` هذا. على سبيل المثال، يمكنك استدعاء `login.value` و`login.controls` و`login.patchValue` وغيرها. (للاطلاع على مرجع الواجهة البرمجية الكامل، راجع [توثيق الواجهة البرمجية](api/forms/FormGroup).)

في إصدارات Angular السابقة، كانت معظم هذه الواجهات البرمجية تتضمن `any` في موضع ما من أنواعها، ولم يكن التفاعل مع بنية عناصر التحكم (controls)، أو مع القيم نفسها، آمن الأنواع. على سبيل المثال: كان بإمكانك كتابة الشيفرة غير الصالحة التالية:

```ts
const emailDomain = login.value.email.domain;
```

مع النماذج التفاعلية محددة الأنواع بصرامة، لا تنجح تصريف (compile) الشيفرة أعلاه، لأنه لا توجد خاصية `domain` في `email`.

إضافةً إلى الأمان الإضافي، تتيح الأنواع مجموعة متنوعة من التحسينات الأخرى، مثل إكمال تلقائي أفضل في بيئات التطوير المتكاملة (IDEs) وطريقة صريحة لتحديد بنية النموذج.

تنطبق هذه التحسينات حاليًا على النماذج _التفاعلية_ فقط (وليس على [النماذج _المعتمدة على القالب_](guide/forms/template-driven-forms)).

## النماذج غير محددة الأنواع {#untyped-forms}

لا تزال النماذج غير محددة الأنواع مدعومة، وستستمر في العمل كما كانت من قبل. ولاستخدامها، يجب أن تستورد رموز `Untyped` من `@angular/forms`:

```ts
const login = new UntypedFormGroup({
  email: new UntypedFormControl(''),
  password: new UntypedFormControl(''),
});
```

لكل رمز `Untyped` الدلالات نفسها تمامًا كما في إصدارات Angular السابقة. وبإزالة البادئات `Untyped`، يمكنك تفعيل الأنواع تدريجيًا.

## `FormControl`: البدء {#formcontrol-getting-started}

يتكون أبسط نموذج ممكن من عنصر تحكم واحد:

```ts
const email = new FormControl('angularrox@gmail.com');
```

سيُستنتج تلقائيًا أن نوع عنصر التحكم هذا هو `FormControl<string|null>`. وسيفرض TypeScript هذا النوع تلقائيًا في كل [واجهة `FormControl` البرمجية](api/forms/FormControl)، مثل `email.value` و`email.valueChanges` و`email.setValue(...)`.

### قابلية أن تكون القيمة null {#nullability}

قد تتساءل: لماذا يتضمن نوع عنصر التحكم هذا `null`؟ ذلك لأن عنصر التحكم يمكن أن يصبح `null` في أي وقت، عند استدعاء reset:

```ts
const email = new FormControl('angularrox@gmail.com');
email.reset();
console.log(email.value); // null
```

سيفرض TypeScript أن تعالج دائمًا احتمال أن يكون عنصر التحكم قد أصبح `null`. إذا أردت جعل عنصر التحكم هذا غير قابل لأن يكون null، فيمكنك استخدام الخيار `nonNullable`. سيؤدي هذا إلى إعادة تعيين عنصر التحكم إلى قيمته الأولية بدلًا من `null`:

```ts
const email = new FormControl('angularrox@gmail.com', {nonNullable: true});
email.reset();
console.log(email.value); // angularrox@gmail.com
```

نكرر للتأكيد: يؤثر هذا الخيار على سلوك نموذجك وقت التشغيل عند استدعاء `.reset()`، وينبغي تغييره بحذر.

### تحديد نوع صريح {#specifying-an-explicit-type}

يمكنك تحديد النوع بدلًا من الاعتماد على الاستنتاج. تأمل عنصر تحكم مهيأ بالقيمة `null`. بما أن القيمة الأولية هي `null`، سيستنتج TypeScript النوع `FormControl<null>`، وهو أضيق مما نريد.

```ts
const email = new FormControl(null);
email.setValue('angularrox@gmail.com'); // Error!
```

ولمنع ذلك، نحدد النوع صراحةً على أنه `string|null`:

```ts
const email = new FormControl<string | null>(null);
email.setValue('angularrox@gmail.com');
```

## `FormArray`: مجموعات ديناميكية متجانسة {#formarray-dynamic-homogeneous-collections}

يحتوي `FormArray` على قائمة غير محددة الطول من عناصر التحكم. ويقابل معامل النوع نوعَ كل عنصر تحكم داخلي:

```ts
const names = new FormArray([new FormControl('Alex')]);
names.push(new FormControl('Jess'));
```

مرر مصفوفة من عناصر التحكم إلى `aliases.push()` عندما تحتاج إلى إضافة عدة عناصر دفعة واحدة.

```ts
const aliases = new FormArray([new FormControl('ng')]);
aliases.push([new FormControl('ngDev'), new FormControl('ngAwesome')]);
```

ستكون عناصر التحكم الداخلية في `FormArray` هذا من النوع `FormControl<string|null>`.

إذا أردت أن تكون داخل المصفوفة عناصر من أنواع متعددة مختلفة، فيجب أن تستخدم `UntypedFormArray`، لأن TypeScript لا يستطيع استنتاج أي نوع عنصر سيقع في أي موضع.

يوفر `FormArray` أيضًا الدالة `clear()` لإزالة جميع عناصر التحكم التي يحتويها:

```ts
const aliases = new FormArray([new FormControl('ngDev'), new FormControl('ngAwesome')]);
aliases.clear();
console.log(aliases.length); // 0
```

## `FormGroup` و`FormRecord` {#formgroup-and-formrecord}

يوفر Angular النوع `FormGroup` للنماذج ذات المجموعة المحددة سلفًا من المفاتيح، ونوعًا يسمى `FormRecord` للمجموعات غير المحددة أو الديناميكية.

### القيم الجزئية {#partial-values}

تأمل مرة أخرى نموذج تسجيل الدخول:

```ts
const login = new FormGroup({
  email: new FormControl('', {nonNullable: true}),
  password: new FormControl('', {nonNullable: true}),
});
```

في أي `FormGroup`، [يمكن تعطيل عناصر التحكم](api/forms/FormGroup). ولن يظهر أي عنصر تحكم معطل في قيمة المجموعة.

ونتيجةً لذلك، يكون نوع `login.value` هو `Partial<{email: string, password: string}>`. وتعني `Partial` في هذا النوع أن كل عضو قد يكون undefined.

وبتحديد أكبر، يكون نوع `login.value.email` هو `string|undefined`، وسيفرض TypeScript أن تعالج القيمة التي قد تكون `undefined` (إذا كان `strictNullChecks` مفعّلًا لديك).

إذا أردت الوصول إلى القيمة _بما فيها_ عناصر التحكم المعطلة، وبذلك تتفادى الحقول التي قد تكون `undefined`، فيمكنك استخدام `login.getRawValue()`.

### عناصر التحكم الاختيارية والمجموعات الديناميكية {#optional-controls-and-dynamic-groups}

تحتوي بعض النماذج على عناصر تحكم قد تكون موجودة أو لا، ويمكن إضافتها وإزالتها وقت التشغيل. يمكنك تمثيل عناصر التحكم هذه باستخدام _الحقول الاختيارية_:

```ts
interface LoginForm {
  email: FormControl<string>;
  password?: FormControl<string>;
}

const login = new FormGroup<LoginForm>({
  email: new FormControl('', {nonNullable: true}),
  password: new FormControl('', {nonNullable: true}),
});

login.removeControl('password');
```

في هذا النموذج، نحدد النوع صراحةً، مما يتيح لنا جعل عنصر التحكم `password` اختياريًا. وسيفرض TypeScript أن تقتصر الإضافة أو الإزالة على عناصر التحكم الاختيارية فقط.

### `FormRecord`

لا تتوافق بعض استخدامات `FormGroup` مع النمط أعلاه لأن المفاتيح غير معروفة مسبقًا. وقد صُمم الصنف `FormRecord` لهذه الحالة:

```ts
const addresses = new FormRecord<FormControl<string | null>>({});
addresses.addControl('Andrew', new FormControl('2340 Folsom St'));
```

يمكن إضافة أي عنصر تحكم من النوع `string|null` إلى `FormRecord` هذا.

إذا كنت تحتاج إلى `FormGroup` ديناميكي (غير محدد المفاتيح) وغير متجانس (عناصر التحكم من أنواع مختلفة) معًا، فلا يمكن تحقيق أمان أنواع محسّن، وينبغي أن تستخدم `UntypedFormGroup`.

يمكن أيضًا بناء `FormRecord` باستخدام `FormBuilder`:

```ts
const addresses = fb.record({'Andrew': '2340 Folsom St'});
```

## `FormBuilder` و`NonNullableFormBuilder` {#formbuilder-and-nonnullableformbuilder}

رُقّي الصنف `FormBuilder` ليدعم الأنواع الجديدة أيضًا، بالطريقة نفسها كما في الأمثلة أعلاه.

إضافةً إلى ذلك، تتوفر أداة بناء أخرى: `NonNullableFormBuilder`. هذا النوع اختصار لتحديد `{nonNullable: true}` في كل عنصر تحكم، ويمكنه التخلص من قدر كبير من الشيفرة المتكررة في النماذج الكبيرة غير القابلة لأن تكون null. يمكنك الوصول إليه باستخدام الخاصية `nonNullable` في `FormBuilder`:

```ts
const fb = new FormBuilder();
const login = fb.nonNullable.group({
  email: '',
  password: '',
});
```

في المثال أعلاه، سيكون كلا عنصري التحكم الداخليين غير قابلين لأن يكونا null (أي سيُعيَّن `nonNullable`).

يمكنك أيضًا حقنه باستخدام الاسم `NonNullableFormBuilder`.
