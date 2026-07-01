
// Q1. Greeting Function Create a function that takes a person’s name and prints a welcome
// message.

// function greet(name){
//     console.log("Welcome:", name)
// }
// greet("kfu")



// Q2. Add Two Numbers Write a function expression that takes two numbers and returns their sum.

// let add = function(a,b){
//     return a+b
// }
// console.log(add(20,30))


// let add = function (a, b) {
//     console.log("a =", a)
//     console.log("b=", b)
//     console.log("total =",a + b)
// }
// add(20, 30)



// Q3. Square of a Number Write an arrow function that returns the square of a given number.

// let square = (num) => {
//     return num*num
// }
// console.log("square =",square(25));


// Q4. Even or Odd Write a function that checks if a number is even or odd and prints the result.

// let check_evenodd = (a) =>{
//     if (a % 2 == 0) {
//         console.log(a,"is even number");
//     }
//     else{
//         console.log(a,"is odd number");
//     }
// }
// check_evenodd(25)


// Q5. Find Maximum Write an arrow function that takes two numbers and returns the larger one.

// let check_large = (a,b) => {
//     if(a >= b) {
//         return a;
//     }
//     else if (b >= a) {
//         return b;
//     }
// }
// console.log(check_large(78,65),"is maximum")


// Q6. Voting Eligibility Write a program that checks if a person’s age is 18 or above and prints if they
// can vote.

// let age = 15;

// if(age >= 18){
//     console.log("you are eligible")
// }
// else{
//     console.log("you are not eligible")
// }


// use arrow function

// let age = (a) =>{
//     if( a >= 18){
//         console.log("you are eligibl");
//     }
//     else{
//         console.log("you are not eligible");
//     }

// }

// age(17)


// Q7. Positive or Negative Write a program that checks if a number is positive or negative and prints
// the result.

// let check = (num) => {
//     if(num > 0){
//         console.log(num,"is positive")
//     }
//     else if (num < 0) {
//         console.log(num,"is negative")
//     }
//     else{
//         console.log(num, "is zero")
//     }
// }
// check(0)


// Q8. Grade Calculator Write a program that prints grades based on marks: - 90+ fi A - 75–89 fi B 
// 50–74 fi C - Below 50 fi Fail

// let check_grade = (num) => {
//     if (num >= 90){
//         console.log(num,"Grade A");
//     }
//     else if (num >= 75 && num <=89){
//         console.log(num,"Grade B");
//     }
//     else if (num >= 50 && num <= 74){
//         console.log(num,"Grade C")
//     }
//     else{
//         console.log(num,"Fail");
//     }

// }
// check_grade(69)



// Q9. Login System Write a function that checks if username = "admin" and password = "1234". If
// correct fi print "Login Successful", otherwise "Invalid credentials".

// let check = (username,password) => {
//     if(username == "admin" && password == "1234"){
//         console.log("Login successful");
//     }
//     else{
//         console.log("Invalid credentials");
//     }

// }

// // check("admin","1234")
// check("hello","12452")


// Q10. Day of the Week Write an arrow function that takes a number (1–7) and returns the day name
// (1 = Monday, … 7 = Sunday)

// let weak = (num) => {
//     if (num == 1){
//         return "Monday";
//     }
//     else if (num == 2){
//         return "Tuesday";
//     }
//     else if (num == 3){
//         return "Wednesday";
//     }
//     else if (num == 4){
//         return "Thursday";
//     }
//     else if (num == 5){
//         return "Friday";
//     }
//     else if (num == 6){
//         return "Saturday";
//     }
//     else if (num == 7){
//         return "Sunday";
//     }
//     else{
//         return "Indvalid day number";
//     }
// }
// console.log(weak(5))





