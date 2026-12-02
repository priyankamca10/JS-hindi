
//Create a Promise that resolves with the message "Login Successful" 
// and display it using .then().

const newPromise = new Promise(function(resolve , reject){
    setTimeout(function(){
// resolve("Login Successfully");
reject("Login Failed");
    },1000)
})
newPromise
.then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });


//promise
new Promise(function(resolve,reject){
    //Do an async task
    // DB calls, cryptography, network
    setTimeout(function(){
        console.log("Async task 1");
        resolve()
    },1000)
}).then(function(){
    console.log("Async 2 completed");
})

const promiseOne = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"priyanka",age:23})
    },1000)
})
promiseOne.then((user) =>{
    console.log(user);
})

//then and catch and callback hell
const promiseTwo = new Promise(function(resolve,reject){
    setTimeout(function(){
        const error = true
        if(!error){
            resolve({username:"priya",age:22})
        }
        else{
            reject("Error ! Something went wrong ")
        }
    },1000)
})
promiseTwo.then((user1)=>{
console.log(user1);
return user1.username ;
}).then((username) => {    //callback hell
  console.log(username);
}).catch((err) => {
    console.log(err);
}).finally(() => console.log("The promise is either resolved and rejected"));


//handling promise using aync and await
const promiseThree = new Promise(function(resolve,reject){
     setTimeout(function(){
        const error = true
        if(!error){
            resolve({username:"Javascript",password:"123"})
        }
        else{
            reject("Error ! Something went wrong ")
        }
    },1000)

})

async function consumepromiseThree (){
    try {
        const response = await promiseThree
        console.log(response);
    } catch (error) {
        console.log(error);   
    }
}
consumepromiseThree()

// fetch data using  async and await 

// async function getallUsers() {
//     try {
//        const response = await fetch('https://jsonplaceholder.typicode.com/users')
//        const data = await response.json()
//        console.log(data);
       
//     } catch (error) {
//         console.log("E:",error);
        
//     }
// }
// getallUsers()

//The fetch() method is provided fetch API a web API is JavaScript's built-in, promise-based interface for making asynchronous HTTP requests to servers. 
// It replaces the older XMLHttpRequest object with a cleaner syntax supported natively in all modern browsers and Node.js (v18+).

//using fetch() with then and catch

fetch('https://jsonplaceholder.typicode.com/users')
.then( (response) => {
    return response.json()
})
.then( (data)=> {
   console.log(data);
})
.catch((error) => {
    console.log(error);

})

