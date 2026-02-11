let x = 52; 


let numerator = x ** 2 - 7 * x + 10;
let denominator = x ** 2 - 8 * x + 12;

if (denominator === 0) {
    console.log("Ошибка: знаменатель равен нулю при x = " + x);
} else {
    let result = numerator / denominator;
    console.log("При x = " + x + " значение выражения = " + result);
}