//****************************************loop with array********************************************

// let fruits= ["Mango","Banana","Apple","Orange","Litchi","Graps"]
// // for(i=0; i<fruits.length; i++){
// //     console.log(i, fruits[i]);
// // }

 //***************************************Reverse print**********************************************
// for(i=fruits.length-1; i>=0; i--){
//     console.log(i, fruits[i]);
// }

//*****************************************Loops with nested array***********************************/

// let person=[
//     ["Sachiv","Rinki","Vikash","Pradhan"],
//     ["Mohit","Ritik","Pankaj","Vishanu"]
// ]

// for(let i=0; i<person.length;i++){
//     console.log( `list of the person #${i+1}` )
//     for(let j=0; j< person[i].length; j++){
//         console.log(person[i][j]);
//     }
// }

//****************For of Loop for acces the array element of collection of items ******************/

// let fruits= ["Mango","Banana","Apple","Orange","Litchi","Graps"]
// for (fruits of fruits){
//       console.log(fruits);
// }

// for (char of "Mohit singh Gangu"){
//     console.log(char);
// }


//*********************************range of prime number code******************************/
// function isPrime(n) {
//   let primes = '';
//   for (let i = 2; i <= n; i++) {
//     let prime = true;

//     for (let j = 2; j <=Math.sqrt(i); j++) {
//       if (i % j === 0) {
//         prime = false;
//         break;
//       }
//     }

//     if (prime) {
//       console.log (i)
//     }
//   }
//    return primes
// }
// console.log(isPrime(20))
//*************************************8print right angle triangle */
// let n=3
//   for(let i=1; i<=n; i++){
//     let str= "";
//     for(let j=1; j<=i; j++){
//       str += "*";
//     }
//     console.log(str)
//   }

//*************************************pattern**************************************//

// let n= 5;
// console.log("* ".repeat(n));
// for(let i=0; i<n; i++){
//   console.log("*");
// }


//* * * * * 
//*       *
//*       *
//*       * 
//* * * * * 


// let n= 5;
// for(let i=0; i<n; i++){
//   row= "";
//   for(let j=0; j<n; j++){
//     row += " * "
//   }
//   console.log(row);
// }


// hollow square//
// let n=5;
// for (let i=0; i<n; i++){
//   let row= "";
//   for(let j=0; j<n; j++){
//     // first row and last row * present and then only *first column and last column//
//     if(i===0||i===n-1||j===0|| j===n-1){
//       row += " * ";
//     } else {
//       row += "   ";
//     }
//   }
//   console.log(row);
// }


// function sumArray2(arr){
//   if(arr.length===0) return 0;
//   if(arr.length===1) return arr[0];
//   return arr[0] + sumArray2(arr.slice(1));
// }

// console.log(sumArray2([1, 2, 3, 4, 5]))

// function sumArray1(arr){
//   let sum=0;
//   for(let i=0; i<arr.lenght; i++){
//     sum +=arr[i] ;

//   }
//   return sum;
// }
// console.log(sumArray1([1]))

// let n=6;
// for(let i=1; i<=n; i++){
//   let str ="";
//   for(let j=1; j<=n-i; j++){
//     str += " 0 ";
//   }
//   for(let k=1; k<=i; k++){
//      str += " # "; 
//   }
//   console.log(str)
// }

// let n = 6;
// for (let i = 1; i <= n; i++) {
//   let str = "";

//   // Add spaces first
//   for (let j = 1; j <= n - i; j++) {
//     str += " ";
//   }


//   // Add hashes
//   for (let k = 1; k <= i; k++) {
//     str += "#";
//   }

//   console.log(str);

// }

// a=5;
// console.log(a++);   // z= a++ >= z=a=5, a=a+1=6
// console.log(++a);  // y=++a => a=a+1=7; y=a=7

// for(let i=5; i>=1; i=i-1){
//   console.log(i);
// // }

// let n=5;
// for(let i=1; i<=n; i++){
//   row= "";
//   for(let j=1; j<= n-i; j++){
//     row += "";
//   }
//   for(let k=1; k<=i; k++){
//     row +='* '
//   }
//   console.log(row.trimEnd());
// }
// for(let i = 1; i <= n; i++) {
//     let row = "";

//     // Print spaces
//     for(let j = 1; j <= n-i; j++) {
//       row += " ";
//     }

//     // Print stars
//     for(let k = 1; k <=i; k++) {
//       row += '* ';
//     }
//       console.log(row.trimEnd());
//   }

// print diamond 
//let n=5
	// for(let i=1; i<=n; i++){
	// 		let space= "".repeat(n-i);
	// 		let stars= " * ".repeat(2*i-1)
	// 		console.log(space+stars)
	// 	}
	// 	for(let i=n-1; i>=1; i--){
	// 		let space= "".repeat(n-i);
	// 		let stars= "*".repeat(2*i-1)
	// 		console.log(space+stars);
	// 	}

  

// Upper + Middle
// for (let i = 1; i <= n; i++) {
//     let spaces = " ".repeat(n - i);
//     let stars = "*".repeat(2 * i - 1);
//     console.log(spaces + stars);
// }

// // Lower
// for (let i = n - 1; i >= 1; i--) {
//     let spaces = " ".repeat(n - i);
//     let stars = "*".repeat(2 * i - 1);
//     console.log(spaces + stars);
// }

 // Factor of the number

//  let n=50;
//  for(let i=1; i<=n; i++){
// 	if(n%i==0){
// 		console.log(i)
// 	}
//  }

// q1=> check a number is prime or not

// let n= 15;
// let count=0;
// for(let i=2; i<=n; i++){
// if(n%i==0){
// 	count++
	
// }
// }
// if(count==2){
// 	console.log("number is prime")
// 	}
// 	else{
// 		console.log("number is not prime")
// 	}
 

// q2: Take two numbers find all common factors
// let a=30;
// let b=30;
// for(let i=1;i<=a && b; i++){
//   if(a%i==0 && b%i==0){
// 	console.log(i)
//   }
// }



// Q3: Find HCf of two numbers (Highest common factor)

// let a= 3;
// let b=15

// for(let i=a; i>=1; i--){
// 	if(a%i==0 && b%i==0){
// 		console.log(i);
// 		break;
// 	}
// }

// Q4: Print all first 10 multiple of a number .

// let n=2;
// for(let i=1; i<=10; i++){
// 	let multi= n*i;
// 	console.log(multi);
// }

// Q5: Print first 5 common multiple of a and b.

// let a=2;
// let b= 3;
// let count=0;
// for(let i=1; i<=Math.max(a,b); i++){
//  let multi= a*i;
//  if(a%i==0 && b%i==0){
// 	console.log(multi);
// 	count++
//  }
//  if(count==5){
// 	break;
//  }
// }
    
		
	
// }
// let p=2;
// let q= 3;
// let count=0
// for(let i=1; i<=Math.max(p,q); i++){
// 	if(p%i==0 && q%i==0){
// 		count++;
// 		console.log(i)
// 	}
// 	if(count==5){
// 		break;
// 	}
// }




// Q6: Find LCM of two numbers (Lowest common multiple)

let a= 10;
let b= 20;
for(let i=1; i<=b; i++){
	if(a%i==0 && b%i==0)
}




