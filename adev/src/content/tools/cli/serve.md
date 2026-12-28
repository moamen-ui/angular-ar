# تشغيل تطبيقات Angular على خادم التطوير

يمكنك تشغيل تطبيق Angular CLI الخاص بك باستخدام الأمر `ng serve`.
سيصرّف هذا الأمر تطبيقك (compile)، ويتخطى التحسينات غير الضرورية، ويشغّل خادم تطوير (devserver)، ثم يعيد البناء تلقائيًا ويعيد التحميل الحي عند أي تغييرات لاحقة.
يمكنك إيقاف الخادم بالضغط على `Ctrl+C`.

لا ينفّذ `ng serve` إلا أداة البناء (builder) الخاصة بالهدف `serve` في المشروع الافتراضي كما هو محدد في `angular.json`. ومع أنه يمكن استخدام أي أداة بناء هنا، فإن أداة البناء الأكثر شيوعًا (والافتراضية) هي `@angular/build:dev-server`.

يمكنك معرفة أداة البناء المستخدمة لمشروع معين بالبحث عن الهدف `serve` في ذلك المشروع.

```json
{
  "projects": {
    "my-app": {
      "architect": {
        // `ng serve` invokes the Architect target named `serve`.
        "serve": {
          "builder": "@angular/build:dev-server"
          // ...
        },
        "build": {/* ... */},
        "test": {/* ... */}
      }
    }
  }
}
```

## التوكيل (Proxying) إلى خادم خلفي {#proxying-to-a-backend-server}

استخدم [دعم التوكيل](https://vite.dev/config/server-options#server-proxy) لتحويل عناوين URL معينة إلى خادم خلفي، بتمرير ملف إلى خيار البناء `--proxy-config`.
فمثلًا، لتحويل جميع الاستدعاءات الموجهة إلى `http://localhost:4200/api` إلى خادم يعمل على `http://localhost:3000/api`، اتبع الخطوات التالية.

1. أنشئ ملفًا باسم `proxy.conf.json` في المجلد `src/` من مشروعك.
1. أضف المحتوى التالي إلى ملف التوكيل الجديد:

```json
{
  "/api/**": {
    "target": "http://localhost:3000",
    "secure": false
  }
}
```

1. في ملف إعدادات CLI، وهو `angular.json`، أضف الخيار `proxyConfig` إلى الهدف `serve`:

```json
{
  "projects": {
    "my-app": {
      "architect": {
        "serve": {
          "builder": "@angular/build:dev-server",
          "options": {
            "proxyConfig": "src/proxy.conf.json"
          }
        }
      }
    }
  }
}
```

1. لتشغيل خادم التطوير بإعدادات التوكيل هذه، نفّذ `ng serve`.

NOTE: لتطبيق التغييرات التي أجريتها على ملف إعدادات التوكيل، يجب إعادة تشغيل عملية `ng serve`.

### سلوك مطابقة المسارات {#path-matching-behavior}

- `/api` يطابق `/api` وأي مسار يبدأ به، مثل `/api/users/123` أو `/api-docs`.
- `/api/*` يطابق `/api/users`، لكنه لا يطابق `/api` ولا `/api/users/123`.
- `/api/**` يطابق `/api` و`/api/users` و`/api/users/123`، لكنه لا يطابق `/api-docs`.
