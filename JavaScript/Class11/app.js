var sentence = "My name is ABC"
// 1st iter:    0, 0 + 4 (4)  sentence.slice(0, 4) ===> My n   === name  ==> false
// 2nd iter:     1, 1 + 4 (5) sentence.slice(1, 5) ===> y na   === name  ==> false
// 3rd iter:      2, 2 + 4 (6)sentence.slice(2, 6) ===>  nam
var toFind = "ABC"
var findLength = toFind.length
var newWord = "Huzaifa"

console.log("findLenght ==>", findLength)
document.write(sentence, "<br>")
document.write(toFind, ", Length ==> ", findLength, "<br>")
for (var i = 0; i < sentence.length; i++) {
    var result = sentence.slice(i, i + findLength) == toFind
    document.write(i + 1 + " iteration: " + sentence.slice(i, i + findLength) + " == " + toFind + " ===> " + result + "<br>")
    if (result) {
        // document.write("found index ==>", i, "<br>")
        // document.write("remaining part ==>", i + findLength, "<br>")
        // document.write(sentence.slice(0, i), "<br>")
        // document.write(sentence.slice(i + findLength))
        var updatedText= sentence.slice(0, i) + newWord +sentence.slice(i + findLength)
        document.write("Before Updatation ==>", sentence, "<br>")
        document.write("After Updatation ===>", updatedText, "<br>")
        break
    }
}