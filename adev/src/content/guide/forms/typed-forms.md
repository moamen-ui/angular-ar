# النماذج محددة الأنواع

بدءًا من Angular 14، أصبحت الـ reactive forms محددة الأنواع بصرامة افتراضيًا.

كخلفية لهذا الدليل، يُفترض أن تكون ملمًا بـ [الـ reactive forms في Angular](guide/forms/reactive-forms).

## نظرة عامة على النماذج محددة الأنواع {#overview-of-typed-forms}

<docs-video src="https://www.youtube.com/embed/L-odCf4MfJc" title="النماذج محددة الأنواع في Angular" />

مع الـ reactive forms في Angular، تحدد صراحةً _form model_ للنموذج. وكمثال بسيط، تأمل نموذج تسجيل دخول المستخدم الأساسي هذا:

```ts
const login = new FormGroup({
  email: new FormControl(''),
  password: new FormControl(''),
});
```

يوفر Angular العديد من الـ APIs للتفاعل مع `FormGroup` هذا. على سبيل المثال، يمكنك استدعاء `login.value` و`login.controls` و`login.patchValue` وغيرها. (للاطلاع على مرجع الـ API الكامل، راجع [توثيق الـ API](api/forms/FormGroup).)

في إصدارات Angular السابقة، كانت معظم هذه الـ APIs تتضمن `any` في موضع ما من أنواعها، ولم يكن التفاعل مع بنية الـ controls، أو مع القيم نفسها، آمن الأنواع. على سبيل المثال: كان بإمكانك كتابة الشيفرة غير الصالحة التالية:

```ts
const emailDomain = login.value.email.domain;
```

مع الـ reactive forms محددة الأنواع بصرامة، لا ينجح تصريف (compile) الشيفرة أعلاه، لأنه لا توجد خاصية `domain` في `email`.

إضافةً إلى الأمان الإضافي، تتيح الأنواع مجموعة متنوعة من التحسينات الأخرى، مثل إكمال تلقائي أفضل في الـ IDEs وطريقة صريحة لتحديد بنية النموذج.

تنطبق هذه التحسينات حاليًا على الـ _reactive forms_ فقط (وليس على [الـ _template-driven forms_](guide/forms/template-driven-forms)).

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

يتكون أبسط نموذج ممكن من control واحد:

```ts
const email = new FormControl('angularrox@gmail.com');
```

سيُستنتج تلقائيًا أن نوع الـ control هذا هو `FormControl<string|null>`. وسيفرض TypeScript هذا النوع تلقائيًا في كل [الـ API الخاص بـ `FormControl`](api/forms/FormControl)، مثل `email.value` و`email.valueChanges` و`email.setValue(...)`.

### قابلية أن تكون القيمة null {#nullability}

قد تتساءل: لماذا يتضمن نوع الـ control هذا `null`؟ ذلك لأن الـ control يمكن أن يصبح `null` في أي وقت، عند استدعاء reset:

```ts
const email = new FormControl('angularrox@gmail.com');
email.reset();
console.log(email.value); // null
```

سيفرض TypeScript أن تعالج دائمًا احتمال أن يكون الـ control قد أصبح `null`. إذا أردت جعل الـ control هذا غير قابل لأن يكون null، فيمكنك استخدام الخيار `nonNullable`. سيؤدي هذا إلى إعادة تعيين الـ control إلى قيمته الأولية بدلًا من `null`:

```ts
const email = new FormControl('angularrox@gmail.com', {nonNullable: true});
email.reset();
console.log(email.value); // angularrox@gmail.com
```

نكرر للتأكيد: يؤثر هذا الخيار على سلوك نموذجك وقت التشغيل (runtime) عند استدعاء `.reset()`، وينبغي تغييره بحذر.

### تحديد نوع صريح {#specifying-an-explicit-type}

يمكنك تحديد النوع بدلًا من الاعتماد على الاستنتاج. تأمل control مهيأ بالقيمة `null`. بما أن القيمة الأولية هي `null`، سيستنتج TypeScript النوع `FormControl<null>`، وهو أضيق مما نريد.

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

يحتوي `FormArray` على قائمة غير محددة الطول من الـ controls. ويقابل معامل النوع (type parameter) نوعَ كل control داخلي:

```ts
const names = new FormArray([new FormControl('Alex')]);
names.push(new FormControl('Jess'));
```

مرر مصفوفة (array) من الـ controls إلى `aliases.push()` عندما تحتاج إلى إضافة عدة عناصر دفعة واحدة.

```ts
const aliases = new FormArray([new FormControl('ng')]);
aliases.push([new FormControl('ngDev'), new FormControl('ngAwesome')]);
```

ستكون الـ controls الداخلية في `FormArray` هذا من النوع `FormControl<string|null>`.

إذا أردت أن تكون داخل المصفوفة عناصر من أنواع متعددة مختلفة، فيجب أن تستخدم `UntypedFormArray`، لأن TypeScript لا يستطيع استنتاج أي نوع عنصر (element) سيقع في أي موضع.

يوفر `FormArray` أيضًا الدالة `clear()` لإزالة جميع الـ controls التي يحتويها:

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

في أي `FormGroup`، [يمكن تعطيل الـ controls](api/forms/FormGroup). ولن يظهر أي control معطل في قيمة المجموعة.

ونتيجةً لذلك، يكون نوع `login.value` هو `Partial<{email: string, password: string}>`. وتعني `Partial` في هذا النوع أن كل عضو قد يكون undefined.

وبتحديد أكبر، يكون نوع `login.value.email` هو `string|undefined`، وسيفرض TypeScript أن تعالج القيمة التي قد تكون `undefined` (إذا كان `strictNullChecks` مفعّلًا لديك).

إذا أردت الوصول إلى القيمة _بما فيها_ الـ controls المعطلة، وبذلك تتفادى الحقول التي قد تكون `undefined`، فيمكنك استخدام `login.getRawValue()`.

### الـ controls الاختيارية والمجموعات الديناميكية {#optional-controls-and-dynamic-groups}

تحتوي بعض النماذج على controls قد تكون موجودة أو لا، ويمكن إضافتها وإزالتها وقت التشغيل (runtime). يمكنك تمثيل هذه الـ controls باستخدام _الحقول الاختيارية_:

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

في هذا النموذج، نحدد النوع صراحةً، مما يتيح لنا جعل الـ control `password` اختياريًا. وسيفرض TypeScript أن تقتصر الإضافة أو الإزالة على الـ controls الاختيارية فقط.

### `FormRecord`

لا تتوافق بعض استخدامات `FormGroup` مع النمط أعلاه لأن المفاتيح غير معروفة مسبقًا. وقد صُمم الصنف `FormRecord` لهذه الحالة:

```ts
const addresses = new FormRecord<FormControl<string | null>>({});
addresses.addControl('Andrew', new FormControl('2340 Folsom St'));
```

يمكن إضافة أي control من النوع `string|null` إلى `FormRecord` هذا.

إذا كنت تحتاج إلى `FormGroup` ديناميكي (غير محدد المفاتيح) وغير متجانس (الـ controls من أنواع مختلفة) معًا، فلا يمكن تحقيق أمان أنواع محسّن، وينبغي أن تستخدم `UntypedFormGroup`.

يمكن أيضًا بناء `FormRecord` باستخدام `FormBuilder`:

```ts
const addresses = fb.record({'Andrew': '2340 Folsom St'});
```

## `FormBuilder` و`NonNullableFormBuilder` {#formbuilder-and-nonnullableformbuilder}

رُقّي الصنف `FormBuilder` ليدعم الأنواع الجديدة أيضًا، بالطريقة نفسها كما في الأمثلة أعلاه.

إضافةً إلى ذلك، تتوفر أداة بناء أخرى: `NonNullableFormBuilder`. هذا النوع اختصار لتحديد `{nonNullable: true}` في كل control، ويمكنه التخلص من قدر كبير من الـ boilerplate في النماذج الكبيرة غير القابلة لأن تكون null. يمكنك الوصول إليه باستخدام الخاصية `nonNullable` في `FormBuilder`:

```ts
const fb = new FormBuilder();
const login = fb.nonNullable.group({
  email: '',
  password: '',
});
```

في المثال أعلاه، لن يقبل كلا الـ controls الداخليين القيمة null (أي سيُعيَّن `nonNullable`).

يمكنك أيضًا حقنه باستخدام الاسم `NonNullableFormBuilder`.
