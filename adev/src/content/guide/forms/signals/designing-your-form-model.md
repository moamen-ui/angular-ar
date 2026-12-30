# تصميم الـ form model

يتبع Signal Forms أسلوبًا يقوده الـ form model، إذ يشتق حالة (state) النموذج وبنيته مباشرة من الـ form model الذي تقدّمه. ولأنه الأساس الذي يقوم عليه النموذج بأكمله، فمن المهم أن تبدأ بـ form model جيد التصميم. يستعرض هذا الدليل أفضل الممارسات لتصميم الـ form models.

## الـ form model مقابل نموذج المجال {#form-model-vs-domain-model}

تُستخدم النماذج لجمع مدخلات المستخدم. ويُرجَّح أن يكون في تطبيقك نموذج مجال (domain model) يمثّل هذه المدخلات بطريقة محسَّنة لمنطق العمل أو للتخزين. غير أنه كثيرًا ما يكون _مختلفًا_ عن الطريقة التي نريد بها نمذجة البيانات في النموذج.

يمثّل الـ form model مدخلات المستخدم الخام كما تظهر في واجهة المستخدم. فمثلًا، قد تطلب من المستخدم في أحد النماذج اختيار تاريخ وفترة زمنية لموعد في حقلي إدخال منفصلين، حتى لو كان نموذج المجال يمثّلهما بكائن `Date` واحد في JavaScript.

```ts
interface AppointmentFormModel {
  name: string; // Appointment owner's name
  date: Date | null; // Appointment date (carries only date information, time component is unused)
  time: string; // Selected time as a string
}

interface AppointmentDomainModel {
  name: string; // Appointment owner's name
  time: Date; // Appointment time (carries both date and time information)
}
```

ينبغي أن تستخدم النماذج form model مصمّمًا خصيصًا لتجربة الإدخال، بدلًا من مجرد إعادة استخدام نموذج المجال.

## أفضل الممارسات للـ form models {#form-model-best-practices}

### استخدم أنواعًا محددة {#use-specific-types}

عرّف دائمًا واجهات (interface) أو أنواعًا (type) للـ form models كما هو موضح في [استخدام أنواع TypeScript](/guide/forms/signals/models#using-typescript-types). فالأنواع الصريحة توفّر دعمًا أفضل من IntelliSense، وتكشف الأخطاء في وقت التصريف (compile time)، وتكون بمثابة توثيق للبيانات التي يحتويها النموذج.

### هيّئ جميع الحقول {#initialize-all-fields}

قدّم قيمًا أولية لكل حقل في الـ form model:

```ts {prefer, header: 'All fields initialized'}
const taskModel = signal({
  title: '',
  description: '',
  priority: 'medium',
  completed: false,
});
```

```ts {avoid, header: 'Partial initialization'}
const taskModel = signal({
  title: '',
  // Missing description, priority, completed
});
```

يعني غياب القيم الأولية أن هذه الحقول لن تكون موجودة في شجرة (tree) الحقول، فيتعذر الوصول إليها للتفاعل مع النموذج.

### أبقِ الـ form models مركّزة {#keep-models-focused}

ينبغي أن يمثّل كل form model نموذجًا واحدًا أو مجموعة متماسكة من البيانات المترابطة:

```ts {prefer, header: 'Focused on a single purpose'}
const loginModel = signal({
  email: '',
  password: '',
});
```

```ts {avoid, header: 'Mixing unrelated concerns'}
const appModel = signal({
  // Login data
  email: '',
  password: '',
  // User preferences
  theme: 'light',
  language: 'en',
  // Shopping cart
  cartItems: [],
});
```

يجعل الفصلُ بين الـ form models بحسب الغرض النماذجَ أسهل فهمًا وإعادة استخدام. وأنشئ عدة نماذج إذا كنت تدير مجموعات بيانات متمايزة.

### راعِ متطلبات التحقق {#consider-validation-requirements}

صمّم الـ form models مع مراعاة التحقق (validation). وجمّع الحقول التي يُتحقق منها معًا:

```ts {prefer, header: 'Related fields grouped for comparison'}
// Password fields grouped for comparison
interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
```

تجعل هذه البنية التحققَ عبر الحقول (مثل التأكد من تطابق `newPassword` مع `confirmPassword`) أكثر طبيعية.

### طابق أنواع البيانات مع الـ controls في واجهة المستخدم {#match-data-types-to-ui-controls}

ينبغي أن تطابق خصائص (property) الـ form model أنواع (type) البيانات التي تتوقعها الـ controls في واجهة المستخدم.

فعلى سبيل المثال، تخيّل نموذج طلب مشروبات يتضمن حقل `size` (عبوة من 6 أو 12 أو 24) وحقل `quantity`. تستخدم واجهة المستخدم قائمة منسدلة (`<select>`) للحجم وحقل إدخال رقمي (`<input type="number">`) للكمية.

يتعامل كلا الـ controls مع الأرقام، لذا يمكن تمثيل `size` و`quantity` بأرقام. وعندما يحمل الحقل رقمًا أو `null`، يحوّل Signal Forms قيمة الخيار المحدد إلى رقم نيابة عنك. ويؤدي تحديد خيار فارغ (`<option value="">`) أو مسح حقل الإدخال الرقمي إلى ضبط القيمة على `null`، لذلك أدرج `null` في الأنواع.

```ts {prefer, header: 'Appropriate data types for the bound UI controls'}
interface BeverageOrderFormModel {
  size: number | null; // Bound to: <select> (option values: "", "6", "12", "24")
  quantity: number | null; // Bound to: <input type="number">
}
```

أما إذا كانت قيم الخيارات نصية، مثل `"small"` و`"large"`، فمثّل الحقل بسلسلة نصية (string). فعنصر `<select>` لا يدعم الأنواع التي تخلط السلاسل النصية بالأرقام أو بـ `null`، مثل `string | null`.

### تجنّب `undefined` {#avoid-undefined}

يجب ألا يحتوي الـ form model على قيم أو خصائص (property) `undefined`. ففي Signal Forms تُشتق بنية النموذج من بنية الـ form model، وتدل `undefined` على _غياب الحقل_، لا على حقل قيمته فارغة. ويعني هذا أنك يجب أن تتجنب أيضًا الحقول الاختيارية (مثل `{property?: string}`)، لأنها تسمح ضمنيًا بـ `undefined`.

لتمثيل خاصية ذات قيمة فارغة في الـ form model، استخدم قيمة يفهم الـ control في واجهة المستخدم أنها تعني «فارغ» (مثل `""` مع `<input type="text">`). وإذا كنت تصمم control مخصصًا لواجهة المستخدم، فغالبًا ما تكون `null` قيمة مناسبة للدلالة على «فارغ».

```ts {prefer, header: 'Appropriate empty values'}
interface UserFormModel {
  name: string; // Bound to <input type="text">
  birthday: Date | null; // Bound to <input type="date">
}

// Initialize our form with empty values.
form(signal({name: '', birthday: null}));
```

### تجنّب الـ form models ذات البنية الديناميكية {#avoid-models-with-dynamic-structure}

يكون للـ form model بنية ديناميكية إذا كان شكله يتغير (أي إذا تغيرت خصائص الكائن) بحسب قيمته. ويحدث ذلك عندما يسمح نوع الـ form model بقيم ذات أشكال مختلفة، مثل اتحاد (union) أنواع كائنات (object) لها خصائص (property) مختلفة، أو اتحاد كائن وقيمة أولية. وتتناول الأقسام التالية بعض الحالات الشائعة التي قد تبدو فيها الـ form models ذات البنية الديناميكية جذابة، لكن يتبيّن في النهاية أنها تسبب مشكلات.

#### القيمة الفارغة لكائن معقد {#empty-value-for-a-complex-object}

كثيرًا ما نستخدم النماذج لنطلب من المستخدمين إدخال بيانات جديدة تمامًا، لا لتعديل بيانات موجودة في النظام. ومن الأمثلة الجيدة على ذلك نموذج إنشاء حساب. وقد ننمذجه باستخدام الـ form model التالي.

```ts
interface CreateAccountFormModel {
  name: {
    first: string;
    last: string;
  };
  username: string;
}
```

عند إنشاء النموذج نواجه معضلة: ما القيمة الأولية التي ينبغي أن تكون في الـ form model؟ قد يكون من المغري إنشاء `form<CreateAccountFormModel | null>()` لأننا لم نحصل بعد على أي مدخلات من المستخدم.

```ts {avoid, header: 'Using null as empty value for complex object'}
createAccountForm = form<CreateAccountFormModel | null>(signal(/* what goes here, null? */));
```

غير أنه من المهم أن تتذكر أن Signal Forms _يقوده الـ form model_. فإذا كان الـ form model `null`، و`null` لا تملك الخاصية `name` أو `username`، فهذا يعني أن النموذج لن يحتوي على هذين الحقلين الفرعيين أيضًا. وما نريده فعلًا هو نسخة من `CreateAccountFormModel` تكون جميع حقولها الطرفية مضبوطة على قيم فارغة.

```ts {prefer, header: 'Same shape value with empty values for properties'}
createAccountForm = form<CreateAccountFormModel>(
  signal({
    name: {
      first: '',
      last: '',
    },
    username: '',
  }),
);
```

باستخدام هذا التمثيل، تصبح جميع الحقول الفرعية التي نحتاجها موجودة، ويمكننا ربطها باستخدام الـ directive `[formField]` في الـ template.

```html
First: <input [formField]="createAccountForm.name.first" /> Last:
<input [formField]="createAccountForm.name.last" /> Username:
<input [formField]="createAccountForm.username" />
```

#### الحقول المخفية أو غير المتاحة بشروط {#fields-that-are-conditionally-hidden-or-unavailable}

لا تكون النماذج خطية دائمًا. فكثيرًا ما تحتاج إلى إنشاء مسارات شرطية بناءً على مدخلات المستخدم السابقة. ومن أمثلة ذلك نموذج نمنح فيه المستخدم خيارات دفع مختلفة. لنبدأ بتخيّل الشكل الذي قد تبدو عليه واجهة المستخدم لمثل هذا النموذج.

```html
Name: <input type="text" />

<section>
  <h2>Payment Info</h2>
  <input type="radio" /> Credit Card @if (/* credit card selected */) {
  <section>
    Card Number
    <input type="text" /> Security Code <input type="text" /> Expiration
    <input type="text" />
  </section>
  }
  <input type="radio" /> Bank Account @if (/* bank account selected */) {
  <section>
    Account Number
    <input type="text" /> Routing Number
    <input type="text" />
  </section>
  }
</section>
```

أفضل طريقة للتعامل مع هذا هي استخدام form model ذي بنية ثابتة (static) يتضمن حقولًا _لجميع_ طرق الدفع المحتملة. ويمكننا في الـ schema إخفاء الحقول غير المتاحة حاليًا أو تعطيلها.

```ts {prefer, header: 'Static structure model'}
interface BillPayFormModel {
  name: string;
  method: {
    type: string;
    card: {
      cardNumber: string;
      securityCode: string;
      expiration: string;
    };
    bank: {
      accountNumber: string;
      routingNumber: string;
    };
  };
}

const billPaySchema = schema<BillPayFormModel>((billPay) => {
  // Hide credit card details when user has selected a method other than credit card.
  hidden(billPay.method.card, {when: ({valueOf}) => valueOf(billPay.method.type) !== 'card'});
  // Hide bank account details when user has selected a method other than bank account.
  hidden(billPay.method.bank, {when: ({valueOf}) => valueOf(billPay.method.type) !== 'bank'});
});
```

باستخدام الـ form model هذا، يكون الكائنان `card` و`bank` موجودين دائمًا في حالة (state) النموذج. وعندما يبدّل المستخدم طريقة الدفع، لا نحدّث سوى الخاصية `type`. أما البيانات التي أدخلها في حقول البطاقة فتبقى مخزنة بأمان في كائن `card`، وجاهزة لعرضها من جديد إذا عاد إليها.

في المقابل، قد يبدو الـ form model ذو البنية الديناميكية مناسبًا لهذه الحالة في البداية. فنحن في النهاية لا نحتاج إلى حقلي رقم الحساب ورقم التوجيه المصرفي إذا اختار المستخدم «بطاقة ائتمان». وقد يغرينا ذلك بنمذجته على هيئة اتحاد مميَّز (discriminated union):

```ts {avoid, header: 'Dynamic structure model'}
interface BillPayFormModel {
  name: string;
  method:
    | {
        type: 'card';
        cardNumber: string;
        securityCode: string;
        expiration: string;
      }
    | {
        type: 'bank';
        accountNumber: string;
        routingNumber: string;
      };
}
```

لكن تأمّل ما يحدث في السيناريو التالي:

1. يملأ المستخدم اسمه ومعلومات بطاقته الائتمانية
2. يوشك على الإرسال، لكنه يلاحظ في اللحظة الأخيرة رسوم الخدمة.
3. فيبدّل إلى خيار الحساب المصرفي، إذ يرى أنه من الأفضل تجنّب الرسوم.
4. وبينما يهمّ بإدخال معلومات الحساب المصرفي، يعيد التفكير، فهو لا يريد أن تنتهي هذه المعلومات في تسريب.
5. فيعود إلى خيار البطاقة الائتمانية، لكنه يلاحظ أن جميع المعلومات التي أدخلها للتو قد اختفت!

يوضح هذا مشكلة أخرى في الـ form models ذات البنية الديناميكية: فقد تتسبب في فقدان البيانات. فنموذج كهذا يفترض أنه بمجرد إخفاء الحقل لن تكون هناك حاجة إلى المعلومات التي فيه مرة أخرى أبدًا. وهو يضع معلومات الحساب المصرفي مكان معلومات البطاقة الائتمانية، ولا سبيل لديه لاستعادة معلومات البطاقة.

#### الاستثناءات {#exceptions}

مع أن البنية الثابتة (static) هي المفضلة عمومًا، فهناك حالات محددة تكون فيها البنية الديناميكية ضرورية ومدعومة.

##### المصفوفات {#arrays}

المصفوفات (array) هي أكثر الاستثناءات شيوعًا. فكثيرًا ما تحتاج النماذج إلى جمع عدد متغير من العناصر، مثل قائمة أرقام هواتف أو حضور أو بنود طلب.

```ts
interface SendEmailFormModel {
  subject: string;
  recipientEmails: string[];
}
```

في هذه الحالة، تكبر المصفوفة `recipientEmails` وتصغر مع تفاعل المستخدم مع النموذج. ومع أن طول المصفوفة ديناميكي، فإن بنية العناصر المنفردة ينبغي أن تكون متسقة (أي أن يكون لكل عنصر الشكل نفسه).

##### الحقول التي يعاملها الـ control في واجهة المستخدم معاملة ذرية {#fields-that-are-treated-atomically-by-the-ui-control}

من الحالات الأخرى التي تكون فيها البنية الديناميكية مقبولة أن يعامل الـ control في واجهة المستخدم كائنًا (object) معقدًا على أنه قيمة واحدة ذرية (atomic). أي إذا كان الـ control لا يحاول الربط بأي من حقوله الفرعية منفردًا أو الوصول إليه. في هذه الحالة، يحدّث الـ control القيمة باستبدال الكائن كله دفعة واحدة، لا بتعديل خصائصه (property) الداخلية. ولأن بنية النموذج لا أهمية لها في هذه الحالة، فمن المقبول أن تكون تلك البنية ديناميكية.

تخيّل مثلًا نموذج ملف شخصي للمستخدم يتضمن حقل `location`. ويُحدَّد الموقع باستخدام أداة معقدة لاختيار الموقع (ربما خريطة أو قائمة منسدلة تبحث أثناء الكتابة) تُرجع كائن إحداثيات. وعندما لا يكون الموقع محددًا بعد، أو يختار المستخدم عدم مشاركة موقعه، تشير الأداة إلى الموقع بالقيمة `null`.

```ts {prefer, header: 'Dynamic structure is ok when field is treated as atomic'}
interface Location {
  lat: number;
  lng: number;
}

interface UserProfileFormModel {
  username: string;
  // This property has dynamic structure,
  // but that's ok because the location picker treats this field as atomic.
  location: Location | null;
}
```

في الـ template، نربط الحقل `location` مباشرة بالـ control المخصص:

```html
Username: <input [formField]="userForm.username" /> Location:
<location-picker [formField]="userForm.location"></location-picker>
```

هنا يستهلك `<location-picker>` كائن `Location` كاملًا (أو `null`) وينتجه، ولا يصل إلى `userForm.location.lat` أو `userForm.location.lng`. ولذلك يمكن أن يكون للحقل `location` شكل ديناميكي بأمان دون مخالفة مبادئ النماذج التي يقودها الـ form model.

## التحويل بين الـ form model ونموذج المجال {#translating-between-form-model-and-domain-model}

بما أن الـ form model ونموذج المجال يمثّلان المفهوم نفسه بطريقتين مختلفتين، نحتاج إلى وسيلة للتحويل بين هذين التمثيلين. فعندما نريد عرض بيانات موجودة في النظام على المستخدم داخل نموذج، علينا تحويلها من تمثيل نموذج المجال إلى تمثيل الـ form model. وبالعكس، عندما نريد حفظ تغييرات المستخدم، علينا تحويل البيانات من تمثيل الـ form model إلى تمثيل نموذج المجال.

لنتخيّل أن لدينا نموذج مجال وform model، وأننا كتبنا بعض الدوال (function) للتحويل بينهما.

```ts
interface MyDomainModel { ... }

interface MyFormModel { ... }

// Instance of `MyFormModel` populated with empty input (e.g. `''` for string inputs, etc.)
const EMPTY_MY_FORM_MODEL: MyFormModel = { ... };

function domainModelToFormModel(domainModel: MyDomainModel): MyFormModel { ... }

function formModelToDomainModel(formModel: MyFormModel): MyDomainModel { ... }
```

### من نموذج المجال إلى الـ form model {#domain-model-to-form-model}

عندما ننشئ نموذجًا لتعديل نموذج مجال موجود في النظام، فإننا نستقبل نموذج المجال هذا عادةً إما بصفته `input()` لـ component النموذج أو من الـ backend (مثلًا عبر resource). وفي كلتا الحالتين، توفّر `linkedSignal` طريقة ممتازة لتطبيق التحويل.

في الحالة التي نستقبل فيها نموذج المجال بصفته `input()`، يمكننا استخدام `linkedSignal` لإنشاء form model قابل للكتابة من الـ input signal.

```ts {prefer, header: 'Use linkedSignal to convert domain model to form model'}
@Component(...)
class MyForm {
  // The domain model to initialize the form with, if not given we start with an empty form.
  readonly domainModel = input<MyDomainModel>();

  private readonly formModel = linkedSignal({
    // Linked signal based on the domain model
    source: this.domainModel,
    // If domain model is defined convert it to a form model, otherwise use an empty form model.
    computation: (domainModel) => domainModel
      ? domainModelToFormModel(domainModel)
      : EMPTY_MY_FORM_MODEL
  });

  protected readonly myForm = form(this.formModel);
}
```

وبالمثل، عندما نستقبل نموذج المجال من الـ backend عبر resource، يمكننا إنشاء `linkedSignal` بناءً على قيمته لإنشاء `formModel`. وفي هذه الحالة، قد يستغرق جلب نموذج المجال بعض الوقت، وينبغي لنا تعطيل النموذج إلى أن تُحمَّل البيانات.

```ts {prefer, header: 'Disable or hide the form when data is unavailable'}
@Component(...)
class MyForm {
  // Fetch the domain model from the backend.
  readonly domainModelResource: ResourceRef<MyDomainModel | undefined> = httpResource(...);

  private readonly formModel = linkedSignal({
    // Linked signal based on the domain model resource
    source: this.domainModelResource.value,
    // Convert the domain model once it loads, use an empty form model while loading.
    computation: (domainModel) => domainModel
      ? domainModelToFormModel(domainModel)
      : EMPTY_MY_FORM_MODEL
  });

  protected readonly myForm = form(this.formModel, (root) => {
    // Disable the entire form when the resource is loading.
    disabled(root, {when: () => this.domainModelResource.isLoading()});
  });
}
```

تعرض الأمثلة أعلاه اشتقاقًا خالصًا للـ form model من نموذج المجال مباشرة. غير أنك قد ترغب في بعض الحالات في إجراء عملية مقارنة (diff) أكثر تقدمًا بين القيمة الجديدة لنموذج المجال والقيم السابقة لنموذج المجال والـ form model. ويمكن تنفيذ ذلك اعتمادًا على [الحالة السابقة](/guide/signals/linked-signal#accounting-for-previous-state) في `linkedSignal`.

### من الـ form model إلى نموذج المجال {#form-model-to-domain-model}

عندما نكون جاهزين لحفظ مدخلات المستخدم في النظام، نحتاج إلى تحويلها إلى تمثيل نموذج المجال. ويحدث ذلك عادةً عندما يرسل المستخدم النموذج، أو باستمرار أثناء تعديل المستخدم في النماذج ذات الحفظ التلقائي.

للحفظ عند الإرسال، يمكننا معالجة التحويل في الدالة `submit`.

```ts {prefer, header: 'Convert form model to domain model on submit'}
@Component(...)
class MyForm {
  private readonly myDataService = inject(MyDataService);

  protected readonly myForm = form<MyFormModel>(...);

  handleSubmit() {
    submit(this.myForm, async () => {
      await this.myDataService.update(formModelToDomainModel(this.myForm().value()));
    });
  };
}
```

وبدلًا من ذلك، يمكنك أيضًا إرسال الـ form model مباشرة إلى الخادم (server) وإجراء التحويل من
الـ form model إلى نموذج المجال على الخادم.

أما للحفظ المستمر، فحدّث نموذج المجال داخل `effect`.

```ts {prefer, header: 'Convert form model to domain model in an effect for auto-saving'}
@Component(...)
class MyForm {
  readonly domainModel = model.required<MyDomainModel>()

  protected readonly myForm = form(...);

  constructor() {
    effect(() => {
      // When the form model changes to a valid value, update the domain model.
      if (this.myForm().valid()) {
        this.domainModel.set(formModelToDomainModel(this.myForm().value()));
      }
    });
  };
}
```

تعرض الأمثلة أعلاه تحويلًا خالصًا من الـ form model إلى نموذج المجال. غير أنه من المقبول تمامًا مراعاة حالة (state) النموذج الكاملة إضافةً إلى قيمة الـ form model وحدها. فعلى سبيل المثال، قد نرغب، لتقليل حجم البيانات المرسلة، في إرسال تحديثات جزئية فقط إلى الخادم بناءً على ما غيّره المستخدم. وفي هذه الحالة يمكن تصميم دالة (function) التحويل لتأخذ حالة النموذج كاملة وتُرجع نموذج مجال جزئيًا (sparse) بناءً على قيم النموذج ومدى تعديلها (dirtiness).

```ts
type Sparse<T> = T extends object ? {
    [P in keyof T]?: Sparse<T[P]>;
} : T;

function formStateToPartialDomainModel(
  formState: FieldState<MyFormModel>
): Sparse<MyDomainModel> { ... }
```
