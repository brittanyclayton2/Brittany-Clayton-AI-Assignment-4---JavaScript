/*
Brittany Clayton 
AI Apprenticeship bi-weekly assignment 4 - JavaScript Function Practice 
This file contains four commonly-used JavaScript functions. Two are mathematical while the others use string methods. 
*/
/Task 1: Math.min/      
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
console.log(calculateMinimum(15, 35, 49));
console.log(calculateMinimum(44, 41, 35));
/task 2: math.max/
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

console.log(calculateMaximum(82, 74, 98));

/Task 3: addArticle (single English words)/ 
function addArticle(word) {
    let firstLetter = word.charAt(0).toLowerCase();
    if ("aeiou".includes(firstLetter)) {
        return "an " + word } else {
            return "a " + word }
        }
        console.log(addArticle("satsuma"));
           console.log(addArticle("array"));

           /Task 4: checkForCharOccurrence/
function checkForCharOccurrence (word, character) {
    let count = 0;
    for (let letter of word) { 
if (letter === character) {
    count ++ ; 
}
    }
    return count;
}
 console.log(checkForCharOccurrence ("refrigerator", "r"));
 console.log(checkForCharOccurrence ("octatonic", "o"));


        




