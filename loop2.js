// q1======> Problem Statement
// Take an integer input and calculate the sum of the cubes of its digits.
// Input
// A single integer n where 0 ≤ n ≤ 10^6
// Output
// Print the sum of cubes of all the digits of the number.
// Examples
// Example 1:
// Input:
// 123
// Output:
// 36
// Explanation: 1^3 + 2^3 + 3^3 = 1 + 8 + 27 = 36
// Example 2:
// Input:
// 405
// Output:
// 189
// Explanation: 4^3 + 0^3 + 5^3 = 64 + 0 + 125 = 189

// let n =123;
// // let lastDigit= n%10; //3
// // let secondDigit= parseInt((n/10)%10);  //2
// // let firstdigit= parseInt(n/100);  //1
// // let power= (firstdigit**3) + (secondDigit**3) + (lastDigit**3);
// // console.log(power)
// let sum=0 ;
// while(n>0){
//     let digit= n%10; // 2, 3
//      sum += digit*digit*digit;
//      n= Math.floor(n/10);
// }
// console.log(sum)

// q2=======> Prime number range

// let n=13;

// for(let i=2; i<=n; i++){
//     let count=0;
//     for(let j=1; j<=i; j++){
//         if(i%j===0){
//             count++;
//         }
//     }
   
//    if(count===2){
//     console.log(i);
//    }
//}

//q3====> Print hallow diamond


// let n=4;
// let totalRows= 2*n-1;
// for(let i=1; i<=totalRows; i++){
//     let row= " ";
//     let spaces, insideSpaces;
//     if (i <= n) {
//         spaces = n - i;  
//        if (i == 1) {
//             row += " ".repeat(spaces) + "*";  // only one star
//         } else {
//             insideSpaces = 2 * i - 3;
//             row += " ".repeat(spaces) + "*" + " ".repeat(insideSpaces) + "*";
//         }
//     } else{
//         //lowerhalf
//        let j=totalRows-i+1;
//         spaces= n-j;
//         if(j==1){
//             row += " ".repeat(spaces) + "*";
//         }
//         else{
//             insideSpaces= 2 * j -3;
//             row += " ".repeat(spaces) + "*" + " ".repeat(insideSpaces) + "*";
//         }
//     }
//     console.log(row)
//  }
 
//    *
//   * *
//  *   *
// *     *
//  *   *
//   * *
//    *
let n = 4;
let totalRows = 2 * n - 1;
for (let i = 1; i <= totalRows; i++) {
    let row = "";
    let spaces, insideSpaces;
     if (i <= n) {
        // ----- Upper Half -----
        spaces = n - i;
        // leading spaces
        for (let s = 0; s < spaces; s++) {
            row += " ";
        }
         if (i == 1) {
            row += "*";  // only one star
        } else {
            row += "*";
            insideSpaces = 2 * i - 3;
            for (let sp = 0; sp <insideSpaces;sp++) {
                row += " ";
            }
             row += "*";
        }
    } else {
        // ----- Lower Half -----
        let j = totalRows - i + 1;  // mirror row
        spaces = n - j;
        // leading spaces
        for (let s = 0; s < spaces; s++) {
            row += " ";
        }
        if (j == 1) {
            row += "*";  // only one star
        } else {
            row += "*";
           insideSpaces = 2 * j - 3;
            for (let sp = 0; sp < insideSpaces; sp++) {
                row += " ";
            }
          row += "*";
        }
    }
 console.log(row);
}

// let n=8;
// for(let i=2; i<=n; i++){
//     let Isprime= true;
//     for(let j=2; j*j<=i; j++){
//         if(i%j===0){
//             Isprime=false;
//             break; 
//         }
//     }
//     if(Isprime){
//         console.log(i);
//     }
// }