// ============================================
// MAP — Object'dan farqlari (INTERVYUDA DOIM SO'RALADI)
// ============================================

// Object'ning kamchiliklari:
const obj = {};
obj["name"] = "Ali";
obj[1] = "raqam key";
obj[true] = "boolean key"; // true is saved as string
console.log(obj); // { '1': 'raqam key', 'true': 'boolean key', name: 'Ali' }
// Lekin:
// 1. Key faqat string yoki Symbol bo'lishi mumkin
// 2. Tartib kafolatlanmagan (eski brauzerlarda)
// 3. default property'lar bor (toString, hasOwnProperty...)

// MAP ustunliklari:
const map = new Map();

// Ixtiyoriy tip key sifatida
map.set("string", "string key");
map.set(1, "number key");
map.set(true, "boolean key");

const objKey = {id: 1};
map.set(objKey, "object key"); // ← Object key bo'la oladi!

const fn = () => {
};
map.set(fn, "function key");  // ← Function ham!

// Asosiy metodlar
map.get("string");    // "string key"
map.get(objKey);      // "object key"
map.has("string");    // true
map.delete("string"); // true
map.size;             // 4 (length emas, size!)
map.clear();          // hammani o'chiradi


// ============================================
// MAP — ITERATION (AYLANISH)
// ============================================

const map2 = new Map([
    ["a", 1],
    ["b", 2],
    ["c", 3],
]);

// for...of
for (const [key, value] of map2) {
    console.log(key, value); // a 1, b 2, c 3
}

// forEach
map2.forEach((value, key) => {     // ← value birinchi! (farqli)
    console.log(key, value);
});

// keys(), values(), entries()
console.log([...map2.keys()]);    // ["a", "b", "c"]
console.log([...map2.values()]); // [1, 2, 3]
console.log([...map2.entries()]); // [["a",1], ["b",2], ["c",3]]

// Object ↔ Map konversiya
const obj2 = { x: 1, y: 2 };
const mapFromObj = new Map(Object.entries(obj2));
const objFromMap = Object.fromEntries(map2);