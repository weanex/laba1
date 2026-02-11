console.log("1" + 2 + 3);       // "123" - конкатенация строк
console.log(1 + 2 + "3");       // "33" - сначала 1+2=3, потом "3"+"3"
console.log("1" - 2);          // -1 - преобразование строки в число
console.log("1" + - 2);        // "1-2" - унарный минус
console.log("1" + "1" - "1");  // 10 - "11" - "1" = 10
console.log("foo" + - "bar");  // "fooNaN" - "-bar" = NaN
console.log(0 == "0");         // нестрогое сравнение с преобразованием
console.log(0.5 + 0.1 == 0.6); // 
console.log(0.1 + 0.2 == 0.3); // 0.30000000000000004
console.log(true + true + true == 3); // 1+1+1=3
console.log(true == 1);        
console.log(true === 1);       // разные типы
console.log(1 < 2 < 3);        // (true < 3 → 1 < 3)
console.log(3 > 2 > 1);        // false (true > 1 → 1 > 1)
console.log(9007199254740991 + 1 == 9007199254740991 + 2); //  ограничение точности
console.log(Math.sqrt(-1) == Math.sqrt(-1)); // оба NaN, но NaN != NaN