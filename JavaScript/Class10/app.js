// var cities = ["Islamabad", "Pindi", "Lahore", "Multan", "Kashmir", "Karachi"];
// var cities = ["islamabad", "pindi", "lahore", "multan", "kashmir", "karachi"];


// var userInp = prompt("Enter your city name: ")


// if (userInp == cities[0]) {
//     document.write("Your city is one of the cleanest cities in Pakistan.")
// } else if (userInp == cities[1]) {
//     document.write("Your city is one of the cleanest cities in Pakistan.")
// } else if (userInp == cities[2]) {
//     document.write("Your city is one of the cleanest cities in Pakistan.")
// }
// else if (userInp == cities[3]) {
//     document.write("Your city is one of the cleanest cities in Pakistan.")
// }
// else if (userInp == cities[4]) {
//     document.write("Your city is one of the cleanest cities in Pakistan.")
// }
// else if (userInp == cities[5]) {
//     document.write("Your city is one of the cleanest cities in Pakistan.")
// } else {
//     document.write("Sorry, we couldn't find your city.")
// }

// var cities = ["islamabad", "pindi", "lahore", "multan", "kashmir", "karachi"];

// var userInp = prompt("Enter your city name: ").toLowerCase()
// var flag = false

// for (var i = 0; i < cities.length; i++) {
//     if (userInp == cities[i]) { // 0, 1, 2, 3, 4, 5
//         flag = true
//         document.write("Your city is one of the cleanest cities in Pakistan.")
//         break
//     }
//     // else {
//     //     document.write("Sorry, we couldn't find your city.")
//     // }
// }

// if (flag == false) {
//     document.write("Sorry, we couldn't find your city.")
// }


var food1 = ["chicken", "mutton", "beef"]
var food2 = ["karhai", "pulao", 'qorma', "bIrYaNi", 'rOLL', 'tIkKa', "kaBaB", "mAnDi"]

// extracting character/parts from string
// Huzaifa    ===> z
// World War 2 ===> War
// to get Character we use charAt() method/function (Builtin in JS)

var word = "Pakistan"

console.log(word.charAt(0))
console.log(word.slice(1))

for (var i = 0; i < food1.length; i++) {
    for (var j = 0; j < food2.length; j++) {
        document.write(food1[i].charAt(0).toUpperCase() + food1[i].slice(1).toLowerCase()  + " " + food2[j].charAt(0).toUpperCase() + food2[j].slice(1).toLowerCase(), "<br>")
    }
}