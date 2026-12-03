//In one sentence for your interview:

//The call() method is used to reuse a function in another 
//function while explicitly setting its this value, so both functions
//can work with the same object

function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}

function createUser(username, email, password){
 //Call the SetUsername function, but use the current createUser object's this."

//In other words, we are borrowing the functionality of another function and
//  asking it to work on our current object.
    SetUsername.call(this, username) 
   
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);