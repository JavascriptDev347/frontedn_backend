// ============================================
// PRIMITIVE TIPLAR — 7 TA
// ============================================

// 1. String
let str = "Salom";
let str2 = 'Salom';
let str3 = `Salom ${str}`; // template literal

// 2. Number — butun va kasr bitta tip
let int = 42;
let float = 3.14;
let special1 = Infinity;
let special2 = -Infinity;
let special3 = NaN;        // Not a Number

// 3. Boolean
let isTrue = true;
let isFalse = false;

// 4. Null — ataylab "bo'sh" qiymat
let empty = null;
typeof null; // "object" ← bu JavaScript'dagi mashhur BUG!

// 5. Undefined — qiymat berilmagan
let notDefined;
// console.log(notDefined); // undefined

// 6. BigInt — juda katta sonlar uchun
let bigNum = 9007199254740991n;
let bigNum2 = BigInt(9007199254740991);

// 7. Symbol — noyob identifikator
let sym1 = Symbol("id");
let sym2 = Symbol("id");
// console.log(sym1 === sym2); // false — har doim noyob!


