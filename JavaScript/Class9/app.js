// for loop
// starting number
// ending number
// increment/decrement

// for (var i = 0; i < array.length; i++) {
//     const element = array[i];
    
// }




// for (var i = 0; i < 10; i++) {
    // document.write(i++  + ": My Paragraph", "<br>")
    // i++   ==>  i = i + 1
    // document.write(1 + i  + ": My Paragraph", "<br>")
//     document.write(i + 2  + ": My Paragraph", "<br>")
// }


// for (var i = 1; i < 11; i++) {
//     // document.write(i++  + ": My Paragraph", "<br>")
//     document.write(i  + ": My Paragraph", "<br>")
// }


for (var i = 0; i < 10; i++) {
    var num = i + 1;
    if (num % 2 == 0) {
        document.write(i + 1 + ") Even", "<br>")
    } else {
        document.write(i + 1 + ") Odd", "<br>")
    }

    // document.write(i + 1)
}




for (var i = 1; i < 6; i++) {
    // document.write("*" * i, "<br>")
    for (var j = 0; j < i; j++) {
        document.write("*")
    }
    document.write("<br>")
}


for (var i = 6; i > 0; i--) {
    // document.write("*" * i, "<br>")
    for (var j = i; j > 0; j--) {
        document.write("*")
    }
    document.write("<br>")
}
