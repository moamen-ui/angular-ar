# تحسين حجم تطبيق العميل باستخدام الـ lightweight injection tokens

تقدّم هذه الصفحة نظرة مفاهيمية عامة على أسلوب في الـ dependency injection يُنصح به لمطوّري المكتبات.
يساعد تصميم مكتبتك باستخدام الـ _lightweight injection tokens_ على تحسين حجم الـ bundle لتطبيقات العملاء (client) التي تستخدم مكتبتك.

يمكنك إدارة بنية الـ dependencies بين الـ components والـ injectable services لتحسين حجم الـ bundle باستخدام الـ providers القابلة لعملية tree shaking.
ويضمن ذلك عادةً أنه إذا لم يستخدم التطبيق فعليًا component أو service موفَّرًا، فيمكن للمصرّف (compiler) إزالة شيفرته من الـ bundle.

بسبب الطريقة التي يخزّن بها Angular الـ injection tokens، من الممكن أن ينتهي المطاف بمثل هذا الـ component أو الـ service غير المستخدم في الـ bundle على أي حال.
تصف هذه الصفحة نمطًا تصميميًا في الـ dependency injection يدعم عملية tree shaking على نحو سليم باستخدام الـ lightweight injection tokens.

يكتسب نمط الـ lightweight injection token أهمية خاصة لمطوّري المكتبات.
فهو يضمن أنه عندما يستخدم تطبيق بعض إمكانيات مكتبتك فقط، يمكن حذف الشيفرة غير المستخدمة من الـ bundle الخاص بتطبيق العميل.

عندما يستخدم تطبيق مكتبتك، قد تكون هناك services توفّرها مكتبتك ولا يستخدمها تطبيق العميل.
في هذه الحالة، ينبغي أن يتوقع مطوّر التطبيق أن يخضع ذلك الـ service لعملية tree shaking، وألا يسهم في حجم التطبيق المصرَّف.
ولأن مطوّر التطبيق لا يستطيع معرفة مشكلة في عملية tree shaking داخل المكتبة ولا معالجتها، فإن ذلك من مسؤولية مطوّر المكتبة.
ولمنع الاحتفاظ بالـ components غير المستخدمة، ينبغي لمكتبتك استخدام نمط الـ lightweight injection token.

## متى يُحتفظ بالـ tokens {#when-tokens-are-retained}

لتوضيح أفضل للحالة التي يُحتفظ فيها بالـ tokens، فكّر في مكتبة توفّر الـ component library-card.
يحتوي هذا الـ component على متن ويمكن أن يحتوي على ترويسة اختيارية:

```html
<lib-card>
  <lib-header>…</lib-header>
</lib-card>
```

في تنفيذ محتمل، يستخدم الـ component `<lib-card>` الدالة `contentChild` أو `contentChildren` للحصول على `<lib-header>` و`<lib-body>`، كما في المثال التالي:

```ts {highlight: [14]}
import {Component, contentChild} from '@angular/core';

@Component({
  selector: 'lib-header',
  …,
})
class LibHeader {}

@Component({
  selector: 'lib-card',
  …,
})
class LibCard {
  readonly header = contentChild(LibHeader);
}
```

بما أن `<lib-header>` اختياري، يمكن أن يظهر العنصر (element) في الـ template بأبسط صورة له، `<lib-card />`.
في هذه الحالة لا يُستخدم `<lib-header>`، وقد تتوقع أن يخضع لعملية tree shaking، لكن هذا لا يحدث.
ويرجع ذلك إلى أن `LibCard` يحتوي فعليًا على مرجعين إلى `LibHeader`:

```ts
readonly header = contentChild(LibHeader);
```

- يقع أحد هذين المرجعين في _موضع النوع_ (type position) -- أي إنه يحدد `LibHeader` بوصفه نوعًا: `readonly header: Signal<LibHeader|undefined>`.
- ويقع المرجع الآخر في _موضع القيمة_ -- أي إن `LibHeader` هو القيمة الممررة إلى الدالة `contentChild`: `contentChild(LibHeader)`.

يتعامل المصرّف (compiler) مع مراجع الـ tokens في هذين الموضعين بطريقة مختلفة:

- يمحو المصرّف مراجع _موضع النوع_ بعد التحويل من TypeScript، ولذلك لا تؤثر في عملية tree shaking.
- يجب على المصرّف الإبقاء على مراجع _موضع القيمة_ في وقت التشغيل (runtime)، وهو ما **يمنع** الـ component من الخضوع لعملية tree shaking.

في المثال، يحتفظ المصرّف بالـ token `LibHeader` الموجود في موضع القيمة.
وهذا يمنع الـ component المشار إليه من الخضوع لعملية tree shaking، حتى لو لم يستخدم التطبيق `<lib-header>` فعليًا في أي مكان.
إذا كان مجموع شيفرة `LibHeader` والـ template الخاص به وأنماطه كبيرًا جدًا، فقد يؤدي تضمينه دون داعٍ إلى زيادة كبيرة في حجم تطبيق العميل (client).

## متى تستخدم نمط الـ lightweight injection token {#when-to-use-the-lightweight-injection-token-pattern}

تنشأ مشكلة tree shaking عندما يُستخدم component بوصفه injection token.
وهناك حالتان يمكن أن يحدث فيهما ذلك:

- يُستخدم الـ token في موضع القيمة في [content query](guide/components/queries#content-queries).
- يُستخدم الـ token مع الدالة `inject`.

في المثال التالي، يتسبب كلا الاستخدامين للـ token `CustomOther` في الاحتفاظ بـ `CustomOther`، مما يمنع خضوعه لعملية tree shaking عندما لا يُستخدم:

```ts {highlight: [[2],[4]]}
class App {
  private readonly other = inject(CustomOther, {optional: true});

  readonly header = contentChild(CustomOther);
}
```

مع أن الـ tokens المستخدمة لتحديد الأنواع (type) فقط تُزال عند التحويل إلى JavaScript، فإن كل الـ tokens المستخدمة في الـ dependency injection مطلوبة في وقت التشغيل (runtime).
عند استخدام `inject(CustomOther)`، يُمرَّر `CustomOther` وسيطًا (argument) بصفته قيمة.
وبذلك يصبح الـ token في موضع القيمة، مما يجعل أداة tree shaking تُبقي على المرجع.

HELPFUL: ينبغي للمكتبات استخدام [الـ providers القابلة لعملية tree shaking](guide/di/defining-dependency-providers) لجميع الـ services، مع توفير الـ dependencies على مستوى الـ root لا في الـ components أو الـ modules.

## استخدام الـ lightweight injection tokens {#using-lightweight-injection-tokens}

يقوم نمط الـ lightweight injection token على استخدام صنف (class) مجرد صغير بوصفه injection token، وتوفير التنفيذ الفعلي في مرحلة لاحقة.
يُحتفظ بالصنف المجرد ولا يخضع لعملية tree shaking، لكنه صغير ولا يؤثر تأثيرًا ملموسًا في حجم التطبيق.

يوضح المثال التالي كيف يعمل ذلك مع `LibHeader`:

```ts {highlight: [[1],[5], [15]]}
abstract class LibHeaderToken {}

@Component({
  selector: 'lib-header',
  providers: [{provide: LibHeaderToken, useExisting: LibHeader}],
  …,
})
class LibHeader extends LibHeaderToken {}

@Component({
  selector: 'lib-card',
  …,
})
class LibCard {
  readonly header = contentChild(LibHeaderToken);
}
```

في هذا المثال، لم يعد تنفيذ `LibCard` يشير إلى `LibHeader` لا في موضع النوع ولا في موضع القيمة.
وهذا يتيح حدوث عملية tree shaking كاملة لـ `LibHeader`.
يُحتفظ بـ `LibHeaderToken`، لكنه مجرد تصريح صنف دون أي تنفيذ فعلي.
وهو صغير ولا يؤثر تأثيرًا ملموسًا في حجم التطبيق عند الاحتفاظ به بعد الترجمة البرمجية.

بدلًا من ذلك، ينفّذ `LibHeader` نفسه الصنف المجرد `LibHeaderToken`.
ويمكنك استخدام ذلك الـ token بأمان بوصفه الـ provider في تعريف الـ component، مما يسمح لـ Angular بحقن النوع الفعلي على نحو صحيح.

خلاصة القول أن نمط الـ lightweight injection token يتألف مما يلي:

1. الـ lightweight injection token الذي يُمثَّل بصنف مجرد.
2. تعريف component ينفّذ الصنف المجرد.
3. حقن النمط خفيف الوزن باستخدام `contentChild` أو `contentChildren`.
4. الـ provider في تنفيذ الـ lightweight injection token الذي يربط الـ lightweight injection token بالتنفيذ.

### استخدم الـ lightweight injection token لتعريف الـ API {#use-the-lightweight-injection-token-for-api-definition}

قد يحتاج الـ component الذي يحقن lightweight injection token إلى استدعاء دالة في الصنف (class) المحقون.
أصبح الـ token الآن صنفًا مجردًا. وبما أن الـ injectable component ينفّذ ذلك الصنف، فعليك أيضًا التصريح بدالة مجردة في صنف الـ lightweight injection token المجرد.
أما تنفيذ الدالة، بكل ما يحمله من شيفرة إضافية، فيبقى في الـ injectable component الذي يمكن أن يخضع لعملية tree shaking.
ويتيح ذلك للأب (parent) التواصل مع الابن (child)، إن وُجد، بطريقة آمنة الأنواع (type-safe).

على سبيل المثال، يستعلم `LibCard` الآن عن `LibHeaderToken` بدلًا من `LibHeader`.
ويوضح المثال التالي كيف يتيح النمط لـ `LibCard` التواصل مع `LibHeader` دون أن يشير إلى `LibHeader` فعليًا:

```ts {highlight: [[2],[7],[11],[19]]}
abstract class LibHeaderToken {
  abstract doSomething(): void;
}

@Component({
  selector: 'lib-header',
  providers: [{provide: LibHeaderToken, useExisting: LibHeader}],
})
class LibHeader extends LibHeaderToken {
  doSomething(): void {
    // Concrete implementation of `doSomething`
  }
}

@Component({
  selector: 'lib-card',
})
class LibCard implements AfterContentInit {
  readonly header = contentChild(LibHeaderToken);

  ngAfterContentInit(): void {
    if (this.header() !== undefined) {
      this.header()!.doSomething();
    }
  }
}
```

في هذا المثال، يستعلم الأب عن الـ token للحصول على الـ component الابن، ويخزّن مرجع الـ component الناتج إن وُجد.
وقبل استدعاء دالة في الابن، يتحقق الـ component الأب من وجود الـ component الابن.
وإذا كان الـ component الابن قد خضع لعملية tree shaking، فلا يوجد مرجع إليه في وقت التشغيل (runtime)، ولا استدعاء لدالته.

### تسمية الـ lightweight injection token {#naming-your-lightweight-injection-token}

لا تفيد الـ lightweight injection tokens إلا مع الـ components.
يقترح [دليل أسلوب Angular](style-guide) أن تسمّي الـ components دون اللاحقة `Component`.
ويتبع المثال `LibHeader` هذا الاصطلاح.

ينبغي أن تحافظ على العلاقة بين الـ component والـ token الخاص به مع التمييز بينهما في الوقت نفسه.
الأسلوب الموصى به هو استخدام الاسم الأساسي للـ component مع اللاحقة `Token` لتسمية الـ lightweight injection tokens: `LibHeaderToken`.
