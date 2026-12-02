//javascript follows prototypel behaviour means its doesn't giveup until it gets null behavior

//In javascript everything is object such as array ,string,function 

function multibyFive (num){
    return num*5;
}
multibyFive.power = 2

console.log(multibyFive(5));
console.log(multibyFive.power);     //function can behave as object too
console.log(multibyFive.prototype);  //prototype provide current context and its properties too



