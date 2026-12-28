<docs-decorative-header title="المكوّنات" imgSrc="adev/src/assets/images/components.svg"> <!-- markdownlint-disable-line -->
اللبنة الأساسية لإنشاء التطبيقات في Angular.
</docs-decorative-header>

المكوّنات (components) هي اللبنات الرئيسية لتطبيقات Angular. يمثل كل مكوّن جزءًا من صفحة ويب أكبر. ويساعد تنظيم التطبيق في مكوّنات على إضفاء بنية على مشروعك، إذ يفصل الشيفرة بوضوح إلى أجزاء محددة تسهل صيانتها وتنميتها مع مرور الوقت.

## تعريف مكوّن {#defining-a-component}

لكل مكوّن بضعة أجزاء رئيسية:

1. [مزخرِف](https://www.typescriptlang.org/docs/handbook/decorators.html) (decorator) `@Component` يحتوي على بعض الإعدادات التي يستخدمها Angular.
2. قالب (template) HTML يتحكم فيما يُعرض في DOM.
3. [محدِّد CSS](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors) (selector) يحدد كيفية استخدام المكوّن في HTML.
4. صنف TypeScript يتضمن السلوكيات، مثل معالجة مُدخلات المستخدم أو إرسال الطلبات إلى خادم.

إليك مثالًا مبسطًا لمكوّن `UserProfile`.

```angular-ts {header: "user-profile.ts"}
@Component({
  selector: 'user-profile',
  template: `
    <h1>User profile</h1>
    <p>This is the user profile page</p>
  `,
})
export class UserProfile {
  /* Your component code goes here */
}
```

يقبل المزخرِف `@Component` أيضًا، بشكل اختياري، الخاصية `styles` لأي CSS تريد تطبيقه على قالبك:

```angular-ts {header: "user-profile.ts"}
@Component({
  selector: 'user-profile',
  template: `
    <h1>User profile</h1>
    <p>This is the user profile page</p>
  `,
  styles: `
    h1 {
      font-size: 3em;
    }
  `,
})
export class UserProfile {
  /* Your component code goes here */
}
```

### فصل HTML و CSS في ملفات منفصلة {#separating-html-and-css-into-separate-files}

يمكنك تعريف HTML و CSS الخاصين بالمكوّن في ملفات منفصلة باستخدام `templateUrl` و `styleUrl`:

```angular-ts {header: "user-profile.ts"}
@Component({
  selector: 'user-profile',
  templateUrl: 'user-profile.html',
  styleUrl: 'user-profile.css',
})
export class UserProfile {
  // Component behavior is defined in here
}
```

```angular-html {header: "user-profile.html"}
<h1>User profile</h1>
<p>This is the user profile page</p>
```

```css {header: "user-profile.css"}
h1 {
  font-size: 3em;
}
```

## استخدام المكوّنات {#using-components}

تبني التطبيق بتركيب عدة مكوّنات معًا. على سبيل المثال، إذا كنت تبني صفحة ملف شخصي للمستخدم، فقد تقسم الصفحة إلى عدة مكوّنات على هذا النحو:

```mermaid
flowchart TD
    A[UserProfile]-->B
    A-->C
    B[UserBiography]-->D
    C[ProfilePhoto]
    D[UserAddress]
```

هنا يستخدم المكوّن `UserProfile` عدة مكوّنات أخرى لإنتاج الصفحة النهائية.

لاستيراد مكوّن واستخدامه، عليك أن:

1. تضيف عبارة `import` للمكوّن الذي تريد استخدامه في ملف TypeScript الخاص بمكوّنك.
2. تضيف في المزخرِف `@Component` عنصرًا إلى المصفوفة `imports` للمكوّن الذي تريد استخدامه.
3. تضيف في قالب مكوّنك عنصرًا يطابق محدِّد المكوّن الذي تريد استخدامه.

إليك مثالًا لمكوّن `UserProfile` يستورد المكوّن `ProfilePhoto`:

```angular-ts {header: "user-profile.ts"}
import {Component} from '@angular/core';
import {ProfilePhoto} from './profile-photo';

@Component({
  selector: 'user-profile',
  imports: [ProfilePhoto],
  template: `
    <h1>User profile</h1>
    <profile-photo />
    <p>This is the user profile page</p>
  `,
})
export class UserProfile {
  // Component behavior is defined in here
}
```

TIP: هل تريد معرفة المزيد عن مكوّنات Angular؟ راجع [الدليل المتعمق للمكوّنات](guide/components) للاطلاع على التفاصيل الكاملة.

## الخطوة التالية {#next-step}

الآن وقد عرفت كيف تعمل المكوّنات في Angular، حان وقت تعلّم كيفية إضافة البيانات الديناميكية وإدارتها في تطبيقنا.

<docs-pill-row>
  <docs-pill title="التفاعلية باستخدام الإشارات" href="essentials/signals" />
  <docs-pill title="الدليل المتعمق للمكوّنات" href="guide/components" />
</docs-pill-row>
