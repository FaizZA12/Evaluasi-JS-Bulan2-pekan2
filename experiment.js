//Kalkulator Sederhana

function kalkulator(a, b, operator) { //parameter ini menyimpan nilai a, b, dan operator
    if (operator === "+") { //jika operator adalah +
        return a + b; //maka kembalikan nilai a + b
    } else if (operator === "-") {// jika operator adalah - 
        return a - b; //maka kembalikan nilai a - b
    } else if (operator === "*") { //jika operator adalah *
        return a * b; //maka kembalikan nilai a * b
    } else if (operator === "/") { //jika operator adalah /
        return a / b; //maka kembalikan nilai a / b
    } else { //jika operator tidak valid
        return "Operator tidak valid"; //maka kembalikan "Operator tidak valid"
    } 
}

console.log(kalkulator(10, 5, "+"));// 10 + 5
console.log(kalkulator(10, 5, "-"));// 10 - 5
console.log(kalkulator(10, 5, "*"));// 10 * 5
console.log(kalkulator(10, 5, "/"));// 10 / 5



