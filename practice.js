// // console.log

// console.log(50 - 70)
// console.log(50 + 70);

// //warn
// console.warn("Bahayaa")

// // error
// console.error("Bahayaa")

// // Group
// console.group("Hasil")
// console.log(50 - 70)
// console.log(50 + 70)
// console.groupEnd("Hasil")

//Table

console.table({
    name : "Don",
    age : 20,
    hobby : "Coding",
    job : "Programmer"
})


//Time

console.time("loop")
for (let i = 0; i < 1000000; i++) {
    
}
console.timeEnd("loop")

// //Prompt
// const name = prompt("Masukan Nama Anda")
// console.log(name)

//Operator
console.log(100 + 200)
console.log(100 - 200)
console.log(100 * 200)
console.log(100 / 200)

//If-Else
const age = 20
if (age >= 18) {
    console.log("Aku sudah dewasa")
} else {
    console.log("Aku belum dewasa")
}


//Switch
switch (age) {
    case 20:
        console.log("Aku sudah dewasa")
        break;
    case 30:
        console.log("Aku sudah dewasa")
        break;
    case 40:
        console.log("Aku sudah dewasa")
        break;
    default:
        console.log("Aku belum dewasa")
        break;
}

//Loop
for (let i = 0; i < 10; i++) {
    console.log(i)
}

//Function
function bilangHalo() {
    console.log("Halo")
}
sayHello()

//Return
function bilangHalo() {
    return "Halo"
}
console.log(sayHello())

//BlockScope
const name = "Don"
{
    const name = "Don"
    console.log(name)
}

