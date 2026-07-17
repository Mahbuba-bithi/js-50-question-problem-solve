//1

// let a = 5;
// let b =10;

// a = a+b;
// b= a-b;
// a = a-b;
// console.log(`a=${a}, b=${b}`);


//2
// function isEven(n){
//     return n%2 ===0;
// }
// console.log (isEven(4));
// console.log (isEven(7));


//3

// function largest (a,b,c) {
//     return Math.max(a,b,c);
// }
// console.log((largest(3,7,5)));

//4
// function toFahrenheit (celsius){
//     return(celsius*9/5)=32;
//     console.log(toFahrenheit(o));
//      console.log(toFahrenheit(100));

// }

//5
// function checkSign(n){
//     if (n>0) {
//         return "positive"

//     } else if(n<0){
//         return "negative"
//  } else{
//     return "zero"
// }
// }

// console.log(checkSign(5))
// console.log(checkSign(-8))
// console.log(checkSign(0))



//6
// function reverseString(str){
//     return str.split("").reverse().join("");

// }
// console.log(reverseString(hello));


//7
// function countVowels(str) {
//     let count = 0;
//     const vowels = "aeiouAEIOU";

//     for (let i = 0; i < str.length; i++) {
//         if (vowels.includes(str[i])) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countVowels("hello"));      
// console.log(countVowels("JavaScript")); 

//8 
// function isPalindrome(str){
//     const reverseStr = str.split('').reverse().join('');

// return str === reverseStr;
// }
// console.log(isPalindrome('racecar'))


//9
// function titleCase(str){
//     return str.split(' ')
//     .map(word =>word.charAt(0).toUpperCase()+word.slice(1).toLowerCase())
//     .join(' ')
// }

//     console.log(titleCase('hello world'));


//10
// function count (str,char){
//      return str.split(char).length-1;

// }
// console.log(count ('banana',"a"));

//11
// function sumArray(arr) {
//     return arr.reduce((sum, current) => sum + current, 0);
// }

// console.log(sumArray([1, 2, 3, 4, 5, 6])); 


//12
// function findMax (arr){
//     let max = arr[0];
//     for (let i = 1; i<arr.length; i++){
//         if (arr[i]>max){
//             max= arr[i];
//         }
//     }
//     return max;
// }
// console.log(findMax([3,,4,5,6,7,]))


//13 
// function removeDuplicate(arr){
//     return [...new Set(arr)];

// }
// console.log(removeDuplicate([1,2,2,3,3,4]))


//14
// function flattenArray(arr){
//     return arr.flat();

// }
// console.log (flattenArray([1,[2,3],[4,5]]));

//15
// function chunkArray(arr, size) {
//     let result = [];
//     let index = 0;
    
//     while (index < arr.length) {
//         result.push(arr.slice(index, index + size));
//         index += size;
//     }
    
//     return result;
// }

// console.log(chunkArray([1, 2, 3, 4, 5], 2));

//16
// function countProperties(obj){
//     return Object.keys(obj).length; 
// }

// console.log(countProperties({a:1, b:2, c:3}));


//17
// function mergeObject(obj1, obj2) {
//     return {
//         ...obj1,
//         ...obj2
//     };
// }

// console.log(mergeObject({ a: 1 }, { b: 2 }));


//18
// function fizzBuzz(n) {
//     let result = [];

//     for (let i = 1; i <= n; i++) {

//         if (i % 3 === 0 && i % 5 === 0) {
//             result.push("FizzBuzz");

//         } else if (i % 3 === 0) {
//             result.push("Fizz");

//         } else if (i % 5 === 0) {
//             result.push("Buzz");

//         } else {
//             result.push(i);
//         }
//     }

//     console.log(result.join(", "));
// }

// fizzBuzz(15);


//19
// function invertObject(obj) {
//     return Object.entries(obj).reduce((acc, [key, value]) => {
//         acc[value] = key;
//         return acc;
//     }, {});
// }

// console.log(invertObject({ a: 1, b: 2 }));


//20
function findDuplicateNames(arr) {
  const count = {};
  const duplicates = [];

  for (const person of arr) {
    const name = person.name;

    if (count[name]) {
      count[name]++;
    } else {
      count[name] = 1;
    }
  }

  
  for (const name in count) {
    if (count[name] > 1) {
      duplicates.push(name);
    }
  }

  return duplicates;
}

// Test
const people = [
  { name: "Ali" },
  { name: "Sara" },
  { name: "Ali" }
];

console.log(findDuplicateNames(people));