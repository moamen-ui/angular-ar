# الـ form models

الـ form models هي أساس Signal Forms، فهي المصدر الوحيد للحقيقة لبيانات النموذج. يستعرض هذا الدليل طريقة إنشاء الـ form models وتحديثها وتصميمها بحيث تسهل صيانتها.

NOTE: تختلف الـ form models عن الـ signal `model()` في Angular المستخدم للـ two-way binding في الـ components. فالـ form model هو signal قابل للكتابة يخزّن بيانات النموذج، بينما تنشئ `model()` الـ inputs والـ outputs للتواصل بين الـ component الأب (parent) والـ component الابن (child).

## ما المشكلة التي تحلها الـ form models {#what-form-models-solve}

تتطلب النماذج إدارة بيانات تتغير بمرور الوقت. ومن دون بنية واضحة، قد تتبعثر هذه البيانات عبر خصائص (property) الـ component، فيصعب تتبع التغييرات أو التحقق (validation) من المدخلات أو إرسال البيانات إلى الخادم (server).

تحل الـ form models هذه المشكلة بتجميع بيانات النموذج في signal واحد قابل للكتابة. فعندما يتحدّث الـ form model، يعكس النموذج هذه التغييرات تلقائيًا. وعندما يتفاعل المستخدمون مع النموذج، يتحدّث الـ form model تبعًا لذلك.

## إنشاء الـ form models {#creating-models}

الـ form model هو signal قابل للكتابة يُنشأ بدالة `signal()` في Angular. ويحمل الـ signal كائنًا (object) يمثّل بنية بيانات النموذج.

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

تستقبل الدالة [`form()`](api/forms/signals/form) الـ model signal وتنشئ **شجرة حقول (field tree)**، وهي بنية كائنية خاصة تعكس شكل الـ form model. ويمكنك التنقل في شجرة الحقول (الوصول إلى الحقول الفرعية بالترميز النقطي مثل `loginForm.email`)، كما يمكنك استدعاؤها (استدعِ الحقل كأنه دالة (function) للوصول إلى حالته).

يربط الـ directive `[formField]` كل عنصر إدخال (input element) بالحقل المقابل له في شجرة الحقول، فيتيح المزامنة ثنائية الاتجاه تلقائيًا بين واجهة المستخدم والـ form model.

### بنى الـ form models المدعومة {#supported-model-structures}

يبني Signal Forms شجرة الحقول بالمرور على الـ form model. ويجب أن تكون الكائنات (object) والمصفوفات (array) التي تمر عبرها (**الطبقة البنيوية**) كائنات ومصفوفات JavaScript عادية. أما القيم عند **الأوراق** (المواضع التي لا تتضمن حقولًا متداخلة) فتكون عادةً قيمًا أولية (سلاسل نصية (string) أو أرقامًا أو قيمًا منطقية (boolean)) أو `null`. كما تقبل حقول إدخال `date` و`month` و`time` و`week` الأصلية قيم `Date`، ويمكن للـ controls المخصصة أن تقبل أي نوع (type) قيمة تفهمه.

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

IMPORTANT: نسخ الأصناف (class) و`Map` و`Set` **غير مدعومة في الطبقة البنيوية**، حتى وإن كان TypeScript يقبلها. فلا يتحقق Signal Forms من شكل الـ form model في وقت التشغيل (runtime)، ولذلك يقبل إطار العمل (framework) هذه القيم دون رمي خطأ، ثم يتصرف تصرفًا غير صحيح بطرق تختلف باختلاف الشكل. راجع القائمة النقطية أدناه للاطلاع على شرح موجز.

- **نسخ الأصناف** تفقد النموذج الأولي (prototype) الخاص بها عند أول كتابة، لأن Signal Forms ينسخ الكائنات الأب (parent) نسخًا سطحيًا عند التحديث. فتختفي بعد ذلك دوال الصنف (method) والـ getters وفحوص `instanceof`.
- **الكائنات غير القابلة للتوسيع أو المجمّدة داخل المصفوفات** ترمي خطأ عندما يُسند Signal Forms رمز تتبع (tracking symbol) للحفاظ على هوية العناصر عند إعادة ترتيبها.
- **`Map` و`Set`** تنتج عنهما أشجار حقول فارغة، لأن Signal Forms يعدّد العناصر الفرعية باستخدام `Object.keys`.

إذا كان تطبيقك يستخدم الأصناف لنمذجة المجال، فحوّلها إلى كائنات عادية عند حدود النموذج. راجع [التحويل بين الـ form model ونموذج المجال](guide/forms/signals/model-design#translating-between-form-model-and-domain-model).

### استخدام أنواع TypeScript {#using-typescript-types}

مع أن TypeScript يستنتج الأنواع (type) من الكائنات الحرفية (object literals)، فإن تعريف أنواع صريحة يحسّن جودة الشيفرة ويوفّر دعمًا أفضل من IntelliSense.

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

مع الأنواع الصريحة، توفّر شجرة الحقول أمانًا كاملًا للأنواع (type safety). فالوصول إلى `loginForm.email` يكون من النوع `FieldTree<string>`، ومحاولة الوصول إلى خاصية (property) غير موجودة تؤدي إلى خطأ في وقت التصريف (compile time).

```ts
// TypeScript knows this is FieldTree<string>
const emailField = loginForm.email;

// TypeScript error: Property 'username' does not exist
const usernameField = loginForm.username;
```

### تعيين قيم أولية لجميع الحقول {#initializing-all-fields}

ينبغي أن توفّر الـ form models قيمًا أولية لجميع الحقول التي تريد تضمينها في شجرة الحقول.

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

HELPFUL: لا تدعم الـ controls النصية الأصلية مثل `<input type="text">` و`<textarea>` القيمة `null`، فاستخدم `''` لتمثيل القيمة الفارغة.

تُستبعد من شجرة الحقول الحقولُ المضبوطة على `undefined`. والـ form model `{value: undefined}` يتصرف تمامًا مثل `{}`، إذ يُرجع الوصول إلى الحقل `undefined` بدلًا من `FieldTree`.

## قراءة قيم الـ form model {#reading-model-values}

يمكنك الوصول إلى قيم النموذج بطريقتين: مباشرة من الـ model signal، أو عبر الحقول المنفردة. ولكل طريقة غرض مختلف.

### القراءة من الـ form model {#reading-from-the-model}

استخدم الـ model signal عندما تحتاج إلى بيانات النموذج كاملة، كما في أثناء إرسال النموذج:

```ts
async onSubmit() {
  const formData = this.loginModel();
  console.log(formData.email, formData.password);

  // Send to server
  await this.authService.login(formData);
}
```

يُرجع الـ model signal كائن البيانات (object) كاملًا، ولذلك فهو مثالي للعمليات التي تتعامل مع حالة (state) النموذج الكاملة.

### القراءة من حالة الحقل {#reading-from-field-state}

كل حقل في شجرة الحقول دالة (function). ويؤدي استدعاء الحقل إلى إرجاع كائن `FieldState` يحتوي على signals تفاعلية (reactive) لقيمة الحقل وحالة (state) التحقق (validation) وحالة التفاعل.

استخدم حالة الحقل عند التعامل مع حقول منفردة في الـ templates أو في الحسابات التفاعلية:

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

توفّر حالة الحقل signals تفاعلية لقيمة كل حقل، مما يجعلها مناسبة لعرض معلومات خاصة بالحقل أو لإنشاء حالة مشتقة.

TIP: تتضمن حالة الحقل signals كثيرة أخرى إلى جانب `value()`، مثل حالة التحقق (كأن يكون الحقل صالحًا أو غير صالح، والأخطاء)، وتتبع التفاعل (مثل touched وdirty)، والإتاحة (مثل الإخفاء والتعطيل).

راجع [دليل إدارة حالة الحقول](guide/forms/signals/field-state-management) للاطلاع على شرح كامل.

## تحديث الـ form models برمجيًا {#updating-form-models-programmatically}

### استبدال الـ form model باستخدام `set()` {#replacing-form-models-with-set}

استخدم `set()` على الـ form model لاستبدال القيمة كاملة:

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

يناسب هذا الأسلوب تحميل البيانات من الـ API أو إعادة ضبط النموذج بأكمله.

### تحديث حقل واحد مباشرة باستخدام `set()` أو `update()` {#update-a-single-field-directly-with-set-or-update}

استخدم `set()` على قيم الحقول المنفردة لتحديث حالة (state) الحقل مباشرة:

```ts
clearEmail() {
  this.userForm.email().value.set('');
}

incrementAge() {
  this.userForm.age().value.update(currentAge => currentAge + 1);
}
```

تُعرف هذه أيضًا باسم «التحديثات على مستوى الحقل». وهي تنتقل تلقائيًا إلى الـ model signal وتُبقي الاثنين متزامنين.

### مثال: تحميل البيانات من الـ API {#example-loading-data-from-an-api}

من الأنماط الشائعة جلب البيانات وتعبئة الـ form model بها:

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

تتحدّث حقول النموذج تلقائيًا عندما يتغير الـ form model، فتعرض البيانات المجلوبة دون شيفرة إضافية.

### مثال: المزامنة مع الـ service {#example-synchronizing-to-a-service}

في بعض حالات الاستخدام، قد يخزّن الـ service الـ form model:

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

تقرأ دالة (function) الحساب في `linkedSignal` الـ form model الخاص بالـ service، وتتيح الدالة `set`
الموجودة في الخيارات مزامنة الـ form model الخاص بالـ component مع نظيره في الـ service.
فعندما يتغير الـ form model في الـ service تتحدّث حقول النموذج تلقائيًا، وعندما تحدّث
حقول النموذج الـ form model في الـ component يتحدّث نظيره في الـ service تلقائيًا.

## الـ two-way binding للبيانات {#two-way-data-binding}

ينشئ الـ directive `[formField]` مزامنة ثنائية الاتجاه تلقائية بين الـ form model وحالة (state) النموذج وواجهة المستخدم.

### كيف تتدفق البيانات {#how-data-flows}

تتدفق التغييرات في الاتجاهين:

**مدخلات المستخدم ← الـ form model:**

1. يكتب المستخدم في عنصر إدخال (input element)
2. يكتشف الـ directive `[formField]` التغيير
3. تتحدّث حالة (state) الحقل
4. يتحدّث الـ model signal

**التحديث البرمجي ← واجهة المستخدم:**

1. تحدّث الشيفرة الـ form model باستخدام `set()` أو `update()`
2. يُخطر الـ model signal الـ subscribers
3. تتحدّث حالة الحقل
4. يحدّث الـ directive `[formField]` عنصر الإدخال

تحدث هذه المزامنة تلقائيًا. فلا تحتاج إلى كتابة الـ subscriptions أو معالجات الأحداث (event handler) لإبقاء الـ form model وواجهة المستخدم متزامنين.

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

## أنماط بنية الـ form model {#model-structure-patterns}

يمكن أن تكون الـ form models كائنات (object) مسطحة أو أن تحتوي على كائنات ومصفوفات (array) متداخلة (nested). وتؤثر البنية التي تختارها في طريقة وصولك إلى الحقول وتنظيم التحقق (validation).

### الـ form models المسطحة والمتداخلة {#flat-vs-nested-models}

تُبقي الـ form models المسطحة جميع الحقول في المستوى الأعلى:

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

أما الـ form models المتداخلة (nested) فتجمّع الحقول المترابطة:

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
- تمتد قواعد التحقق (validation) عبر عدة مجموعات محتملة

**استخدم البنى المتداخلة عندما:**

- تشكّل الحقول مجموعة مفاهيمية واضحة (كالعنوان)
- تطابق البيانات المجمّعة بنية الـ API
- تريد التحقق من المجموعة بوصفها وحدة واحدة

### التعامل مع الكائنات المتداخلة {#working-with-nested-objects}

يمكنك الوصول إلى الحقول المتداخلة (nested) باتباع مسار الكائن (object):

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

في الـ templates، تربط الحقول المتداخلة بالطريقة نفسها التي تربط بها حقول المستوى الأعلى:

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

يمكن أن تتضمن الـ form models مصفوفات (array) لمجموعات (collection) من العناصر:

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

تحصل عناصر المصفوفة التي تحتوي على كائنات (object) على هويات تتبع تلقائيًا، مما يساعد على الحفاظ على حالة (state) الحقل حتى عندما تتغير مواضع العناصر في المصفوفة. ويضمن ذلك بقاء حالة التحقق (validation) وتفاعلات المستخدم صحيحة عند إعادة ترتيب المصفوفات.

<!-- TBD: For dynamic arrays and complex array operations, see the [Working with arrays guide](guide/forms/signals/arrays). -->

## الخطوات التالية {#next-steps}

تناول هذا الدليل إنشاء الـ form models وتحديث القيم. وتستكشف الأدلة المرتبطة جوانب أخرى من Signal Forms:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/custom-controls" title="الـ controls المخصصة" />
  <!-- <docs-pill href="guide/forms/signals/arrays" title="Working with Arrays" /> -->
</docs-pill-row>
