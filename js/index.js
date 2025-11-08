
// ====================== Question 1 ====================== 

// let num;
// while (true) {
//   num = prompt("ادخل رقم:");

//   num = Number(num);
 
//   if (isNaN(num)) {
//     alert("ده مش رقم، حاول تاني!");
//   } else {
//     break; // رقم صحيح => نخرج من اللوب
//   }
// }

// console.log("الرقم هو:", num);


// ====================== Question 2 ======================

// let num;
// while (true) {
//   num = prompt("ادخل رقم:"); 
//   num = Number(num); 
//   if (isNaN(num)) {
//     alert("ده مش رقم، حاول تاني!");
//   } else {
//     break;  
//   }
// } 
// if (num % 3 === 0 && num % 4 === 0)
//   console.log("Yes");
// else
//   console.log("No");


// ====================== Question 3 ======================

// let num1;
// while (true) {
//   num1 = prompt("1ادخل رقم:");
//   num1 = Number(num1);
//   if (isNaN(num1)) {
//     alert("ده مش رقم، حاول تاني!");
//   } else {
//     break;  
//   }
// }

// let num2;
// while (true) {
//   num2 = prompt("2ادخل رقم:"); 
//   num2 = Number(num2); 
//   if (isNaN(num2)) {
//     alert("ده مش رقم، حاول تاني!");
//   } else {
//     break;  
//   }
// } 
// console.log(num1 > num2 ? num1 : num2);


// ====================== Question 4 ======================

// let num;
// while (true) {
//     num = prompt("ادخل رقم:");
//     num = Number(num);
//     if (isNaN(num)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;  
//     }
// } 
// if (num < 0) console.log("Negative");
// else console.log("Positive");
  
// ====================== Question 5 ======================

// let num1;
// while (true) {
//     num1 = prompt("1ادخل رقم:");
//     num1 = Number(num1);
//     if (isNaN(num1)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }

// let num2;
// while (true) {
//     num2 = prompt("2ادخل رقم:");
//     num2 = Number(num2);
//     if (isNaN(num2)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// } 

// let num3;
// while (true) {   
//     num3 = prompt("3ادخل رقم:");
//     num3 = Number(num3);
//     if (isNaN(num3)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }  
// var max = num1, min = num1;
// if (num2 > max) max = num2;
// if (num3 > max) max = num3;
// if (num2 < min) min = num2;
// if (num3 < min) min = num3;
// console.log("Max element = " + max);
// console.log("Min element = " + min);


// ====================== Question 6 ======================

// let num;
// while (true) {
//     num = prompt("ادخل رقم:");
//     num = Number(num);
//     if (isNaN(num)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }
// if (num % 2 == 0) console.log("Even");
// else console.log("Odd");

// ====================== Question 8 ======================


// var ch = prompt("Enter a character:").toLowerCase();
// if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u")
//     console.log("Vowel");
// else
//     console.log("Consonant");


// ====================== Question 9 ======================
 
// let num;
// while (true) {
//     num = prompt("ادخل رقم:");
//     num = Number(num);
//     if (isNaN(num)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }
// for (var i = 1; i <= num; i++) {
//     console.log(i);
// }
 
// ====================== Question 10 ====================== 

// let num;
// while (true) {
//     num = prompt("ادخل رقم:");
//     num = Number(num);
//     if (isNaN(num)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }

// for (var i = 1; i <= 12; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }

// ====================== Question 11 ====================== 

// let num;
// while (true) {
//     num = prompt("ادخل رقم:");
//     num = Number(num);
//     if (isNaN(num)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }

// for (var i = 1; i <= num; i++) {
//     if (i % 2 == 0)
//         console.log(i);
// }
 
// ====================== Question 12 ======================

// let num1;
// while (true) {
//     num1 = prompt("ادخل الاساس  :");
//     num1 = Number(num1);
//     if (isNaN(num1)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;  
//     }
// }

// let num2;
// while (true) {
//     num2 = prompt("ادخل الاس  :");
//     num2 = Number(num2);
//     if (isNaN(num2)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// } 
// var result = 1;
// for (var i = 1; i <= num2; i++) {
//     result *= num1;
// }
// console.log(result);
 
// ====================== Question 12 Nmber 2 ======================
 
// var total = 0;
// var num = 0;
// for (var i = 1; i <= 5; i++) {
//     while (true) {
//         num = prompt("Enter mark " + i + ":");
//         num = Number(num);
//         if (isNaN(num)) {
//             alert("ده مش رقم، حاول تاني!");
//         } else {
//             total+=num;
//             break;  
//         }
//     }
// }
// var avg = total / 5;
// var perc = (total / 500) * 100;
// console.log("Total = " + total);
// console.log("Average = " + avg);
// console.log("Percentage = " + perc + " %");

// ====================== Question 13 ======================

// let month;
// while (true) {
//     month = prompt("Enter month number (1-12): ");
//     month = Number(month);
//     if (isNaN(month)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;  
//     }
// }

// if (month > 12 || month < 0) console.log("Please Enter Correct Number between 1 and 12 ");
// else {
//     if (month == 2) console.log("28 or 29 days");
//     else if (month == 4 || month == 6 || month == 9 || month == 11)
//         console.log("30 days");
//     else
//         console.log("31 days");
// }
 
// ====================== Question 14 ======================

// var totalMarks = 0;
// var num = 0;
// for (var i = 1; i <= 5; i++) {
//     while (true) {
//         num = prompt("Enter mark " + i + ":");
//         num = Number(num);
//         if (isNaN(num) || num > 100 || num < 0) {
//             alert("ده مش رقم صحيح ، حاول تاني!");
//         } else { 
//                 totalMarks += num;
//             break;
//         }
//     }
// }
// var percentage = (totalMarks / 500) * 100;
// console.log("Percentage = " + percentage + "%");
// if (percentage >= 90) console.log("Grade A");
// else if (percentage >= 80) console.log("Grade B");
// else if (percentage >= 70) console.log("Grade C");
// else if (percentage >= 60) console.log("Grade D");
// else if (percentage >= 40) console.log("Grade E");
// else console.log("Grade F");


// ====================== Question 15 Switch    ======================

// let month;
// while (true) {
//     month = prompt("Enter month number (1-12): ");
//     month = Number(month);
//     if (isNaN(month) || month > 12 || month < 1) {
//         alert("ده مش رقم صحيح ، حاول تاني!");
//     } else {
//         break;  
//     }
// }
// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         console.log("31 days");
//         break;
//     case 4: case 6: case 9: case 11:
//         console.log("30 days");
//         break;
//     case 2:
//         console.log("28 or 29 days");
//         break;
//     default:
//         console.log("Invalid month");
// }
 
// ====================== Question 16 Switch    ======================

// let ch = prompt("Enter a character:").toLowerCase();
// switch (ch) {
//   case 'a': case 'e': case 'i': case 'o': case 'u':
//     console.log("Vowel");
//     break;
//   default:
//     console.log("Consonant");
// }

// ====================== Question 17 Switch    ======================

// let num1;
// while (true) {
//     num1 = prompt("1ادخل رقم:");
//     num1 = Number(num1);
//     if (isNaN(num1)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// }
// let num2;
// while (true) {
//     num2 = prompt("2ادخل رقم:");
//     num2 = Number(num2);
//     if (isNaN(num2)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;  
//     }
// }
// switch (num1 > num2) {
//     case true: console.log(num1); break;
//     case false: console.log(num2); break;
// }

// ====================== Question 18 Switch    ======================

// let num1;
// while (true) {
//     num1 = prompt("1ادخل رقم:");
//     num1 = Number(num1);
//     if (isNaN(num1)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break; 
//     }
// } 
// switch (num1 % 2 === 0) {
//     case true: console.log("Even"); break;
//     default: console.log("Odd");
// }

// ====================== Question 19 Switch    ======================
 
// let num1;
// while (true) {
//     num1 = prompt("1ادخل رقم:");
//     num1 = Number(num1);
//     if (isNaN(num1)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;  
//     }
// } 
// switch (true) {
//   case (num1 > 0): console.log("Positive"); break;
//   case (num1 < 0): console.log("Negative"); break;
//   default: console.log("Zero");
// }

// ====================== Question 20 Switch    ======================
 
// let num1;
// while (true) {
//     num1 = prompt("1️⃣ ادخل رقم:");
//     num1 = Number(num1);
//     if (isNaN(num1)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;
//     }
// }
// let op;
// while (true) {
//     op = prompt("Enter operator (+, -, *, /): ");
//     if (op !== "+" && op !== "-" && op !== "*" && op !== "/") {
//         alert("دي مش علامة صحيحة");
//     } else {
//         break;
//     }
// }
// let num2;
// while (true) {
//     num2 = prompt("2️⃣ ادخل رقم:");
//     num2 = Number(num2);
//     if (isNaN(num2)) {
//         alert("ده مش رقم، حاول تاني!");
//     } else {
//         break;
//     }
// }
// switch (op) {
//     case '+': console.log(num1 + num2); break;
//     case '-': console.log(num1 - num2); break;
//     case '*': console.log(num1 * num2); break;
//     case '/': console.log(num1 / num2); break;
//     default: console.log("Invalid operator");
// }

