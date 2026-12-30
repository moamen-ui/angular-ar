# خصائص الـ output في الـ component

قد يتطلب العمل مع الـ components إخطار components أخرى بأن شيئًا ما قد حدث. ربما نُقر زر، أو أُضيف عنصر إلى قائمة أو أُزيل منها، أو وقع تحديث مهم آخر. في هذه الحالة تحتاج الـ components إلى التواصل مع الـ component الأب (parent).

يستخدم Angular الدالة `output()` لتفعيل هذا النوع من السلوك.

NOTE: تعرّف على المزيد حول [الأحداث المخصصة في دليل الـ outputs](/guide/components/outputs).

في هذا النشاط، ستتعلم كيفية استخدام الدالة `output()` للتواصل مع الـ components.

<hr />

لإنشاء مسار التواصل من الـ component الابن (child) إلى الـ component الأب، استخدم الدالة `output` لتهيئة خاصية (property) في الصنف (class).

```ts {header:"child.ts"}
@Component({...})
class Child {
  incrementCountEvent = output<number>();
}
```

يمكن للـ component الآن توليد أحداث يستطيع الـ component الأب الاستماع إليها. أطلق الأحداث باستدعاء الدالة `emit`:

```ts {header:"child.ts"}
class Child {
  ...

  onClick() {
    this.count++;
    this.incrementCountEvent.emit(this.count);
  }
}
```

ستولّد الدالة (function) emit حدثًا من النوع نفسه الذي يحدده الـ `output`.

حسنًا، حان دورك لتجرّب ذلك. أكمل الشيفرة باتباع المهام التالية:

<docs-workflow>

<docs-step title="أضف خاصية `output()` {#add-an-output-property}">
حدّث `child.ts` بإضافة خاصية output باسم `addItemEvent`، وتأكد من ضبط نوع الـ output على `string`.
</docs-step>

<docs-step title="أكمل الدالة `addItem` {#complete-additem-method}">
في `child.ts` حدّث الدالة `addItem`، واستخدم الشيفرة التالية منطقًا لها:

```ts {header:"child.ts", highlight:[2]}
addItem() {
  this.addItemEvent.emit('🐢');
}
```

</docs-step>

<docs-step title="حدّث الـ template الخاص بـ `App` {#update-the-app-template}">
في `app.ts` حدّث الـ template ليستمع إلى الحدث المُطلَق بإضافة الشيفرة التالية:

```angular-html
<app-child (addItemEvent)="addItem($event)" />
```

الآن يضيف الزر "Add Item" عنصرًا جديدًا إلى القائمة في كل مرة يُنقر فيها.

</docs-step>

</docs-workflow>

رائع، لقد أكملت الآن أساسيات الـ components، وهذا إنجاز مبهر 👏

واصل التعلّم لتكتشف المزيد من ميزات Angular الرائعة.
