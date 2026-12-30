<docs-decorative-header title="الـ components" imgSrc="adev/src/assets/images/components.svg"> <!-- markdownlint-disable-line -->
اللبنة الأساسية لإنشاء التطبيقات في Angular.
</docs-decorative-header>

الـ components هي اللبنات الرئيسية لتطبيقات Angular. يمثل كل component جزءًا من صفحة ويب أكبر. ويساعد تنظيم التطبيق في components على إضفاء بنية على مشروعك، إذ يفصل الشيفرة بوضوح إلى أجزاء محددة تسهل صيانتها وتنميتها مع مرور الوقت.

## تعريف component {#defining-a-component}

لكل component بضعة أجزاء رئيسية:

1. الـ [decorator](https://www.typescriptlang.org/docs/handbook/decorators.html) `@Component` يحتوي على بعض الإعدادات التي يستخدمها Angular.
2. الـ template بصيغة HTML يتحكم فيما يُعرض في الـ DOM.
3. الـ [CSS selector](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors) يحدد كيفية استخدام الـ component في HTML.
4. صنف (class) TypeScript يتضمن السلوكيات، مثل معالجة مُدخلات المستخدم أو إرسال الطلبات (request) إلى خادم (server).

إليك مثالًا مبسطًا لـ component `UserProfile`.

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

يقبل الـ decorator `@Component` أيضًا، بشكل اختياري، الخاصية `styles` لأي CSS تريد تطبيقه على الـ template:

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

يمكنك تعريف HTML و CSS الخاصين بالـ component في ملفات منفصلة باستخدام `templateUrl` و `styleUrl`:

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

## استخدام الـ components {#using-components}

تبني التطبيق بتركيب عدة components معًا. على سبيل المثال، إذا كنت تبني صفحة ملف شخصي للمستخدم، فقد تقسم الصفحة إلى عدة components على هذا النحو:

```mermaid
flowchart TD
    A[UserProfile]-->B
    A-->C
    B[UserBiography]-->D
    C[ProfilePhoto]
    D[UserAddress]
```

هنا يستخدم الـ component `UserProfile` عدة components أخرى لإنتاج الصفحة النهائية.

لاستيراد component واستخدامه، عليك أن:

1. تضيف عبارة `import` للـ component الذي تريد استخدامه في ملف TypeScript الخاص بالـ component.
2. تضيف في الـ decorator `@Component` عنصرًا إلى المصفوفة `imports` للـ component الذي تريد استخدامه.
3. تضيف في الـ template الخاص بالـ component عنصرًا (element) يطابق الـ selector الخاص بالـ component الذي تريد استخدامه.

إليك مثالًا لـ component `UserProfile` يستورد الـ component `ProfilePhoto`:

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

TIP: هل تريد معرفة المزيد عن الـ components في Angular؟ راجع [الدليل المتعمق للـ components](guide/components) للاطلاع على التفاصيل الكاملة.

## الخطوة التالية {#next-step}

الآن وقد عرفت كيف تعمل الـ components في Angular، حان وقت تعلّم كيفية إضافة البيانات الديناميكية وإدارتها في تطبيقنا.

<docs-pill-row>
  <docs-pill title="التفاعلية (reactivity) باستخدام الـ signals" href="essentials/signals" />
  <docs-pill title="الدليل المتعمق للـ components" href="guide/components" />
</docs-pill-row>
