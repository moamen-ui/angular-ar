# نماذج البيانات (Form models)

نماذج البيانات هي أساس نماذج الإشارات (Signal Forms)، فهي المصدر الوحيد للحقيقة لبيانات النموذج. يستعرض هذا الدليل طريقة إنشاء نماذج البيانات وتحديثها وتصميمها بحيث تسهل صيانتها.

NOTE: تختلف نماذج البيانات عن إشارة (signal) `model()` في Angular المستخدمة للربط ثنائي الاتجاه في المكوّنات (components). فنموذج البيانات إشارة قابلة للكتابة تخزّن بيانات النموذج، بينما تنشئ `model()` مُدخلات ومُخرجات (inputs/outputs) للتواصل بين المكوّن الأب والمكوّن الابن.

## ما المشكلة التي تحلها نماذج البيانات {#what-form-models-solve}

تتطلب النماذج (forms) إدارة بيانات تتغير بمرور الوقت. ومن دون بنية واضحة، قد تتبعثر هذه البيانات عبر خصائص المكوّن، فيصعب تتبع التغييرات أو التحقق من المدخلات أو إرسال البيانات إلى الخادم.

تحل نماذج البيانات هذه المشكلة بتجميع بيانات النموذج في إشارة واحدة قابلة للكتابة. فعندما يتحدّث نموذج البيانات، يعكس النموذج هذه التغييرات تلقائيًا. وعندما يتفاعل المستخدمون مع النموذج، يتحدّث نموذج البيانات تبعًا لذلك.

## إنشاء نماذج البيانات {#creating-models}

نموذج البيانات إشارة قابلة للكتابة تُنشأ بدالة `signal()` في Angular. وتحمل الإشارة كائنًا يمثّل بنية بيانات النموذج.

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [FormField],
  template: `
    <input type="email" [formField]="loginForm.email" />
    <input type="password" [formField]="loginForm.password" />
  `,
})
export class LoginComponent {
  loginModel = signal({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel);
}
```

تستقبل الدالة [`form()`](api/forms/signals/form) إشارة نموذج البيانات وتنشئ **شجرة حقول (field tree)**، وهي بنية كائنية خاصة تعكس شكل نموذج البيانات. ويمكنك التنقل في شجرة الحقول (الوصول إلى الحقول الفرعية بالترميز النقطي مثل `loginForm.email`)، كما يمكنك استدعاؤها (استدعِ الحقل كأنه دالة للوصول إلى حالته).

يربط الموجّه (directive) `[formField]` كل عنصر إدخال بالحقل المقابل له في شجرة الحقول، فيتيح المزامنة ثنائية الاتجاه تلقائيًا بين واجهة المستخدم ونموذج البيانات.

### بنى نماذج البيانات المدعومة {#supported-model-structures}

تبني نماذج الإشارات شجرة الحقول بالمرور على نموذج البيانات. ويجب أن تكون الكائنات والمصفوفات التي تمر عبرها (**الطبقة البنيوية**) كائنات ومصفوفات JavaScript عادية. أما القيم عند **الأوراق** (المواضع التي لا تتضمن حقولًا متداخلة) فتكون عادةً قيمًا أولية (سلاسل نصية أو أرقامًا أو قيمًا منطقية) أو `null`. كما تقبل مدخلات `date` و`month` و`time` و`week` الأصلية قيم `Date`، ويمكن لعناصر التحكم المخصصة أن تقبل أي نوع قيمة تفهمه.

```ts {prefer, header: 'Plain structure'}
interface UserFormModel {
  name: string;
  birthday: Date | null;
  preferences: {
    theme: string;
    notifications: boolean;
  };
  tags: string[];
}

const userModel = signal<UserFormModel>({
  name: '',
  birthday: null,
  preferences: {
    theme: 'dark',
    notifications: true,
  },
  tags: [],
});
```

IMPORTANT: نسخ الأصناف (class instances) و`Map` و`Set` **غير مدعومة في الطبقة البنيوية**، حتى وإن كان TypeScript يقبلها. فنماذج الإشارات لا تتحقق من شكل نموذج البيانات في وقت التشغيل، ولذلك يقبل إطار العمل هذه القيم دون رمي خطأ، ثم يتصرف تصرفًا غير صحيح بطرق تختلف باختلاف الشكل. راجع القائمة النقطية أدناه للاطلاع على شرح موجز.

- **نسخ الأصناف** تفقد النموذج الأولي (prototype) الخاص بها عند أول كتابة، لأن نماذج الإشارات تنسخ الكائنات الأب نسخًا سطحيًا عند التحديث. فتختفي بعد ذلك الدوال (methods) ودوال الجلب (getters) وفحوص `instanceof`.
- **الكائنات غير القابلة للتوسيع أو المجمّدة داخل المصفوفات** ترمي خطأ عندما تُسند نماذج الإشارات رمز تتبع (tracking symbol) للحفاظ على هوية العناصر عند إعادة ترتيبها.
- **`Map` و`Set`** تنتج عنهما أشجار حقول فارغة، لأن نماذج الإشارات تعدّد العناصر الفرعية باستخدام `Object.keys`.

إذا كان تطبيقك يستخدم الأصناف لنمذجة المجال، فحوّلها إلى كائنات عادية عند حدود النموذج. راجع [التحويل بين نموذج البيانات ونموذج المجال](guide/forms/signals/model-design#translating-between-form-model-and-domain-model).

### استخدام أنواع TypeScript {#using-typescript-types}

مع أن TypeScript يستنتج الأنواع من الكائنات الحرفية (object literals)، فإن تعريف أنواع صريحة يحسّن جودة الشيفرة ويوفّر دعمًا أفضل من IntelliSense.

```ts
interface LoginData {
  email: string;
  password: string;
}

export class LoginComponent {
  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel);
}
```

مع الأنواع الصريحة، توفّر شجرة الحقول أمانًا كاملًا للأنواع. فالوصول إلى `loginForm.email` يكون من النوع `FieldTree<string>`، ومحاولة الوصول إلى خاصية غير موجودة تؤدي إلى خطأ في وقت التصريف (compile).

```ts
// TypeScript knows this is FieldTree<string>
const emailField = loginForm.email;

// TypeScript error: Property 'username' does not exist
const usernameField = loginForm.username;
```

### تعيين قيم أولية لجميع الحقول {#initializing-all-fields}

ينبغي أن توفّر نماذج البيانات قيمًا أولية لجميع الحقول التي تريد تضمينها في شجرة الحقول.

```ts {prefer}
// Good: All fields initialized
const userModel = signal({
  name: '',
  email: '',
  age: 0,
});
```

```ts {avoid}
// Avoid: Missing initial value
const userModel = signal({
  name: '',
  email: '',
  // age field is not defined - cannot access userForm.age
});
```

أما الحقول الاختيارية، فاضبطها صراحةً على قيمة فارغة أو `null`:

```ts
interface UserData {
  name: string;
  email: string;
  phoneNumber: string | null;
}

const userModel = signal<UserData>({
  name: '',
  email: '',
  phoneNumber: null,
});
```

HELPFUL: لا تدعم عناصر التحكم النصية الأصلية مثل `<input type="text">` و`<textarea>` القيمة `null`، فاستخدم `''` لتمثيل القيمة الفارغة.

تُستبعد من شجرة الحقول الحقولُ المضبوطة على `undefined`. ونموذج البيانات `{value: undefined}` يتصرف تمامًا مثل `{}`، إذ يُرجع الوصول إلى الحقل `undefined` بدلًا من `FieldTree`.

## قراءة قيم نموذج البيانات {#reading-model-values}

يمكنك الوصول إلى قيم النموذج بطريقتين: مباشرة من إشارة نموذج البيانات، أو عبر الحقول المنفردة. ولكل طريقة غرض مختلف.

### القراءة من نموذج البيانات {#reading-from-the-model}

استخدم إشارة نموذج البيانات عندما تحتاج إلى بيانات النموذج كاملة، كما في أثناء إرسال النموذج:

```ts
async onSubmit() {
  const formData = this.loginModel();
  console.log(formData.email, formData.password);

  // Send to server
  await this.authService.login(formData);
}
```

تُرجع إشارة نموذج البيانات كائن البيانات كاملًا، ولذلك فهي مثالية للعمليات التي تتعامل مع حالة النموذج الكاملة.

### القراءة من حالة الحقل {#reading-from-field-state}

كل حقل في شجرة الحقول دالة. ويؤدي استدعاء الحقل إلى إرجاع كائن `FieldState` يحتوي على إشارات تفاعلية لقيمة الحقل وحالة التحقق (validation) وحالة التفاعل.

استخدم حالة الحقل عند التعامل مع حقول منفردة في القوالب (templates) أو في الحسابات التفاعلية:

```angular-ts
@Component({
  template: `
    <p>Current email: {{ loginForm.email().value() }}</p>
    <p>Password length: {{ passwordLength() }}</p>
  `,
})
export class LoginComponent {
  loginModel = signal({email: '', password: ''});
  loginForm = form(this.loginModel);

  passwordLength = computed(() => {
    return this.loginForm.password().value().length;
  });
}
```

توفّر حالة الحقل إشارات تفاعلية لقيمة كل حقل، مما يجعلها مناسبة لعرض معلومات خاصة بالحقل أو لإنشاء حالة مشتقة.

TIP: تتضمن حالة الحقل إشارات كثيرة أخرى إلى جانب `value()`، مثل حالة التحقق (كأن يكون الحقل صالحًا أو غير صالح، والأخطاء)، وتتبع التفاعل (مثل touched وdirty)، والإتاحة (مثل الإخفاء والتعطيل).

راجع [دليل إدارة حالة الحقول](guide/forms/signals/field-state-management) للاطلاع على شرح كامل.

## تحديث نماذج البيانات برمجيًا {#updating-form-models-programmatically}

### استبدال نموذج البيانات باستخدام `set()` {#replacing-form-models-with-set}

استخدم `set()` على نموذج البيانات لاستبدال القيمة كاملة:

```ts
loadUserData() {
  this.userModel.set({
    name: 'Alice',
    email: 'alice@example.com',
    age: 30,
  });
}

resetForm() {
  this.userModel.set({
    name: '',
    email: '',
    age: 0,
  });
}
```

يناسب هذا الأسلوب تحميل البيانات من واجهة برمجية (API) أو إعادة ضبط النموذج بأكمله.

### تحديث حقل واحد مباشرة باستخدام `set()` أو `update()` {#update-a-single-field-directly-with-set-or-update}

استخدم `set()` على قيم الحقول المنفردة لتحديث حالة الحقل مباشرة:

```ts
clearEmail() {
  this.userForm.email().value.set('');
}

incrementAge() {
  this.userForm.age().value.update(currentAge => currentAge + 1);
}
```

تُعرف هذه أيضًا باسم «التحديثات على مستوى الحقل». وهي تنتقل تلقائيًا إلى إشارة نموذج البيانات وتُبقي الاثنين متزامنين.

### مثال: تحميل البيانات من API {#example-loading-data-from-an-api}

من الأنماط الشائعة جلب البيانات وتعبئة نموذج البيانات بها:

```ts
export class UserProfileComponent {
  userModel = signal({
    name: '',
    email: '',
    bio: '',
  });

  userForm = form(this.userModel);
  private userService = inject(UserService);

  ngOnInit() {
    this.loadUserProfile();
  }

  async loadUserProfile() {
    const userData = await this.userService.getUserProfile();
    this.userModel.set(userData);
  }
}
```

تتحدّث حقول النموذج تلقائيًا عندما يتغير نموذج البيانات، فتعرض البيانات المجلوبة دون شيفرة إضافية.

### مثال: المزامنة مع خدمة {#example-synchronizing-to-a-service}

في بعض حالات الاستخدام، قد تخزّن خدمة (service) نموذج البيانات:

```ts
@Service()
export class FormService {
  private readonly formModel = signal<UserFormModel>({ name: '', birthday: null });
  public readonly model = this.formModel.asReadonly();

  public syncFormModel(value: UserFormModel) {
    this.formModel.set(value);
  }

  // Model set synchronously or asynchronously elsewhere in service
}

@Component(...)
export class UserForm {
  private readonly formService = inject(FormService);

  private readonly formModel = linkedSignal(() => this.formService.model(), {
    set: (value) => this.formService.syncFormModel(value),
  });

  protected readonly form = form(this.formModel);
}
```

تقرأ دالة الحساب في `linkedSignal` نموذج البيانات الخاص بالخدمة، وتتيح الدالة `set`
الموجودة في الخيارات مزامنة نموذج البيانات الخاص بالمكوّن مع نظيره في الخدمة.
فتتحدّث حقول النموذج تلقائيًا عندما يتغير نموذج البيانات في الخدمة، كما يتحدّث
نموذج البيانات في الخدمة تلقائيًا عندما تحدّث حقول النموذج نموذج البيانات في المكوّن.

## الربط ثنائي الاتجاه للبيانات {#two-way-data-binding}

ينشئ الموجّه `[formField]` مزامنة ثنائية الاتجاه تلقائية بين نموذج البيانات وحالة النموذج وواجهة المستخدم.

### كيف تتدفق البيانات {#how-data-flows}

تتدفق التغييرات في الاتجاهين:

**مدخلات المستخدم ← نموذج البيانات:**

1. يكتب المستخدم في عنصر إدخال
2. يكتشف الموجّه `[formField]` التغيير
3. تتحدّث حالة الحقل
4. تتحدّث إشارة نموذج البيانات

**التحديث البرمجي ← واجهة المستخدم:**

1. تحدّث الشيفرة نموذج البيانات باستخدام `set()` أو `update()`
2. تُخطر إشارة نموذج البيانات المشتركين فيها
3. تتحدّث حالة الحقل
4. يحدّث الموجّه `[formField]` عنصر الإدخال

تحدث هذه المزامنة تلقائيًا. فلا تحتاج إلى كتابة اشتراكات أو معالجات أحداث لإبقاء نموذج البيانات وواجهة المستخدم متزامنين.

### مثال: الاتجاهان معًا {#example-both-directions}

```angular-ts
@Component({
  template: `
    <input type="text" [formField]="userForm.name" />
    <button (click)="setName('Bob')">Set Name to Bob</button>
    <p>Current name: {{ userModel().name }}</p>
  `,
})
export class UserComponent {
  userModel = signal({name: ''});
  userForm = form(this.userModel);

  setName(name: string) {
    this.userForm.name().value.set(name);
    // Input automatically displays 'Bob'
  }
}
```

عندما يكتب المستخدم في حقل الإدخال، تتحدّث `userModel().name`. وعند النقر على الزر، تتغير قيمة حقل الإدخال إلى "Bob". ولا حاجة إلى أي شيفرة للمزامنة اليدوية.

## أنماط بنية نموذج البيانات {#model-structure-patterns}

يمكن أن تكون نماذج البيانات كائنات مسطحة أو أن تحتوي على كائنات ومصفوفات متداخلة. وتؤثر البنية التي تختارها في طريقة وصولك إلى الحقول وتنظيم التحقق.

### نماذج البيانات المسطحة والمتداخلة {#flat-vs-nested-models}

تُبقي نماذج البيانات المسطحة جميع الحقول في المستوى الأعلى:

```ts
// Flat structure
const userModel = signal({
  name: '',
  email: '',
  street: '',
  city: '',
  state: '',
  zip: '',
});
```

أما نماذج البيانات المتداخلة فتجمّع الحقول المترابطة:

```ts
// Nested structure
const userModel = signal({
  name: '',
  email: '',
  address: {
    street: '',
    city: '',
    state: '',
    zip: '',
  },
});
```

**استخدم البنى المسطحة عندما:**

- لا تكون للحقول تجميعات مفاهيمية واضحة
- تريد وصولًا أبسط إلى الحقول (`userForm.city` مقابل `userForm.address.city`)
- تمتد قواعد التحقق عبر عدة مجموعات محتملة

**استخدم البنى المتداخلة عندما:**

- تشكّل الحقول مجموعة مفاهيمية واضحة (كالعنوان)
- تطابق البيانات المجمّعة بنية واجهتك البرمجية
- تريد التحقق من المجموعة بوصفها وحدة واحدة

### التعامل مع الكائنات المتداخلة {#working-with-nested-objects}

يمكنك الوصول إلى الحقول المتداخلة باتباع مسار الكائن:

```ts
const userModel = signal({
  profile: {
    firstName: '',
    lastName: '',
  },
  settings: {
    theme: 'light',
    notifications: true,
  },
});

const userForm = form(userModel);

// Access nested fields
userForm.profile.firstName; // FieldTree<string>
userForm.settings.theme; // FieldTree<string>
```

في القوالب، تربط الحقول المتداخلة بالطريقة نفسها التي تربط بها حقول المستوى الأعلى:

```angular-ts
@Component({
  template: `
    <input [formField]="userForm.profile.firstName" />
    <input [formField]="userForm.profile.lastName" />

    <select [formField]="userForm.settings.theme">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  `,
})
```

### التعامل مع المصفوفات {#working-with-arrays}

يمكن أن تتضمن نماذج البيانات مصفوفات لمجموعات من العناصر:

```ts
const orderModel = signal({
  customerName: '',
  items: [{product: '', quantity: 0, price: 0}],
});

const orderForm = form(orderModel);

// Access array items by index
orderForm.items[0].product; // FieldTree<string>
orderForm.items[0].quantity; // FieldTree<number>
```

تحصل عناصر المصفوفة التي تحتوي على كائنات على هويات تتبع تلقائيًا، مما يساعد على الحفاظ على حالة الحقل حتى عندما تتغير مواضع العناصر في المصفوفة. ويضمن ذلك بقاء حالة التحقق وتفاعلات المستخدم صحيحة عند إعادة ترتيب المصفوفات.

<!-- TBD: For dynamic arrays and complex array operations, see the [Working with arrays guide](guide/forms/signals/arrays). -->

## الخطوات التالية {#next-steps}

تناول هذا الدليل إنشاء نماذج البيانات وتحديث القيم. وتستكشف الأدلة المرتبطة جوانب أخرى من نماذج الإشارات:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/custom-controls" title="عناصر التحكم المخصصة" />
  <!-- <docs-pill href="guide/forms/signals/arrays" title="Working with Arrays" /> -->
</docs-pill-row>
