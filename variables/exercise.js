// Funksiya yozing: qiymat haqiqatan null ekanligini tekshirsin
// typeof ishlatmang (chunki typeof null === "object")
function isNull(value) {
    const notAllowedTypes = [
        "undefined", "string", "bigint", "symbol", "number", "function"
    ]
    return !notAllowedTypes.includes(typeof value);
}

console.log(isNull(null));      // true
console.log(isNull(undefined)); // false
console.log(isNull(0));         // false
console.log(isNull(""));        // false
