# الترحيل إلى الوسوم ذاتية الإغلاق

الوسوم ذاتية الإغلاق مدعومة في قوالب (templates) Angular منذ الإصدار [v16](https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d#7065).

يرحّل مخطط التوليد (schematic) هذا القوالب في تطبيقك لتستخدم الوسوم ذاتية الإغلاق.

شغّل المخطط بالأمر التالي:

```shell
ng generate @angular/core:self-closing-tag
```

#### قبل {#before}

```angular-html
<hello-world></hello-world>
```

#### بعد {#after}

```angular-html
<hello-world />
```
