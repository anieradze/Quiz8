let n =4;
function classifyNumber(n){
    if(n > 0){
        console.log("It is positive");
    }else if(n<0){
        console.log("It is negative");
    }else{
        console.log("It is zero");
    }
    if(n % 2 === 0){
        console.log("It is even");
    }else{
        console.log("It is odd");
    }
}

let age = 5;

if (age >0 && age < 12){
    console.log("It is a child");
}else if(age >13 && age < 17){
    console.log("It is a Teen");
}else if (age >18 && age < 64){
    console.log("It is an Adult");
}else if (age > 65 && age < 120){
    console.log("It is a senior");
}else {
    console.log("Invalid age");
}

//3
const analyzeText = (text) => {
    const totalChars = text.length;
}


//4
const isPrime = (number)=>{
    if (number < 2 ) return false;
    for (let i = 2; i <= Math.sqrt(n); i++){
        if (n % i === 0) return false;
    }
    return true;
}

for (let i = 2; i <= 50; i++){
    if (i % 3 === 0 && i % 5 === 0){
        console.log("It is a FizzBuzz");
    }else if(i % 5 === 0){
        console.log("It is a Buzz");
    }else if(i % 3 === 0){
        console.log("It is a Fizz");
    }else if( isPrime(i) ){
        console.log("It is a prime");
    }else{
        console.log(i);
    }
}

//5
//     const user = {
//         name: "Nugo",
//         scores: [10, 20, 30, 40]
//     };
//
// let sum = score.reduceRight(myFunction);
//
// function myFunction(total, value) {
//     return total/scores.length + value;
// }


//6

    // function calc(a, b, type) {
    //     if (type === "add") {
    //         return a + b;
    //     } else if (type === "sub") {
    //         return a - b;
    //     } else if (type === "mul") {
    //         return a * b;
    //     } else {
    //         return "Invalid";
    //     }
    // }

const calc = (a, b, type) => {
    switch(type){
        case "add":
            return a + b;
            case "sub":
                return a - b;
                case "mul":
                    return a * b;

    }
}



//7
let password = "password";
function validatePassword(password){
   if(password.length = 8){
       return false;
   }
}
