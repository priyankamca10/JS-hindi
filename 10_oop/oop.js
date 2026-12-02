//object literal is an object itself
const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        // console.log("Got user details from database");
        console.log(`Username: ${this.username}`);
         console.log(this);                         //this refers to current context 
        
    }
}

// console.log(user.username);
// console.log(user.getUserDetails());


//Constructor 
function User(username,loginCount,isLoggedin){
    this.username = username;
    this.loginCount = loginCount ;
    this.isLoggedin = isLoggedin ;

    return this;
}
const userOne = new User("priya",12,true)
const userTwo = new User("Ashu",10,false)

// console.log(userTwo);
console.log(userOne.constructor); //.constructor property provide reference of its own function
console.log(userOne instanceof User);

