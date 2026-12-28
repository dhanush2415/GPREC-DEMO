let num = 11;
let count = 0;
if (num <= 1) {
    console.log(num + " is Not a Prime Number");
} else {
    for (let i = 1; i <= num; i++) {
        if (num % i == 0) {
            count++;
        }
    }
    if (count == 2) {
        console.log(num + " is a Prime Number");
    } else {
        console.log(num + " is Not a Prime Number");
    }
}