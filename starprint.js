// let n=10
// str="  "
// for(let i=1; i<=n; i++){
//     if(i%2==0){
//       str= str+i+ ","
//     }
// }
// console.log(str)


//let r=3
// for(let r=1; r<=3; r++){
//     let str= "";
//     for(let i=1; i<=r; i++){
//         str= str+"*"
//     }
//     console.log(str)
// }


// let x=1
// for(let r=1; r<=3; r++){
//     let str= "";
//     for(let i=1; i<=x; i++){
//         str= str+"*"
//     }
//     console.log(str)
//     x= x+2
// }

// daimond print  
//    *
//  * * * 
//* * * * *
//  * * *
//    *

// let n=5;
// for(let i=1; i<=n; i++){
//     let  line= " ";
//     if(i%2==1){
//        for(let j=n; j>i; j--){
//         line += " ";  
//        }
//        for(let k=1; k<=i; k++){
//         line= line + "* "
//        }
//     }
//        console.log(line)
//     }
    
// }
// for (let i = n - 1; i >= 1; i--) {
//     let line = " ";
//     if (i % 2 == 1) {  // odd rows only
//         for (let j = n; j > i; j--) {
//             line = line + " ";
//         }
//         for (let k = 1; k <= i; k++) {
//             line = line + "* ";
//         }
//         console.log(line);
//     }
//  }


// *****
// *****
// *****
// let n=3;
// for(let i=1 ;i<=3;i++ ){
//     str= "";
//     for(let j=1; j<=5; j++){
//         str= str + "*"
//     }
//     console.log(str)
// }

let n=4;
let totalrows= 2 * n-1;
for(let i=1; i<=totalrows; i++){
   let row="";
   let space, insideSpace;
   if(i<=n){
      let space= n-i;
      for(let j=0; j<space; j++){
         row += " ";
      }
      if(i==1){
         row += "*";
      } else{
         row += "*";
         insideSpace= 2 * i -3;
         for(let k=0; k<insideSpace; k++){
            row +=" ";
         }
         row +="*";
      }
   }
   else{
      let half = totalrows -i + 1;
      space= n-half;
      for(let i=0; i<space; i++){
         row += " ";
      }if(half==1){
         row +="*";
      }else{
         row +="*";
         insideSpace = 2 * half-3;
         for(let j=0; j<insideSpace; j++){
            row +=" ";
         }
         row +="*";
      }
   }
   console.log(row)
}



