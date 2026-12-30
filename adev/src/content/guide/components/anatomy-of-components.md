<docs-decorative-header title="بنية الـ component" imgSrc="adev/src/assets/images/components.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يجب أن يحتوي كل component على:

- صنف (class) TypeScript يتضمن _السلوكيات_ مثل معالجة مُدخلات المستخدم وجلب البيانات من الخادم (server)
- template بصيغة HTML يتحكم فيما يُعرض داخل الـ DOM
- [CSS selector](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors) يحدد كيفية استخدام الـ component في HTML

تقدّم المعلومات الخاصة بـ Angular لـ component ما بإضافة الـ [decorator](https://www.typescriptlang.org/docs/handbook/decorators.html) `@Component` فوق صنف TypeScript:

```angular-ts {highlight: [1, 2, 3, 4]}
@Component({
  selector: 'profile-photo',
  template: `<img src="profile-photo.jpg" alt="Your profile photo" />`,
})
export class ProfilePhoto {}
```

للاطلاع على التفاصيل الكاملة حول كتابة الـ templates في Angular، بما فيها الـ data binding ومعالجة الأحداث (event) والـ control flow، راجع [دليل الـ templates](guide/templates).

يُسمى الكائن (object) المُمرَّر إلى الـ decorator `@Component` **الـ metadata** الخاص بالـ component. ويشمل `selector` و`template` وخصائص (property) أخرى موصوفة في هذا الدليل.

يمكن للـ component أن يتضمن اختياريًا قائمة بأنماط CSS تنطبق على الـ DOM الخاص به:

```angular-ts {highlight: [4]}
@Component({
  selector: 'profile-photo',
  template: `<img src="profile-photo.jpg" alt="Your profile photo" />`,
  styles: `
    img {
      border-radius: 50%;
    }
  `,
})
export class ProfilePhoto {}
```

افتراضيًا، لا تؤثر أنماط الـ component إلا في العناصر (element) المعرَّفة في الـ template الخاص بذلك الـ component. راجع [تنسيق الـ components](guide/components/styling) للتفاصيل حول أسلوب Angular في التنسيق.

يمكنك بدلًا من ذلك كتابة الـ template والأنماط في ملفات منفصلة:

```ts {highlight: [3,4]}
@Component({
  selector: 'profile-photo',
  templateUrl: 'profile-photo.html',
  styleUrl: 'profile-photo.css',
})
export class ProfilePhoto {}
```

يساعد ذلك على فصل اهتمامات _المظهر_ عن _السلوك_ في مشروعك. يمكنك اختيار أسلوب واحد لمشروعك كله، أو تحديد ما تستخدمه لكل component على حدة.

كلٌّ من `templateUrl` و`styleUrl` مسار نسبي إلى المجلد الذي يوجد فيه الـ component.

## استخدام الـ components {#using-components}

### الاستيرادات في الـ decorator `@Component` {#imports-in-the-component-decorator}

لاستخدام component أو [directive](guide/directives) أو [pipe](guide/templates/pipes)، يجب
أن تضيفه إلى مصفوفة (array) `imports` في الـ decorator `@Component`:

```ts
import {Component} from '@angular/core';
import {ProfilePhoto} from './profile-photo';

@Component({
  // Import the `ProfilePhoto` component in
  // order to use it in this component's template.
  imports: [ProfilePhoto],
  /* ... */
})
export class UserProfile {}
```

افتراضيًا، الـ components في Angular من نوع _standalone_، أي يمكنك إضافتها مباشرةً إلى مصفوفة `imports` في components أخرى. أما الـ components المنشأة بإصدار أقدم من Angular فقد تحدد `standalone: false` في الـ decorator `@Component` الخاص بها. في هذه الحالة، تستورد بدلًا منها الـ `NgModule` الذي عُرِّف فيه الـ component. راجع [دليل `NgModule`](guide/ngmodules/overview) الكامل للتفاصيل.

IMPORTANT: في إصدارات Angular السابقة للإصدار 19.0.0، تكون القيمة الافتراضية للخيار `standalone` هي `false`.

### إظهار الـ components في الـ template {#showing-components-in-a-template}

يعرّف كل component [CSS selector](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors):

```angular-ts {highlight: [2]}
@Component({
  selector: 'profile-photo',
  ...
})
export class ProfilePhoto { }
```

راجع [الـ selectors في الـ components](guide/components/selectors) للتفاصيل حول أنواع الـ selectors التي يدعمها Angular وإرشادات اختيار الـ selector.

تُظهر component بإنشاء عنصر (element) HTML مطابق له في الـ template الخاص بـ components _أخرى_:

```angular-ts {highlight: [8]}
@Component({
  selector: 'profile-photo',
})
export class ProfilePhoto {}

@Component({
  imports: [ProfilePhoto],
  template: `<profile-photo />`,
})
export class UserProfile {}
```

ينشئ Angular نسخة من الـ component لكل عنصر HTML مطابق يصادفه. ويُسمى عنصر DOM الذي يطابق الـ selector الخاص بالـ component **الـ host element** لذلك الـ component. تُعرض محتويات الـ template الخاص بالـ component داخل الـ host element الخاص به.

ويُسمى الـ DOM الذي يعرضه الـ component، والمقابل للـ template الخاص بذلك الـ component،
**الـ view** الخاص بذلك الـ component.

بتركيب الـ components بهذه الطريقة، **يمكنك النظر إلى تطبيق Angular على أنه شجرة (tree) من الـ components**.

```mermaid
flowchart TD
    A[AccountSettings]-->B
    A-->C
    B[UserProfile]-->D
    B-->E
    C[PaymentInfo]
    D[ProfilePic]
    E[UserBio]
```

بنية الشجرة هذه مهمة لفهم عدة مفاهيم أخرى في Angular، منها [الـ dependency injection](guide/di) و[الـ queries الأبناء (child)](guide/components/queries).
