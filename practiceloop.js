                                                //q1==>

// let n=4;
// for(let i=1; i<=n; i++){
//   str ="";
//   for(let j=1; j<=5; j++){
//     str= str + "*"
//   }
//   console.log(str)
// }
                                            //==>>>>>>>>>>q2
// let n=5;
// for(let i=1; i<=n; i++){
//   str= "";
//   for(let j=1; j<=i; j++){
//     str= str + "*"
//   }
//   console.log(str)
// }
                                           //=====>q3
// let n= 5;
// for(let i=1; i<=n; i++){
//   digit= "";
//   for(let j=1; j<=i; j++){
//     digit = digit + j
// }
//     console.log(digit);
//   }
                                    
                                           //=====>q4   

//   let n=5;
// for(let i=1; i<=n; i++){
//   digit= "";
//   for(let j=1; j<=i; j++){
//     digit= digit + i
    
//   }
//   console.log(digit)
// }
                                        
                                            //====>q5

// 1
// 2 3 
// 4 5 6 
// 7 8 9 10 
// 11 12 13 14 15

// let n=1;
// for(let i=1; i<=5; i++){
//   digit="";
//   for(let j=1;j<=i; j++){
//     digit= digit + n + " " ;
//     n++
//     }
//  console.log(digit)
 
// }

// function digit(n){
  
//   for(let i=1; i<=5; i++){
//     let line= "";
//     for(let j=1; j<=i; j++){
//       line = line + n + " "
//       n++
//     }
//     console.log(line)
//   }
// }
// digit(5)

                                         //======>q6


let n=1;
for(let i=1; i<=6; i++){
  if(i%2==0){
    n=0;
  } else{
    n=1
  }
  let str="";
  for(let col=1; col<=i; col++){
    str= str + n 
    if(n==0){
      n=1;
    } else if (n==1){
      n=0;
    }
  }
  console.log(str)
}
                                  //=====>q7
// let n=1
// for(let lines=1; lines<=5; lines++){
 
//   str="";
  
//   for(let col=1;col<=lines;col++){                  
//     str= str + n;
//     n++
//     if(n==4){
//       n=1
//     }
  
//   }
//   console.log(str)
// }

// function digitCount(n) {
//   for (let i = 1; i <= n; i++) {
//     let line = "";
//     let count = 1;
//     for (let j = 1; j <= i; j++) {
//       line += count;
//       count++;
//     }
//     console.log(line);
//   }
// }
// digitCount(5)

                              //==========>q8
// let n= 5;
// for(let i=n; i>=1; i--){
//   digit= "";
//   for(let j=5; j>=i; j--){
//     digit = digit + j +' '
// }
//     console.log(digit);
//   }

                              //q======>9
// 5
// 4 5
// 3 4 5
// 2 3 4 5
// 1 2 3 4 5  

// let n=5;
// for(let lines=5; lines>=1; lines--){
//   str="";
//   for(let col=lines; col<=5; col++){
//     str= str + col + ' '
    
//   }
//   console.log(str)
// }

                                        //q========>10

//     1
//    12
//   123
//  1234
// 12345    

// let n=5;
// let numberOfspace= 4;
// for(let lines=1; lines<=n; lines++){
//   let space= "";
//   for(let j=1;j<=numberOfspace; j++){
//     space= space + " "
//   }
//   numberOfspace--
//   let str="";
//   for(let col=1; col<=lines; col++){
//     str= str + col 
//   }
//   console.log(space + str)
// }

                                     //q========>11

//    *
//   ***
//  *****
// *******
//*********

// let n=5;
// for(let line=1;line<=n;line++){
//     let space=""
//     for(let i=1; i<=n-line;i++){
//         space= space + " "
//     }
//     let star="";
//     for(let col=1; col<=2*line-1; col++){
//         star= star + "*"
//     }
//     console.log(space + star)
//}

                                        


                                        //q=============>12
//     2
//    24
//   246
//  2468
// 246810

// let n=5;
// for(let i=1; i<=5;i++){
//   let space= "";
//   for(let j=1; j<=n-i; j++){
//     space += " ";
//   }
//   star="";
//   for(let k=1;k<= i;k++){
//     star += k*2
    
//   }
//   console.log(space + star)
// }
                                            // q=====>13
// * * * *
// *     *
// *     *
// * * * *

// let n=4;
// for(let i=1; i<=n; i++){
//   str="";
//   for(let j=1;j<=n; j++){
//     if(i===1 || i===n || j===1 || j===n){
//       str = str + "* "
//     }
//     else{
//       str += "  ";
//     }
//   }
//   console.log(str)
// }

                                           // q====>14
//     *
//    ***
//   *****
//  *******
// *********
//  *******
//   *****
//    ***
//     *

// let n=5;
// for(let i=1; i<=n; i++){
//   let line= "";
//   for(let j=1; j<=n-i; j++){
//     line +=" ";
//     }
//     for(let k=1; k<=2*i-1;k++){
//       line +="*"
//     }
//     console.log(line)
// }
// for(let s= n-1; s>=1; s--){
//   let line="";
//   for(let j=1; j<=n-s; j++){
//     line +=" ";
//   }
//   for(let k=1; k<=2*s-1; k++ ){
//     line +="*"
//   }

//   console.log(line)
// }

// function countFreqDigit(n, d) {
//   let count = 0;

//   for (let i = 1; i <= n; i++) {
//     let num = i;

//     while (num > 0) {
//       let digit = num % 10; // last digit nikalo
//       if (digit === d) {
//         count++;
//       }
//       num = Math.floor(num / 10); // last digit hatao
//     }
//   }

//   console.log(count(1113411, 1));
//   return count;
// }
