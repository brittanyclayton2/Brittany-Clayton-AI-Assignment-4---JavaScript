/*Brittany Clayton 
Assignment 4: Practice JavaScript Functions
This file contains four different functions using JavaScript. Note: There are two pairs of functions: one pair deals with numerical variables and the other pair deals with text strings. These functions are some of the most commonly-used functions in JavaScript. Note: Each function presents two different test calls. 
Note: This file was tested repeatedly using command prompt to ensure that the four functions ran correctly. 
*/ 

// Task 1: Calculating the minimum of three numbers
function calculateMinimum(a, b, c) {
    let minimum = a;
    if (b < minimum) { 
        minimum = b;
} 
  if (c < minimum) {
    minimum = c;
} 
return minimum;
 }
 
 // Test cases for the validity of this function
console.log(calculateMinimum(15, 35, 49));
console.log(calculateMinimum(44, 41, 35));

//Task 2: Calculating the maximum of three numbers: calculateMaximum
function calculateMaximum(a, b, c) {
    let maximum = a;
    if (b > maximum) {
  maximum = b;
}
if (c > maximum) {
    maximum = c;
}
return maximum ; 
}

// Test cases for the validity of this function
console.log(calculateMaximum(82, 74, 98));
console.log(calculateMaximum(105, 109, 274));

//Task 3: Adding Articles 
function addArticle(word) {
    let firstLetter = word.charAt(0).toLowerCase();
    if ("aeiou".includes(firstLetter)) {
        return "an " + word } else {
            return "a " + word }
        }
        //Test cases for the validity of this function
        console.log(addArticle("satsuma"));
           console.log(addArticle("array"));
           //Task 4: Character occurrence check (number of times a character appears in a string) 
function checkForCharOccurrence(word, character) {
    let count = 0;
    for (let letter of word) {
        if (letter === character) {
            count++;
        }
    }
return count;
}
//Test cases for the validity of this function 
console.log(checkForCharOccurrence("octatonic", "o"));
console.log(checkForCharOccurrence("refrigerator", "r"));

/*
I used chatgpt to learn about the difference between returning and displaying a value in a function. 
Note: before doing this, I thought that returning and displaying a value were the same thing. I learned that returning a value means that you send back the information to the part of the program from which the function was called. 
Displaying a value means that you are actually showing the value to users on the screen.  
Just for my own knowledge, I also used AI to research the most commonly-used JavaScript functions around text strings. For the "adding articles" section of the assignment, I found that the "CharAt" method is the most effective and most efficient. 
*/
