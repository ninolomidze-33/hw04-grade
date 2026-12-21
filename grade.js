// grade.js - grase for score from 0 
const score = 100;
let grade;

if (score >= 91)  {
      grade = "A";
}
else if (score >= 81)  {
    grade = "B";
} else if (score >= 71)  {
    grade = "C";
} else if (score >= 61)  {
    grade = "D";
} else if (score >= 51)  {
    grade = "E";
} else  {
    grade = "F";
}    
const status = score >= 51 ?  "passed" :  "not passed";
console.log("Grade:", grade);
console.log("Status:", status);
switch  (grade)  {
    case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Very good!");
    break;
  case "C":
    console.log("Good!");
    break;
  case "D":
    console.log("Satisfactory.");
    break;
  case "E":
    console.log("Just passed.");
    break;
  case "F":
    console.log("Try again.");
    break;
  default:
    console.log("Unknown grade.");
 }
    