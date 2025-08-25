# 🛒 متجر إلكتروني بسيط (React + Supabase)

## 📌 فكرة المشروع

الموقع عبارة عن متجر إلكتروني بسيط يعرض منتجات من قاعدة بيانات **Supabase**، يتيح للمستخدم تسجيل حساب أو تسجيل الدخول، ثم تصفح المنتجات، إضافتها إلى السلة، وزيادة/نقصان الكميات أو حذفها.
المشروع معمول لأغراض تعليمية وتدريبية على **React**, **Redux Toolkit**, و**Supabase**.

---

## ⚙️ التكنولوجيات المستخدمة

- **React + Vite + TypeScript** → واجهة المستخدم.
- **TailwindCSS / MUI** → تصميم واجهات سريعة واستجابة.
- **Redux Toolkit & RTK Query** → إدارة الحالة وجلب البيانات من Supabase.
- **React Hook Form** → إدارة النماذج (Login / Register).
- **Supabase**:

  - **Authentication** → تسجيل الدخول والتسجيل بالبريد وكلمة المرور.
  - **Database** → جداول `products` و `cart_items`.
  - **Row Level Security (RLS)** مع سياسات تسمح فقط للمستخدم المسجل بإدارة سلته.

---

## 🗄️ قاعدة البيانات

### الجداول:

1. **products**

   - `id` (PK)
   - `title`
   - `description`
   - `price`
   - `image_url`
   - `category_id`
   - `created_at`

2. **cart_items**

   - `id` (PK)
   - `user_id` (FK → auth.uid())
   - `product_id` (FK → products.id)
   - `qty`
   - `created_at`
   - `updated_at`

### الدوال (RPC):

- **add_to_cart(product_id, delta)**
  تضيف منتج للسلة أو تزيد/تنقص الكمية.
- **clear_cart()**
  تفرّغ السلة بالكامل للمستخدم الحالي.

---

## 👨‍💻 اللي اتعمل

1. **إعداد Supabase**

   - تفعيل **Email Auth**.
   - إنشاء جدول المنتجات والسلة.
   - إضافة سياسات RLS لحماية البيانات.
   - إنشاء دوال (RPC) لإدارة السلة بزيادة/نقصان آمن.

2. **إعداد الواجهة**

   - إنشاء صفحات:

     - الصفحة الرئيسية (Home): تعرض المنتجات مع فلترة وبحث.
     - تفاصيل المنتج (ProductDetails): عرض تفاصيل المنتج + زر الإضافة للسلة.
     - السلة (Cart): عرض المنتجات الموجودة في سلة المستخدم، إمكانية تعديل الكمية أو التفريغ.
     - تسجيل الدخول (Login) وتسجيل حساب (Register).

   - مكون **Header** بسيط للتنقل وعرض عدد المنتجات في السلة.
   - حماية الصفحات بـ `RequireAuth` → ممنوع دخول أي صفحة غير Login/Register إلا بالتوكين.

3. **إدارة الحالة (Redux Toolkit + RTK Query)**

   - `productsApiSlice`: لجلب المنتجات من جدول `products`.
   - `cartApiSlice`: للتعامل مع جدول `cart_items` عبر REST + RPC.
   - `authSlice`: لتخزين session المستخدم في Redux وربطها مع Supabase.

4. **مصادقة المستخدم**

   - تسجيل جديد (Register) باستخدام `supabase.auth.signUp`.
   - تسجيل دخول (Login) باستخدام `supabase.auth.signInWithPassword`.
   - تخزين التوكين والإيميل في **localStorage**.
   - تسجيل خروج (Logout) يمسح التوكين ويرجع المستخدم لصفحة تسجيل الدخول.

---

## 🎨 مميزات

- واجهة بسيطة وسهلة الاستخدام.
- تسجيل وحماية الصفحات عبر Supabase Auth.
- سلة متصلة بقاعدة البيانات: أي تعديل محفوظ في السيرفر.
- دعم زيادة/نقصان الكميات مباشرة.
- هيكل منظم باستخدام Redux Toolkit و RTK Query.
- كود مكتوب بـ **TypeScript** مع تايبنج منضبط.

---

## 🚀 للتشغيل محليًا

1. استنسخ المشروع:

   ```bash
   git clone <repo-url>
   cd ecommerce-app
   ```

2. نزّل الحزم:

   ```bash
   npm install
   ```

3. أنشئ ملف `.env` وحط فيه:

   ```env
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=xxxx
   ```

4. شغّل السيرفر:

   ```bash
   npm run dev
   ```

---

## 📧 ملحوظة

المشروع تعليمي فقط، مناسب للتدريب على Supabase و Redux Toolkit. تقدر تبني عليه متجر حقيقي وتزود:

- بوابات دفع (Stripe / PayPal).
- رفع صور للمنتجات.
- نظام تصنيفات وأقسام متكامل.

---
