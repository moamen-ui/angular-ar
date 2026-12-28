# سكربتات عامل الخدمة المخصصة

مع أن عامل الخدمة (service worker) في Angular يوفر إمكانات ممتازة، فقد تحتاج إلى إضافة وظائف مخصصة مثل معالجة الإشعارات الفورية، أو المزامنة في الخلفية، أو غيرها من أحداث عامل الخدمة. يمكنك إنشاء سكربت عامل خدمة مخصص يستورد عامل خدمة Angular ويوسّعه.

## إنشاء عامل خدمة مخصص {#creating-a-custom-service-worker}

لإنشاء عامل خدمة مخصص يوسّع وظائف Angular:

1. أنشئ ملف عامل خدمة مخصصًا (مثلًا `custom-sw.js`) في المجلد `src` لديك:

```js
// Import the Angular service worker
importScripts('./ngsw-worker.js');

(function () {
  'use strict';

  // Add custom notification click handler
  self.addEventListener('notificationclick', (event) => {
    console.log('Custom notification click handler');
    console.log('Notification details:', event.notification);

    // Handle notification click - open URL if provided
    if (clients.openWindow && event.notification.data.url) {
      event.waitUntil(clients.openWindow(event.notification.data.url));
      console.log('Opening URL:', event.notification.data.url);
    }
  });

  // Add custom background sync handler
  self.addEventListener('sync', (event) => {
    console.log('Custom background sync handler');

    if (event.tag === 'background-sync') {
      event.waitUntil(doBackgroundSync());
    }
  });

  function doBackgroundSync() {
    // Implement your background sync logic here
    return fetch('https://example.com/api/sync')
      .then((response) => response.json())
      .then((data) => console.log('Background sync completed:', data))
      .catch((error) => console.error('Background sync failed:', error));
  }
})();
```

2. حدّث ملف `angular.json` لاستخدام عامل الخدمة المخصص:

```json
{
  "projects": {
    "your-app": {
      "architect": {
        "build": {
          "options": {
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              },
              "app/src/custom-sw.js"
            ]
          }
        }
      }
    }
  }
}
```

3. اضبط تسجيل عامل الخدمة ليستخدم السكربت المخصص لديك:

```ts
import {ApplicationConfig, isDevMode} from '@angular/core';
import {provideServiceWorker} from '@angular/service-worker';

export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('custom-sw.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
```

### أفضل الممارسات لعمال الخدمة المخصصين {#best-practices-for-custom-service-workers}

عند توسيع عامل خدمة Angular:

- **استورد دائمًا عامل خدمة Angular أولًا** باستخدام `importScripts('./ngsw-worker.js')` لتضمن حصولك على كل وظائف التخزين المؤقت والتحديث
- **غلّف شيفرتك المخصصة داخل IIFE** (تعبير دالة يُستدعى فورًا، Immediately Invoked Function Expression) لتجنب تلويث النطاق العام
- **استخدم `event.waitUntil()`** مع العمليات غير المتزامنة لضمان اكتمالها قبل إنهاء عامل الخدمة
- **اختبر اختبارًا شاملًا** في بيئتي التطوير والإنتاج كلتيهما
- **عالج الأخطاء بأسلوب سليم** حتى لا تعطّل شيفرتك المخصصة وظائف عامل خدمة Angular

### حالات الاستخدام الشائعة {#common-use-cases}

يشيع استخدام عمال الخدمة المخصصين في:

- **الإشعارات الفورية**: معالجة رسائل push الواردة وعرض الإشعارات
- **المزامنة في الخلفية**: مزامنة البيانات عند استعادة الاتصال بالشبكة
- **التنقل المخصص**: معالجة حالات التوجيه الخاصة أو صفحات العمل دون اتصال
