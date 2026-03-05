// Savon Dugger
// ITMD 441-01 Undergraduate Student

// Exercise 1
function minMaxAverage(numbers) {
    if (numbers.length === 0) {
        console.log("Total Numbers: 0, Min Value: N/A, Max Value: N/A, Average: N/A");
        return;
    }
    let total = numbers.length;
    let min = Math.min(...numbers);
    let max = Math.max(...numbers);
    let sum = numbers.reduce((acc, num) => acc + num, 0);
    let average = sum / total;
    console.log(`Total Numbers: ${total}, Min Value: ${min}, Max Value: ${max}, Average: ${average}`);
}

// Test cases for Exercise 1
minMaxAverage([2, 5, 23, 6, 9, 4, 30, 1]);
minMaxAverage([1, 5, 3, 5, 10, 12, 8, 6]);
minMaxAverage([10, 20, 30]);

// Exercise 2
function countVowels(str) {
    let vowels = 'aeiouAEIOU';
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

// Test cases for Exercise 2
console.log(`Winter: ${countVowels("Winter")} vowels`);
console.log(`Hello: ${countVowels("Hello")} vowels`);
console.log(`JavaScript: ${countVowels("JavaScript")} vowels`);

// Exercise 3
function sortNumbers(arr) {
    return arr.slice().sort((a, b) => a - b);
}

// Test cases for Exercise 3
let arr1 = [9, 4, 6, 2];
console.log(`Original Array: [${arr1.join(', ')}] Sorted Array: [${sortNumbers(arr1).join(', ')}]`);
let arr2 = [3, 1, 4, 1, 5];
console.log(`Original Array: [${arr2.join(', ')}] Sorted Array: [${sortNumbers(arr2).join(', ')}]`);
let arr3 = [10, 5, 8, 2, 7];
console.log(`Original Array: [${arr3.join(', ')}] Sorted Array: [${sortNumbers(arr3).join(', ')}]`);

// Exercise 4
function celsiusToFahrenheit(celsius) {
    let fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit.toFixed(1);
}

// Test cases for Exercise 4
console.log(`${30.0} Celsius = ${celsiusToFahrenheit(30)} Fahrenheit`);
console.log(`${0.0} Celsius = ${celsiusToFahrenheit(0)} Fahrenheit`);
console.log(`${100.0} Celsius = ${celsiusToFahrenheit(100)} Fahrenheit`);
