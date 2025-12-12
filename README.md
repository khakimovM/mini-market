# Mini Marketplace

**Ism:** Xakimov Muxammadaziz  
**Vazifa davomiyligi:** 8 soat (misol)  
**Qiyin joylar:** Vanilla JS bilan Reactni bir loyihada uyg‘unlashtirish; React buildni statik sahifaga joylash.  
**Demo:** https://mini-market-git-main-azizs-projects-2c44884c.vercel.app/
**Repo:** https://github.com/khakimovM/mini-market

## Loyihaning tuzilishi

Bu loyiha "Frontend Intern" test topshirig'i doirasida yaratilgan kichik SPA (Single Page Application) ilovasi. U mahsulotlar katalogini ko'rsatish, savatga qo'shish/o'chirish va umumiy summani hisoblash funksiyalarini o'z ichiga oladi. Texnologiyalar: React (Vite), Vanilla JS (Axios bilan API uchun), CSS (responsive layout).
Loyiha haqida

**Products bo'limi:** Vanilla JS bilan FakeStore API dan mahsulotlar yuklanadi va ko'rsatiladi.
Cart bo'limi: React komponentlari (useState, useEffect) bilan ishlaydi, localStorage da saqlanadi.
Responsive: Desktopda ikki ustun, mobilda vertikal.
UI: Normalize.css va custom CSS, hover/active effektlari.

##Loyihaning tuzilishi

products-vanilla/ — asosiy HTML/CSS/Vanilla JS bo‘limi (Products): API yuklash (Axios), DOM manipulyatsiyasi va event listenerlar.
cart-react/ — React (Vite) bo‘lmi (Cart): useState (savat state), useEffect (localStorage sinxronizatsiyasi) va alohida komponentlar (CartList, CartItem).
src/index.css — Umumiy stil (responsive, hover/active).
src/App.jsx — Asosiy komponent (ikki bo'limni bog'laydi).

O'rnatish va Ishga Tushirish (dev)

Repository ni klonlang:textgit clone https://github.com/xakimovaziz/mini-marketplace.git
cd mini-marketplace
Kerakli paketlarni o'rnating:textnpm install
Ishga tushiring:textnpm run devBrauzerda http://localhost:5173 ochiladi.

Ishlatish

Mahsulotlarni ko'ring va "Add to Cart" tugmasi bilan savatga qo'shing.
Savatda quantity ni +/- bilan o'zgartiring, "O'chirish" bilan olib tashlang.
Umumiy summa avtomatik hisoblanadi va localStorage da saqlanadi.

Interfeys skrinshotlari
Desktop ko'rinishi (ikki ustun)
Desktop Screenshot
Mobil ko'rinishi (pastma-past)
Mobile Screenshot
Savat to'ldirilganda (dinamik height)
Cart Filled

##Texnologiyalar

**Frontend:** React (Vite), Vanilla JS
**API:** Axios (FakeStore API)
**CSS:** Custom CSS + Normalize.css
**Saqlash:** localStorage
**Build:** Vite (npm run build uchun)
