# الترحيل إلى المسارات ذات التحميل الكسول

يساعد مخطط التوليد (schematic) هذا المطوّرين على تحويل مسارات (routes) المكوّنات ذات التحميل الفوري إلى مسارات ذات تحميل كسول (lazy loading). ويتيح ذلك لعملية البناء تقسيم حزمة (bundle) الإنتاج إلى أجزاء أصغر، لتفادي حزمة JS كبيرة تضم كل المسارات وتؤثر سلبًا في التحميل الأولي لصفحة التطبيق.

شغّل المخطط بالأمر التالي:

```shell
ng generate @angular/core:route-lazy-loading
```

### خيار الإعداد `path` {#path-config-option}

افتراضيًا، يمرّ الترحيل (migration) على التطبيق بأكمله. وإذا أردت تطبيقه على جزء من الملفات، فيمكنك تمرير الوسيط path كما يلي:

```shell
ng generate @angular/core:route-lazy-loading --path src/app/sub-component
```

قيمة الوسيط path مسار نسبي داخل المشروع.

### كيف يعمل؟ {#how-does-it-work}

سيحاول المخطط العثور على جميع المواضع التي تُعرَّف فيها مسارات التطبيق:

- `RouterModule.forRoot` و`RouterModule.forChild`
- `Router.resetConfig`
- `provideRouter`
- المتغيرات من النوع `Routes` أو `Route[]` (مثل `const routes: Routes = [{...}]`)

سيفحص الترحيل جميع المكوّنات في المسارات، ويتحقق مما إذا كانت مستقلة (standalone) وتُحمَّل فورًا، فإن كانت كذلك، حوّلها إلى مسارات ذات تحميل كسول.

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

سيجمع هذا الترحيل أيضًا معلومات عن جميع المكوّنات المصرَّح عنها في NgModules، ويخرج قائمة بالمسارات التي تستخدمها (مع موقع الملف المقابل). فكّر في جعل تلك المكوّنات مستقلة ثم شغّل هذا الترحيل مرة أخرى. ويمكنك استخدام ترحيل موجود ([انظر](reference/migrations/standalone)) لتحويل تلك المكوّنات إلى مكوّنات مستقلة.
