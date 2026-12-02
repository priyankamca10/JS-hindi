// Write a JavaScript program to check whether a given number is even or odd.

let num = 25;
if(num % 2 === 0){
    console.log("even number");}
else{
console.log("odd number");
    }

//Find the largest of three numbers

let a = 10;
let b = 25;
let c = 15;
    
if(a>b && a>c){
    console.log("a is Greater");
 
} else if(b>a && b>c){
    console.log("b is greater");
}else{
    console.log("c is greater");
    
}

//reverse a string 

let str = "Priyanka" ;
let reverse = ""

for(let i = str.length-1 ; i>=0 ;i--){
    reverse += str[i]
}
console.log(reverse);

//Find the sum of numbers from 1 to 10

let sum = 0
for(let i =1;i<=10;i++){
    sum = sum + i
}
console.log(sum);

//Find the sum of all elements using reduce()
let arr = [10,20,30]

let sumNum = arr.reduce((total , num ) => {

  return total+sum

},0);
console.log(sumNum);

let mulNum = arr.map((num)=>{
return num * 2;
})
console.log(mulNum);

let filNum = arr.filter((num) => {
    return num >20
})

console.log(filNum);

let person = {
    name: "Priyanka",
    city: "Mumbai"
};

let key = "city";

console.log(person.key);
console.log(person[key]);

//Write a program to count the number of words in a sentence.
let myName = "priyanka";
console.log(myName.length);

//Write a program to find the largest value in an object containing student marks.
let marksNum ={
    marks1 : 70,
    marks2 :80,
    marks3 : 50

} ;
let largest = 0;
for (const mark in marksNum) {
    if (marksNum[mark] > largest){
        largest = marksNum[mark]

    }

}
console.log(largest);

//Write a program to count how many times a particular character appears in a string.

let strOne = "javascript"
let char = "a"

let count = 0;

for(let i =0 ; i< str.length;i++){
    if(strOne[i] === char){
        count++;
    }
}
console.log(count);

//Write an arrow function to find the square of a number.
const square = (num) => {
 return num * num ;
}
console.log(square(8));

//Use destructuring to extract name and age from a student object

const student = {
    name1:"priya",
    age : 23
};

let {name1 , age}=student
console.log(name1);
console.log(age);

//Combine two arrays using the spread operator.

let arr1 = [10,20,30]
let arr2 = [40,50]

let arr3 =[...arr1,...arr2]
console.log(arr3);
