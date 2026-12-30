# الـ property binding في Angular

يتيح لك الـ property binding في Angular ضبط قيم خصائص (property) عناصر (element) HTML والـ Angular components وغيرها.

استخدم الـ property binding لضبط قيم الخصائص والسمات (attribute) ديناميكيًا. يمكنك فعل أشياء مثل تفعيل ميزات الأزرار وتعطيلها، وضبط مسارات الصور برمجيًا، ومشاركة القيم بين الـ components.

NOTE: تعرّف على المزيد حول [ضبط الخصائص والسمات الديناميكية في دليل الأساسيات](/essentials/templates#setting-dynamic-properties-and-attributes).

في هذا النشاط، ستتعلم كيفية استخدام الـ property binding في الـ templates.

<hr />

للربط بسمة أحد العناصر، ضع اسم السمة بين قوسين مربعين. إليك مثالًا:

```angular-html
<img alt="photo" [src]="imageURL" />
```

في هذا المثال، ستُربط قيمة السمة `src` بخاصية الصنف `imageURL`. وأي قيمة تحملها `imageURL` ستُسند إلى السمة `src` في الوسم `img`.

<docs-workflow>

<docs-step title="أضف خاصية باسم `isEditable` {#add-a-property-called-iseditable}" header="app.ts" language="ts">
حدّث الشيفرة في `app.ts` بإضافة خاصية إلى الصنف `App` باسم `isEditable` قيمتها الأولية `true`.

```ts {highlight:[2]}
export class App {
  isEditable = true;
}
```

</docs-step>

<docs-step title="اربط `contentEditable` {#bind-to-contenteditable}" header="app.ts" language="ts">
بعد ذلك، اربط السمة `contentEditable` للعنصر `div` بالخاصية `isEditable` باستخدام الصياغة (syntax) <code aria-label="الأقواس المربعة">[]</code>.

```angular-ts {highlight:[3]}
@Component({
  ...
  template: `<div [contentEditable]="isEditable"></div>`,
})
```

</docs-step>

</docs-workflow>

أصبح العنصر div الآن قابلًا للتحرير. عمل رائع 👍

الـ property binding إحدى ميزات Angular القوية العديدة. إذا أردت معرفة المزيد، فاطّلع على [توثيق Angular](guide/templates/binding#css-class-and-style-property-bindings).
