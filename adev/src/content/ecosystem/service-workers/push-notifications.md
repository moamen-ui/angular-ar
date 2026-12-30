# الإشعارات الفورية

الإشعارات الفورية (push notifications) طريقة فعّالة لجذب المستخدمين إلى التفاعل.
فبفضل قدرات الـ service workers، يمكن توصيل الإشعارات إلى الجهاز حتى عندما لا يكون تطبيقك في الواجهة.

يتيح الـ service worker في Angular عرض الإشعارات الفورية ومعالجة أحداث (event) النقر على الإشعارات.

HELPFUL: عند استخدام الـ service worker في Angular، تُعالَج التفاعلات مع الإشعارات الفورية باستخدام الـ service `SwPush`.
لمعرفة المزيد عن الـ APIs المعنية في المتصفح، راجع [Push API](https://developer.mozilla.org/docs/Web/API/Push_API) و[Using the Notifications API](https://developer.mozilla.org/docs/Web/API/Notifications_API/Using_the_Notifications_API).

## حمولة الإشعار {#notification-payload}

استدعِ الإشعارات الفورية بدفع رسالة ذات حمولة (payload) صالحة.
راجع `SwPush` للاطلاع على الإرشادات.

HELPFUL: في Chrome، يمكنك اختبار الإشعارات الفورية دون backend.
افتح Devtools -> Application -> Service Workers واستخدم حقل الإدخال `Push` لإرسال حمولة إشعار بصيغة JSON.

## معالجة النقر على الإشعار {#notification-click-handling}

السلوك الافتراضي لحدث `notificationclick` هو إغلاق الإشعار وتنبيه `SwPush.notificationClicks`.

يمكنك تحديد عملية إضافية تُنفَّذ عند `notificationclick` بإضافة خاصية `onActionClick` إلى الكائن `data`، وتوفير إدخال `default`.
ويفيد هذا بشكل خاص عندما لا يكون هناك أي عميل (client) مفتوح وقت النقر على الإشعار.

```json
{
  "notification": {
    "title": "New Notification!",
    "data": {
      "onActionClick": {
        "default": {"operation": "openWindow", "url": "foo"}
      }
    }
  }
}
```

### العمليات {#operations}

يدعم الـ service worker في Angular العمليات التالية:

| العمليات                    | التفاصيل                                                                                                                                      |
| :-------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| `openWindow`                | يفتح علامة تبويب جديدة على الرابط المحدد.                                                                                                     |
| `focusLastFocusedOrOpen`    | ينقل التركيز إلى آخر عميل (client) كان عليه التركيز. وإذا لم يكن هناك عميل مفتوح، فإنه يفتح علامة تبويب جديدة على الرابط المحدد.                       |
| `navigateLastFocusedOrOpen` | ينقل التركيز إلى آخر عميل كان عليه التركيز وينتقل به إلى الرابط المحدد. وإذا لم يكن هناك عميل مفتوح، فإنه يفتح علامة تبويب جديدة على الرابط المحدد. |
| `sendRequest`               | يرسل طلب (request) GET بسيطًا إلى الرابط المحدد.                                                                                                        |

IMPORTANT: تُفسَّر الروابط بالنسبة إلى نطاق تسجيل الـ service worker.<br />وإذا لم يحدد عنصر `onActionClick` قيمة `url`، فيُستخدم نطاق تسجيل الـ service worker.

### الإجراءات {#actions}

توفر الإجراءات (actions) طريقة لتخصيص كيفية تفاعل المستخدم مع الإشعار.

باستخدام الخاصية `actions`، يمكنك تعريف مجموعة من الإجراءات المتاحة.
ويُمثَّل كل إجراء بزر إجراء يمكن للمستخدم النقر عليه للتفاعل مع الإشعار.

إضافةً إلى ذلك، يمكنك باستخدام الخاصية `onActionClick` في الكائن `data` ربط كل إجراء بعملية تُنفَّذ عند النقر على زر الإجراء المقابل:

```json
{
  "notification": {
    "title": "New Notification!",
    "actions": [
      {"action": "foo", "title": "Open new tab"},
      {"action": "bar", "title": "Focus last"},
      {"action": "baz", "title": "Navigate last"},
      {"action": "qux", "title": "Send request in the background"},
      {"action": "other", "title": "Just notify existing clients"}
    ],
    "data": {
      "onActionClick": {
        "default": {"operation": "openWindow"},
        "foo": {"operation": "openWindow", "url": "/absolute/path"},
        "bar": {"operation": "focusLastFocusedOrOpen", "url": "relative/path"},
        "baz": {"operation": "navigateLastFocusedOrOpen", "url": "https://other.domain.com/"},
        "qux": {"operation": "sendRequest", "url": "https://yet.another.domain.com/"}
      }
    }
  }
}
```

IMPORTANT: إذا لم يكن للإجراء إدخال `onActionClick` مقابل، فيُغلق الإشعار ويُنبَّه `SwPush.notificationClicks` لدى العملاء (client) الحاليين.

## المزيد عن الـ service workers في Angular {#more-on-angular-service-workers}

قد تهمك أيضًا المواضيع التالية:

<docs-pill-row>
  <docs-pill href="ecosystem/service-workers/communications" title="التواصل مع الـ service worker"/>
  <docs-pill href="ecosystem/service-workers/devops" title="عمليات DevOps للـ service worker"/>
</docs-pill-row>
