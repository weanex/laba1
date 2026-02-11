let crows = 4;

switch(crows) {
    case 1:
        console.log("На ветке сидит 1 ворона");
        break;
    case 2:
    case 3:
    case 4:
        console.log(`На ветке сидит ${crows} вороны`);
        break;
    default:
        if (crows >= 5 && crows <= 10) {
            console.log(`На ветке сидит ${crows} ворон`);
        } else {
            console.log("Число должно быть от 1 до 10");
        }
}