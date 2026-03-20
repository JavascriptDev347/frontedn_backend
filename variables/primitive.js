// ============================================
// PRIMITIVE IMMUTABILITY — MUHIM TUSHUNCHA
// ============================================

// Primitive qiymatlar immutable (o'zgarmas)
let name = "Ali";
name[0] = "V";        // xato bermaydi, lekin o'zgarmaydi
console.log(name);    // "Ali" — o'zgarmadi!

// String metodlari yangi string qaytaradi, asliga tegmaydi
let original = "hello";
let upper = original.toUpperCase();
console.log(original); // "hello" — o'zgarmadi
console.log(upper);    // "HELLO" — yangi string

// Number ham immutable
let num = 5;
// num'ni o'zgartirib bo'lmaydi — faqat yangi qiymat beriladi
num = 10; // bu yangi qiymat berish, eski 5 o'zgarmaydi

