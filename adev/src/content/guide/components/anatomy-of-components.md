<docs-decorative-header title="بنية المكوّن" imgSrc="adev/src/assets/images/components.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يجب أن يحتوي كل مكوّن (component) على:

- صنف TypeScript يتضمن _السلوكيات_ مثل معالجة مُدخلات المستخدم وجلب البيانات من الخادم
- قالب (template) HTML يتحكم فيما يُعرض داخل DOM
- [محدِّد CSS](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors) (selector) يحدد كيفية استخدام المكوّن في HTML

تقدّم المعلومات الخاصة بـ Angular لمكوّن ما بإضافة [المزخرِف](https://www.typescriptlang.org/docs/handbook/decorators.html) (decorator) `@Component` فوق صنف TypeScript:

```angular-ts {highlight: [1, 2, 3, 4]}
@Component({
  selector: 'profile-photo',
  template: `<img src="profile-photo.jpg" alt="Your profile photo" />`,
})
export class ProfilePhoto {}
```

للاطلاع على التفاصيل الكاملة حول كتابة قوالب Angular، بما فيها ربط البيانات ومعالجة الأحداث والتحكم في التدفق، راجع [دليل القوالب](guide/templates).

يُسمى الكائن المُمرَّر إلى المزخرِف `@Component` **البيانات الوصفية** (metadata) للمكوّن. وتشمل `selector` و`template` وخصائص أخرى موصوفة في هذا الدليل.

يمكن للمكوّن أن يتضمن اختياريًا قائمة بأنماط CSS تنطبق على DOM الخاص به:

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

افتراضيًا، لا تؤثر أنماط المكوّن إلا في العناصر المعرَّفة في قالب ذلك المكوّن. راجع [تنسيق المكوّنات](guide/components/styling) للتفاصيل حول أسلوب Angular في التنسيق.

يمكنك بدلًا من ذلك كتابة القالب والأنماط في ملفات منفصلة:

```ts {highlight: [3,4]}
@Component({
  selector: 'profile-photo',
  templateUrl: 'profile-photo.html',
  styleUrl: 'profile-photo.css',
})
export class ProfilePhoto {}
```

يساعد ذلك على فصل اهتمامات _المظهر_ عن _السلوك_ في مشروعك. يمكنك اختيار أسلوب واحد لمشروعك كله، أو تحديد ما تستخدمه لكل مكوّن على حدة.

كلٌّ من `templateUrl` و`styleUrl` مسار نسبي إلى المجلد الذي يوجد فيه المكوّن.

## استخدام المكوّنات {#using-components}

### الاستيرادات في المزخرِف `@Component` {#imports-in-the-component-decorator}

لاستخدام مكوّن أو [موجّه](guide/directives) (directive) أو [أنبوب](guide/templates/pipes) (pipe)، يجب
أن تضيفه إلى مصفوفة `imports` في المزخرِف `@Component`:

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

افتراضيًا، مكوّنات Angular _مستقلة_ (standalone)، أي يمكنك إضافتها مباشرةً إلى مصفوفة `imports` في مكوّنات أخرى. أما المكوّنات المنشأة بإصدار أقدم من Angular فقد تحدد `standalone: false` في المزخرِف `@Component` الخاص بها. في هذه الحالة، تستورد بدلًا منها الـ `NgModule` الذي عُرِّف فيه المكوّن. راجع [دليل `NgModule`](guide/ngmodules/overview) الكامل للتفاصيل.

IMPORTANT: في إصدارات Angular السابقة للإصدار 19.0.0، تكون القيمة الافتراضية للخيار `standalone` هي `false`.

### إظهار المكوّنات في القالب {#showing-components-in-a-template}

يعرّف كل مكوّن [محدِّد CSS](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors):

```angular-ts {highlight: [2]}
@Component({
  selector: 'profile-photo',
  ...
})
export class ProfilePhoto { }
```

راجع [محدِّدات المكوّنات](guide/components/selectors) للتفاصيل حول أنواع المحدِّدات التي يدعمها Angular وإرشادات اختيار المحدِّد.

تُظهر مكوّنًا بإنشاء عنصر HTML مطابق له في قالب مكوّنات _أخرى_:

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

ينشئ Angular نسخة (instance) من المكوّن لكل عنصر HTML مطابق يصادفه. ويُسمى عنصر DOM الذي يطابق محدِّد المكوّن **العنصر المضيف** (host element) لذلك المكوّن. تُعرض محتويات قالب المكوّن داخل عنصره المضيف.

ويُسمى DOM الذي يعرضه المكوّن، والمقابل لقالب ذلك المكوّن،
**عرض** (view) ذلك المكوّن.

بتركيب المكوّنات بهذه الطريقة، **يمكنك النظر إلى تطبيق Angular الخاص بك على أنه شجرة من المكوّنات**.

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

بنية الشجرة هذه مهمة لفهم عدة مفاهيم أخرى في Angular، منها [حقن التبعيات](guide/di) (dependency injection) و[استعلامات العناصر الأبناء](guide/components/queries).
