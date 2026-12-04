//here we learning is it possible to change property of an object using 
// getOwnPropertyDescriptor and defineProperty


//can we change value PI in math and if not then why
//because it have property called writeable as false which means we cannot configure it is hard coded
//also we can add our own such properties by buying .
const descriptor = Object.getOwnPropertyDescriptor(Math,"PI")
console.log(descriptor);

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("chai nhi bni");
    }
}

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

Object.defineProperty(chai, 'name', {
    writable: false,
    enumerable: false,     //means we cannot iterate this property in loop
    
})
console.log(Object.getOwnPropertyDescriptor(chai, "name"));


for (let [key,value] of Object.entries(chai)) {
    if(typeof value !== 'function'){
        console.log(`${key}:${value}`);   //in output we cannot see name property because we have set enumerable as false
        
    }
}