---
"@mari-ui/native": patch
---

BottomSheet: Android'de ağır içerikli panel (yüzlerce satır) alt kenarda takılı kalıyordu; açılış/kapanış artık native `translateY` ile. Yeni `header` prop'u: içerik kaysa da yerinde duran üst bölüm (ör. arama). Select ve TreeSelect aramaları da artık sabit.
