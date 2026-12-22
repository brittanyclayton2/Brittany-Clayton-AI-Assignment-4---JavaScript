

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
 
 // Test calls below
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

// Test calls below
console.log(calculateMaximum(82, 74, 98));
console.log(calculateMaximum(105, 109, 274));

//Task 3: Adding Articles 
function addArticle(word) {
    let firstLetter = word.charAt(0).toLowerCase();
    if ("aeiou".includes(firstLetter)) {
        return "an " + word } else {
            return "a " + word }
        }
        
        console.log(addArticle("satsuma"));
           console.log(addArticle("array"));
           
function checkForCharOccurrence(word, character) {
    let count = 0;
    for (let letter of word) {
        if (letter === character) {
            count++;
        }
    }
return count;
}

console.log(checkForCharOccurrence("octatonic", "o"));
console.log(checkForCharOccurrence("refrigerator", "r"));




