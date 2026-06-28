
// Q1. Find Number of Digits

let N1 = 1234;
let count = 0;

while(N1 > 0){
    count++;
    N1 = Math.floor(N1 / 10);
}

console.log(count);


// Q2. Find the Fives

let N2 = 345654;
let five = 0;

while(N2 > 0){
    let digit = N2 % 10;

    if(digit == 5){
        five++;
    }

    N2 = Math.floor(N2 / 10);
}

console.log(five);


// Q3. Find Sum of Even Numbers from 11 to N

let N3 = 20;
let evenSum = 0;

for(let i = 11; i <= N3; i++){
    if(i % 2 == 0){
        evenSum += i;
    }
}

console.log(evenSum);


// Q4. Sum of Digits

let N4 = 1234;
let sum = 0;

while(N4 > 0){
    sum += N4 % 10;
    N4 = Math.floor(N4 / 10);
}

console.log(sum);


// Q5. Print Odds

let N5 = 10;

let result = "2 ";

for(let i = 3; i <= N5; i++){
    if(i % 2 != 0){
        result += i + " ";
    }
}

console.log(result);


// Q6. Print Pattern

let N6 = 5;

for(let i = 1; i <= N6; i++){

    let pattern = "";

    for(let j = 1; j <= i; j++){
        pattern += "*";
    }

    console.log(pattern);
}


// Q7. Prime Number Check

let N7 = 7;
let prime = true;

for(let i = 2; i < N7; i++){

    if(N7 % i == 0){
        prime = false;
        break;
    }
}

if(prime){
    console.log("YES");
}
else{
    console.log("NO");
}


// Q8. Print Numbers

let N8 = 10;
let numbers = "";

for(let i = 1; i <= N8; i++){
    numbers += i + " ";
}

console.log(numbers);


// Q9. Print Table

let N9 = 3;

for(let i = 1; i <= 10; i++){

    console.log(N9 + "*" + i + "=" + (N9*i));

}