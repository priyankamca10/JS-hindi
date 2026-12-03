// let myName = "hitesh     "
// let mychannel = "chai     "

// console.log(myName.trueLength);


let myHeros = ["thor", "spiderman"]


let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}

//here we created our own method and injeceted in Object
Object.prototype.hitesh = function(){               
    console.log(`hitesh is present in all objects`);
}

//injecting the method in Array
Array.prototype.heyPriyanka =function(){
    console.log("priyanka in array");
    
}

//they both will have access to hitesh method because it is defined in Object
heroPower.hitesh() 
myHeros.hitesh()

myHeros.heyPriyanka()
//heroPower.heyPriyanka() //this will not work beacuse we have created our own method in Array and this is object


//Inheritance
const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)


//creating trueLength method for String
let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"hitesh   ".trueLength()
"iceTea  ".trueLength()