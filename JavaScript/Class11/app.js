var sentence = "My name is ABC"
// 1st iter:    0, 0 + 4 (4)  sentence.slice(0, 4) ===> My n   === name  ==> false
// 2nd iter:     1, 1 + 4 (5) sentence.slice(1, 5) ===> y na   === name  ==> false
// 3rd iter:      2, 2 + 4 (6)sentence.slice(2, 6) ===>  nam
var toFind = "name"
var findLength = toFind.length

console.log("findLenght ==>", findLength)
document.write(sentence, "<br>")
document.write(toFind, ", Length ==> ", findLength, "<br>")
for (var i = 0; i < sentence.length; i++) {
    var result = sentence.slice(i, i + findLength) == toFind
    document.write(i + 1 + " iteration: " + sentence.slice(i, i + findLength) + " == " + toFind + " ===> " + result + "<br>")
    if (result) {
        break
    }
}