# خصائص مُخرجات المكوّن

قد يتطلب العمل مع المكوّنات (components) إخطار مكوّنات أخرى بأن شيئًا ما قد حدث. ربما نُقر زر، أو أُضيف عنصر إلى قائمة أو أُزيل منها، أو وقع تحديث مهم آخر. في هذه الحالة تحتاج المكوّنات إلى التواصل مع المكوّنات الأب.

يستخدم Angular الدالة `output()` لتفعيل هذا النوع من السلوك.

NOTE: تعرّف على المزيد حول [الأحداث المخصصة في دليل المُخرجات](/guide/components/outputs).

في هذا النشاط، ستتعلم كيفية استخدام الدالة `output()` للتواصل مع المكوّنات.

<hr />

لإنشاء مسار التواصل من المكوّن الابن إلى المكوّن الأب، استخدم الدالة `output` لتهيئة خاصية في الصنف.

```ts {header:"child.ts"}
@Component({...})
class Child {
  incrementCountEvent = output<number>();
}
```

يمكن للمكوّن الآن توليد أحداث يستطيع المكوّن الأب الاستماع إليها. أطلق الأحداث باستدعاء الدالة `emit`:

```ts {header:"child.ts"}
class Child {
  ...

  onClick() {
    this.count++;
    this.incrementCountEvent.emit(this.count);
  }
}
```

ستولّد الدالة emit حدثًا من النوع نفسه الذي يحدده المُخرج (`output`).

حسنًا، حان دورك لتجرّب ذلك. أكمل الشيفرة باتباع المهام التالية:

<docs-workflow>

<docs-step title="أضف خاصية `output()` {#add-an-output-property}">
حدّث `child.ts` بإضافة خاصية مُخرج باسم `addItemEvent`، وتأكد من ضبط نوع المُخرج على `string`.
</docs-step>

<docs-step title="أكمل الدالة `addItem` {#complete-additem-method}">
في `child.ts` حدّث الدالة `addItem`، واستخدم الشيفرة التالية منطقًا لها:

```ts {header:"child.ts", highlight:[2]}
addItem() {
  this.addItemEvent.emit('🐢');
}
```

</docs-step>

<docs-step title="حدّث قالب `App` {#update-the-app-template}">
في `app.ts` حدّث القالب (template) ليستمع إلى الحدث المُطلَق بإضافة الشيفرة التالية:

```angular-html
<app-child (addItemEvent)="addItem($event)" />
```

الآن يضيف الزر "Add Item" عنصرًا جديدًا إلى القائمة في كل مرة يُنقر فيها.

</docs-step>

</docs-workflow>

رائع، لقد أكملت الآن أساسيات المكوّنات، وهذا إنجاز مبهر 👏

واصل التعلّم لتكتشف المزيد من ميزات Angular الرائعة.
