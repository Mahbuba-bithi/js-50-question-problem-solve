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
// function findDuplicateNames(arr) {
//   const count = {};
//   const duplicates = [];

//   for (const person of arr) {
//     const name = person.name;

//     if (count[name]) {
//       count[name]++;
//     } else {
//       count[name] = 1;
//     }
//   }

  
//   for (const name in count) {
//     if (count[name] > 1) {
//       duplicates.push(name);
//     }
//   }

//   return duplicates;
// }

// // Test
// const people = [
//   { name: "Ali" },
//   { name: "Sara" },
//   { name: "Ali" }
// ];

// console.log(findDuplicateNames(people));


//25
// function memoize(fn) {
//   const cache = {};

//   return function (num) {
//     if (cache[num] !== undefined) {
//       console.log("From Cache");
//       return cache[num];
//     }

//     console.log("Computed");

//     const result = fn(num);
//     cache[num] = result;

//     return result;
//   };
// }

// // Example
// const memoAdd = memoize(n => n + 10);

// console.log(memoAdd(5)); // Computed -> 15
// console.log(memoAdd(5)); // From Cache -> 15
// console.log(memoAdd(8)); // Computed -> 18
// console.log(memoAdd(8)); // From Cache -> 18

//21
// function sayHello(n){
//   if (n===0){
//     return ;
//   }
//   console.log('hello')
//   sayHello(n-1)

// }
// sayHello(3);

//22
// function fibonacci(n) {
//     if (n === 0) return 0;
//     if (n === 1) return 1;

//     let first = 0;
//     let second = 1;

//     for (let i = 2; i <= n; i++) {
//         let next = first + second;
//         first = second;
//         second = next;
//     }

//     return second;
// }

// console.log(fibonacci(6)); 

//23
// function makeCounter() {
//     let count = 0;  // private variable

//     return {
//         increment: function () {
//             count++;
//         },

//         decrement: function () {
//             count--;
//         },

//         getCount: function () {
//             return count;
//         }
//     };
// }


// const c = makeCounter();

// c.increment();
// c.increment();

// console.log(c.getCount()); // 2

// c.decrement();

// console.log(c.getCount()); // 1


//24
// function curry(fn) {
//     return function(a) {
//         return function(b) {
//             return fn(a, b);
//         };
//     };
// }


// const add = curry((a, b) => a + b);

// console.log(add(2)(3)); 

//25
// function memoize(fn) {
//     let cache = {};  // result store করার জন্য

//     return function(n) {

//         if (cache[n]) {
//             return cache[n]; // cache এ থাকলে return
//         }

//         let result = fn(n); // নতুন হলে calculate

//         cache[n] = result; // cache এ save

//         return result;
//     };
// }


// const memoAdd = memoize(n => n + 10);

// console.log(memoAdd(5)); // 15 (computed)
// console.log(memoAdd(5)); // 15 (from cache)

//ES6+

//26
// const user = {
//     firstName: "Sara",
//     lastName: "Khan",
//     age: 25
// };


// const { firstName: name, lastName, age } = user;


// console.log(name);        
// console.log(lastName);                           
// console.log(age);



//27
// function mergeArrays(...arrays) {
//     return [].concat(...arrays);
// }


// console.log(mergeArrays([1, 2], [3, 4], [5]));


//28
// function delay(ms) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve();
//         }, ms);
//     });
// }


// delay(1000)
//     .then(() => {
//         console.log("1 sec");
//         return delay(2000);
//     })
//     .then(() => {
//         console.log("3 sec total");
//     });


//29
// async function getUserData(id) {
//     const user = await new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({
//                 id: id,
//                 name: "Test User"
//             });
//         }, 500);
//     });

//     return user;
// }


// getUserData(1).then((data) => {
//     console.log(data);
// });

//30
// const user = {
//     profile: null
// };

// const city = user?.profile?.address?.city ?? "Unknown";

// console.log(city);

//31
// function search(text) {
//     console.log("Searching:", text);
// }

// const debouncedSearch = debounce(search, 300);

// debouncedSearch("H");
// debouncedSearch("He");
// debouncedSearch("Hel");
// debouncedSearch("Hell");
// debouncedSearch("Hello");

// function throttle(fn, limit) {
//     let lastCall = 0;

//     return function (...args) {
//         const now = Date.now();

//         if (now - lastCall >= limit) {
//             lastCall = now;
//             fn(...args);
//         }
//     };
// }

// // Example
// function onScroll() {
//     console.log("Scrolling...");
// }

// const throttledScroll = throttle(onScroll, 200);

// // Test
// throttledScroll();
// throttledScroll();
// throttledScroll();




//33
// function deepClone(obj, seen = new WeakMap()) {
//     if (obj === null || typeof obj !== 'object') {
//         return obj;
//     }

//     if (seen.has(obj)) {
//         return seen.get(obj);
//     }

//     const clone = Array.isArray(obj) ? [] : {};
//     seen.set(obj, clone);

//     Reflect.ownKeys(obj).forEach(key => {
//         clone[key] = deepClone(obj[key], seen);
//     });

//     return clone;
// }


// const a = { x: { y: 1 } };
// const b = deepClone(a);

// b.x.y = 99;

// console.log(a.x.y); // 
// console.log(b.x.y); //

//34
// class EventEmitter {
//     constructor() {
//         this.events = {};
//     }

//     // Add listener
//     on(event, listener) {
//         if (!this.events[event]) {
//             this.events[event] = [];
//         }

//         this.events[event].push(listener);
//     }

//     // Emit event
//     emit(event, ...args) {
//         if (!this.events[event]) return;

//         for (let listener of this.events[event]) {
//             listener(...args);
//         }
//     }

//     // Remove listener
//     off(event, listener) {
//         if (!this.events[event]) return;

//         this.events[event] = this.events[event].filter(
//             fn => fn !== listener
//         );
//     }
// }


//35
// function myMap(arr, callback) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         result.push(callback(arr[i], i, arr));
//     }

//     return result;
// }

//36
// function safeJsonParse(str) {
//     try {
//         return JSON.parse(str);
//     } catch (error) {
//         return null;
//     }
// }

// // Test
// console.log(safeJsonParse('{"a":1}')); // { a: 1 }
// console.log(safeJsonParse('bad json')); // null
// console.log(safeJsonParse('[1,2,3]')); // [1, 2, 3]
// console.log(safeJsonParse('{')); // null


//37
// async function retry(fn, times) {
//     for (let attempt = 1; attempt <= times; attempt++) {
//         try {
//             return await fn();
//         } catch (error) {
//             if (attempt === times) {
//                 throw error;
//             }
//         }
//     }
// }

//38
// function myPromiseAll(promises) {
//     return new Promise((resolve, reject) => {
//         const results = [];
//         let completedCount = 0;
//         const promisesArray = Array.from(promises);

//         if (promisesArray.length === 0) {
//             resolve(results);
//             return;
//         }

//         promisesArray.forEach((promise, index) => {
//             Promise.resolve(promise)
//                 .then(value => {
//                     results[index] = value;
//                     completedCount++;

//                     if (completedCount === promisesArray.length) {
//                         resolve(results);
//                     }
//                 })
//                 .catch(reject);
//         });
//     });
// }



// function flattenObject(obj, prefix = '') {
//     const result = {};

//     for (let key in obj) {
//         if (obj.hasOwnProperty(key)) {
//             const newKey = prefix ? `${prefix}.${key}` : key;

//             if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
//                 Object.assign(result, flattenObject(obj[key], newKey));
//             } else {
//                 result[newKey] = obj[key];
//             }
//         }
//     }

//     return result;
// }


//40
// function groupBy(arr, key) {
//     return arr.reduce((result, currentItem) => {
//         const groupKey = currentItem[key];
        
//         if (!result[groupKey]) {
//             result[groupKey] = [];
//         }
        
//         result[groupKey].push(currentItem);
//         return result;
//     }, {});
// }

//41

// function twoSum(arr, target) {
//   const map = {};

//   for (let i = 0; i < arr.length; i++) {
//     const current = arr[i];
//     const needed = target - current;

//     if (map[needed] !== undefined) {
//       return [map[needed], i];
//     }

//     map[current] = i;
//   }

//   return [];
// }

// console.log(twoSum([2, 7, 11, 15], 9));
// // Output: [0, 1]
// ```



//42
// function isAnagram(str1, str2) {
//   const sortedStr1 = str1.split("").sort().join("");
//   const sortedStr2 = str2.split("").sort().join("");

//   return sortedStr1 === sortedStr2;
// }

// console.log(isAnagram("listen", "silent")); 
// console.log(isAnagram("hello", "world"));   


//43
// function findMissing(arr, n) {
//   const total = (n * (n + 1)) / 2;
//   const sum = arr.reduce((acc, num) => acc + num, 0);

//   return total - sum;
// }

// console.log(findMissing([1, 2, 4, 5], 5)); 


//44
// function isValidParentheses(str) {
//   const stack = [];
//   const pairs = {
//     ")": "(",
//     "]": "[",
//     "}": "{"
//   };

//   for (let char of str) {
//     if (char === "(" || char === "[" || char === "{") {
//       stack.push(char);
//     } else {
//       if (stack.pop() !== pairs[char]) {
//         return false;
//       }
//     }
//   }

//   return stack.length === 0;
// }

// console.log(isValidParentheses("()[]{}")); 
// console.log(isValidParentheses("([)]"));  

//45
// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left <= right) {
//     const middle = Math.floor((left + right) / 2);

//     if (arr[middle] === target) {
//       return middle;
//     }

//     if (arr[middle] < target) {
//       left = middle + 1;
//     } else {
//       right = middle - 1;
//     }
//   }

//   return -1;
// }

// console.log(binarySearch([1, 3, 5, 7, 9], 7));
// // Output: 3

// console.log(binarySearch([1, 3, 5, 7, 9], 6));

//46
// function wordCount(sentence) {
//   const words = sentence.split(" ");

//   return words.reduce((count, word) => {
//     count[word] = (count[word] || 0) + 1;
//     return count;
//   }, {});
// }

// console.log(wordCount("the cat sat on the mat"));


//47

// function longestWord(sentence) {
//   const words = sentence.split(" ");

//   return words.reduce((longest, word) => {
//     return word.length > longest.length ? word : longest;
//   });
// }

// console.log(longestWord("The quick brown fox"));


//48
// function rotateArray(arr, k) {
//   k = k % arr.length;

//   const lastPart = arr.slice(-k);
//   const firstPart = arr.slice(0, -k);

//   return lastPart.concat(firstPart);
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 2));

//49
// function romanToInt(s) {
//   const values = {
//     I: 1,
//     V: 5,
//     X: 10,
//     L: 50,
//     C: 100,
//     D: 500,
//     M: 1000
//   };

//   let total = 0;

//   for (let i = 0; i < s.length; i++) {
//     if (values[s[i]] < values[s[i + 1]]) {
//       total -= values[s[i]];
//     } else {
//       total += values[s[i]];
//     }
//   }

//   return total;
// }

// console.log(romanToInt("III")); 


//50

// function pascalRow(n) {
//   const row = [1];

//   for (let i = 1; i <= n; i++) {
//     const nextVal = (row[i - 1] * (n - i + 1)) / i;
//     row.push(nextVal);
//   }

//   return row;
// }
 
