# الـ migration إلى الـ routes التي تُحمَّل بأسلوب lazy

يساعد الـ schematic هذا المطوّرين على تحويل الـ routes الخاصة بالـ components التي تُحمَّل بأسلوب eager إلى routes تُحمَّل بأسلوب lazy. ويتيح ذلك لعملية البناء تقسيم الـ bundle الخاص بالإنتاج إلى أجزاء أصغر، لتفادي bundle كبير من JS يضم كل الـ routes ويؤثر سلبًا في التحميل الأولي لصفحة التطبيق.

شغّل الـ schematic بالأمر التالي:

```shell
ng generate @angular/core:route-lazy-loading
```

### خيار الإعداد `path` {#path-config-option}

افتراضيًا، يمرّ الـ migration على التطبيق بأكمله. وإذا أردت تطبيقه على جزء من الملفات، فيمكنك تمرير الوسيط (argument) path كما يلي:

```shell
ng generate @angular/core:route-lazy-loading --path src/app/sub-component
```

قيمة المعامل (parameter) path مسار نسبي داخل المشروع.

### كيف يعمل؟ {#how-does-it-work}

سيحاول الـ schematic العثور على جميع المواضع التي تُعرَّف فيها الـ routes في التطبيق:

- `RouterModule.forRoot` و`RouterModule.forChild`
- `Router.resetConfig`
- `provideRouter`
- المتغيرات (variables) من النوع `Routes` أو `Route[]` (مثل `const routes: Routes = [{...}]`)

سيفحص الـ migration جميع الـ components في الـ routes، ويتحقق مما إذا كانت من نوع standalone وتُحمَّل بأسلوب eager، فإن كانت كذلك، فسيحوّلها إلى routes تُحمَّل بأسلوب lazy.

#### قبل {#before}

```typescript {header: "app.module.ts"}
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {Home} from './home';

@NgModule({
  imports: [
    RouterModule.forRoot([
      {
        path: 'home',
        // Home is standalone and eagerly loaded
        component: Home,
      },
    ]),
  ],
})
export class AppModule {}
```

#### بعد {#after}

```typescript {header: "app.module.ts"}
@NgModule({
  imports: [
    RouterModule.forRoot([
      {
        path: 'home',
        // ↓ Home is now lazy loaded
        loadComponent: () => import('./home').then((m) => m.Home),
      },
    ]),
  ],
})
export class AppModule {}
```

سيجمع هذا الـ migration أيضًا معلومات عن جميع الـ components المصرَّح عنها في NgModules، ويخرج قائمة بالـ routes التي تستخدمها (مع موقع الملف المقابل). فكّر في جعل تلك الـ components من نوع standalone ثم شغّل هذا الـ migration مرة أخرى. ويمكنك استخدام migration موجود ([انظر](reference/migrations/standalone)) لتحويل تلك الـ components إلى components من نوع standalone.
