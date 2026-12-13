// // var a = 1
// // var b = 2
// // var x = "1"
// // var y = "2"

// // var g;
// // var h;

// // if (a == x) {
// //     if (b == y) {
// //         g = a
// //     } else {
// //         h = b
// //     }
// // } else {
// //     g = b
// //     h = a
// // }

// // if (a == x || b == y) {
// //     g = a
// //     h = b
// // } else {
// //     g = b
// //     h = a
// // }

// // console.log("g ==>", g)
// // console.log("h ==>", h)



// var student1Name = "ABC1"
// // var student2Name = "ABC2"
// // var student3Name = "ABC3"
// // var student4Name = "ABC4"
// // var student5Name = "ABC5"
// // var student6Name = "ABC6"

var studentsName = ["ABC1", "ABC2", "ABC3", "ABC4"]
// // index ==>           0,      1,       2,      3
// // length ==>          1,       2,      3,      4

// console.log("before addition ==>", studentsName[4])
// console.log("Length ==>", studentsName.length)
// console.log("array ==>", studentsName)


// // studentsName[4] = "User4"
// studentsName.push("Jamsheed Khan")
studentsName.push()


// // console.log(student1Name)
// console.log("After additon", studentsName[4])
// console.log("Length after addition ==>", studentsName.length)
// console.log("array ==>", studentsName)


// console.log("--------------------------------")
// studentsName.pop()
// studentsName.pop()
// studentsName.pop()
// studentsName.pop()
// studentsName.pop()
// console.log("array ==>", studentsName)



// // shift (removes elements from the start)
// var arr1 = [1, 3, 6, 7, 4]
// arr1.shift()
// arr1.shift()
// arr1.shift()

// console.log(arr1)



// arr1.unshift(100, 200, 500)

// console.log(arr1)



// splice
var arr1 = [1, 3, 6, 7, 4]
console.log("before ==>", arr1)
// index ==>0, 1, 2, 3, 4
arr1.splice(1, 0, 100, 200, 500)
// [1, 100, 200, 500, 3, 6, 7, 4]
console.log("after ==>", arr1)


// arr1.splice(2, 3);

arr1.splice(-2, 1)
// [1, 100, 200, 500, 3, 6, 4]

// agar -negative index diya jae, tu array ke last se element target hoga





console.log("after after ==>", arr1)

// slice
// [1, 100, 200, 500, 3, 6, 4]
// [0, 1,    2,   3,  4, 5, 6]
// console.log(arr1.slice(1, 4))

//   [500, 3]
// console.log(arr1.slice(3, 5))


// [1, 100, 200, 500, 3, 6, 4]
// [0, 1,    2,   3,  4, 5, 6]   <===  index
// [1, 100, 200]
// console.log(arr1.slice(0, 3))



// push
// pop
// shift
// unshift
// splice
// slice