//chapeter=11and=12
//question-1
var char = prompt("Enter a single character (number or letter)");
var code = char.charCodeAt(0);

if (code >= 48 && code <= 57) {
  alert("Input is a number");
} else if (code >= 65 && code <= 90) {
  alert("Input is an uppercase letter");
} else if (code >= 97 && code <= 122) {
  alert("Input is a lowercase letter");
} else {
  alert("Input is another character or symbol");
}

//question-2
var num1 = +prompt("Enter first integer");
var num2 = +prompt("Enter second integer");

if (num1 > num2) {
  alert(num1 + " is larger than " + num2);
} else if (num2 > num1) {
  alert(num2 + " is larger than " + num1);
} else {
  alert("Both integers are equal");
}

//question-3
var number = +prompt("Enter a number");

if (number > 0) {
  alert("The number is positive");
} else if (number < 0) {
  alert("The number is negative");
} else {
  alert("The number is zero");
}

//question-4
var letter = prompt("Enter a single alphabet letter");

if (
  letter === "a" ||
  letter === "e" ||
  letter === "i" ||
  letter === "o" ||
  letter === "u" ||
  letter === "A" ||
  letter === "E" ||
  letter === "I" ||
  letter === "O" ||
  letter === "U"
) {
  alert(true);
} else {
  alert(false);
}
//question-5
var correctPassword = "secretPassword123";
var userPassword = prompt("Please enter your password");

if (userPassword === "") {
  alert("Please enter your password");
} else if (userPassword === correctPassword) {
  alert("Correct! The password you entered matches the original password");
} else {
  alert("Incorrect password");
}

// question-6
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

//question-7
// Question 7
var time = +prompt("Enter time in 24-hour clock format (e.g., 1900 for 7pm)");

if (time >= 0 && time < 1200) {
  alert("Good morning!");
} else if (time >= 1200 && time < 1700) {
  alert("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
  alert("Good evening!");
} else if (time >= 2100 && time <= 2359) {
  alert("Good night!");
} else {
  alert("Invalid time format");
}
