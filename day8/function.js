//function decleration
function add(a,b){
    console.log(a+b);
}
function mul(a,b){
    return a*b;
}
let sum=add(4,5)
console.log(sum)
add(6,8)
let multi = mul(5,8)
console.log(multi)


// function expression
const sub = function(a,b){
    return a-b;
}

let subtract = sub(9,4)
console.log(subtract)


//arrow function
let div=(a,b)=>a/b;
let divison = div(4,2);
console.log(divison)

let fullname= function(fname,lname="sir"){
    console.log("Hey my name is "+ fname+lname)
}
fullname("Nikesh ","Suwal")


let intro=(name,course,age)=>{
    // console.log("My name is "+name +" And i am doing "+course+", I am "+age+"years old")

    console.log(`Hey my name is ${name} and i am doing ${course} , I am ${age} years old`)
}
intro("Raju", "UKPTS",30)
