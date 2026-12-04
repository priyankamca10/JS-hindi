//1.get 
//A getter is a method used to access or retrieve the value of an object property.
// It allows us to execute a function when we access a propert


//2.set
//A setter is a method used to assign or update the value of an object property.
// It allows us to execute a function when we change a property's value.
class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);
console.log(hitesh.password);
