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

function throttle(fn, limit) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= limit) {
            lastCall = now;
            fn(...args);
        }
    };
}

// Example
function onScroll() {
    console.log("Scrolling...");
}

const throttledScroll = throttle(onScroll, 200);

// Test
throttledScroll();
throttledScroll();
throttledScroll();