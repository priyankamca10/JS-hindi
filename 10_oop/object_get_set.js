const User = {
    _email: 'H@HC.COM',
    _password: "abc",


    get email(){
        return this._email.toLowerCase()
    },

    set email(value){
        this._email = value
    }
}

const newobject = Object.create(User)
console.log(newobject.email);
