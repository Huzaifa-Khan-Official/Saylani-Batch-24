// find two number

// var num1 = +prompt("Enter 1st number: ")
// var num2 = +prompt("Enter 2nd number: ")

// if (num1 == num2) {
//     document.write(num1 + " is equal to  Num: " + num2)
// } else if (num1 > num2) {
//     document.write(num1 + " is greater than Num: " + num2)
// } else {
//     document.write(num2 + " is greater than Num: " + num1)
// }


// value is positive, negative, zero?

// var num1 = +prompt("Enter your number: ")

// if (num1 == 0) {
//     document.write(num1 + ' is zero value.')
// } else if (num1 > 0) {
//     document.write(num1 + " Is a positive value.")
// } else {
//     document.write(num1 + " is a negative value.")
// }


// find odd/even number

// var num1 = +prompt("Enter your number: ")

// if ( num1 % 2 == 0) {
//     document.write(num1 + " is an even number.")
// } else {
//     document.write(num1 + " is an odd number.")
// }




// allocate students grade (A, B, C, D, E, F)

var obtainedMarks = 450 // initialization me hum variable me koi na koi value insert karte hain
var totalMarks = 550
var percentage = (obtainedMarks / totalMarks * 100).toFixed(2)
var grade; // declare value ko banadena hota hai
// declare ki by default value undefinied hoti hai
// TDZ (Temporal Dead Zone) me aage kaam aaega

if (percentage >= 80 && percentage <= 100) { // 80.00 - 100.00
    grade = "A+"
} else if (percentage >= 70 && percentage < 80) { // 70.00 - 79.99
    grade = "B"
} else if (percentage >= 60 && percentage < 70) { // 60.00 - 69.99
    grade = "C"
} else if (percentage >= 50 && percentage < 60) { // 50.00 - 59.99
    grade = "D"
} else if (percentage >= 40 && percentage < 50) { // 40.00 - 49.99
    grade = "E"
} else if (percentage < 40 && percentage >= 0) { // 39.99 - 0.00
    grade = "F"
}

if (grade == undefined) {
    document.write("Inavalid Percentage")
} else {
    document.write("percentage: " + percentage)
    document.write("<br>Grade: " + grade)
}
