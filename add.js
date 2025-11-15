// Define the main add function that takes a number as parameter
// Definiere die Hauptfunktion add, die eine Zahl als Parameter nimmt
function add(number) {
  // Create a new inner function that will be returned to allow chaining
  // Erstelle eine neue innere Funktion, die zurückgegeben wird, um Verkettung zu ermöglichen
  function nextNumber(anotherNumber) {
    // Add the two numbers together and recursively call add again with the sum
    // Addiere die beiden Zahlen und rufe add rekursiv mit der Summe auf
    return add(number + anotherNumber);
  }

  // Override valueOf method to return the accumulated number when conversion is needed
  // Überschreibe die valueOf-Methode, um die akkumulierte Zahl zurückzugeben, wenn eine Konvertierung nötig ist
  nextNumber.valueOf = function () {
    // Return the current accumulated value
    // Gib den aktuellen akkumulierten Wert zurück
    return number;
  };

  // Return the function to enable further chaining
  // Gib die Funktion zurück, um weitere Verkettung zu ermöglichen
  return nextNumber;
}

// Test case: add 1 and 2, then convert to number
// Testfall: addiere 1 und 2, dann konvertiere zu einer Zahl
console.log(add(1)(2).valueOf()); // returns 3 / gibt 3 zurück

// Test case: add 1, 2, and 3, then convert to number
// Testfall: addiere 1, 2 und 3, dann konvertiere zu einer Zahl
console.log(add(1)(2)(3).valueOf()); // returns 6 / gibt 6 zurück

// Test case: add 1, 2, 3, and 4, then convert to number
// Testfall: addiere 1, 2, 3 und 4, dann konvertiere zu einer Zahl
console.log(add(1)(2)(3)(4).valueOf()); // returns 10 / gibt 10 zurück

// Test case: add 1, 2, 3, 4, and 5, then convert to number
// Testfall: addiere 1, 2, 3, 4 und 5, dann konvertiere zu einer Zahl
console.log(add(1)(2)(3)(4)(5).valueOf()); // returns 15 / gibt 15 zurück
