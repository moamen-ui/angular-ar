# التحكم في التدفق في المكوّنات - `@for`

كثيرًا ما تحتاج عند بناء تطبيقات الويب إلى تكرار جزء من الشيفرة عددًا محددًا من المرات. فمثلًا، إذا كانت لديك مصفوفة من الأسماء، فقد ترغب في عرض كل اسم في وسم `<p>`.

NOTE: تعرّف على المزيد حول [التحكم في التدفق في دليل الأساسيات](/essentials/templates#control-flow-with-if-and-for).

في هذا النشاط، ستتعلم كيفية استخدام `@for` لتكرار العناصر في القالب (template).

<hr/>

الصياغة التي تتيح تكرار العناصر في القالب هي `@for`.

إليك مثالًا على كيفية استخدام صياغة `@for` في مكوّن (component):

```angular-ts
@Component({
  ...
  template: `
    @for (os of operatingSystems; track os.id) {
      {{ os.name }}
    }
  `,
})
export class App {
  operatingSystems = [{id: 'win', name: 'Windows'}, {id: 'osx', name: 'macOS'}, {id: 'linux', name: 'Linux'}];
}
```

هناك أمران يجب الانتباه إليهما:

- توجد البادئة `@` قبل `for` لأنها صياغة خاصة تسمى [صياغة قوالب Angular](guide/templates)
- بالنسبة إلى التطبيقات التي ما زالت تستخدم `*ngFor`، يُرجى الرجوع إلى [توثيق Angular الخاص بـ NgFor](guide/directives/structural-directives)

<docs-workflow>

<docs-step title="أضف الخاصية `users` {#add-the-users-property}">
في الصنف `App`، أضف خاصية باسم `users` تحتوي على المستخدمين وأسمائهم.

```ts
[
  {id: 0, name: 'Sarah'},
  {id: 1, name: 'Amy'},
  {id: 2, name: 'Rachel'},
  {id: 3, name: 'Jessica'},
  {id: 4, name: 'Poornima'},
];
```

</docs-step>

<docs-step title="حدّث القالب {#update-the-template}">
حدّث القالب ليعرض اسم كل مستخدم في عنصر `p` باستخدام صياغة القوالب `@for`.

```angular-html
@for (user of users; track user.id) {
  <p>{{ user.name }}</p>
}
```

NOTE: استخدام `track` إلزامي، ويمكنك استخدام `id` أو أي معرّف فريد آخر.

</docs-step>

</docs-workflow>

يسمى هذا النوع من الوظائف التحكم في التدفق. ستتعلم تاليًا تخصيص المكوّنات والتواصل معها، وبالمناسبة، أنت تبلي بلاءً حسنًا حتى الآن.
