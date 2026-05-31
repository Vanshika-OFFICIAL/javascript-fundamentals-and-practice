//FUNCTIONS IN JS:block of code that performs a specific task, can be invoked whenever needed
// function definition//we defined our functions like this
// function functionName(){
//     //do some work
// }
// WE HAVE TO CALL OUR FUNCTION TO PRINT OR WORK 
//FUNCTION CALL or FUNCTION INVOKE
//syntax: functionName();
//redundancy: means repeatation like repeatation of code lines, if we want to print repeatedly any code of lines then we can convert it into a function and just call it when we want it to print
 //so we can minimize redundancy that we repeat whole code again and agin so we just create function and call it when needed
//NaN is the error means NOT A NUMBER 
function myFunction(){
    console.log("Welcome to betterverse!");
    console.log("we are learnig Js");
    console.log("we are happy for you");
}
myFunction();
myFunction();
function myyFunction(msg, n){
    //parameter->input
    console.log(msg);
}
myyFunction("I love Javascript", 100);//argument
//lets create a function -> 2 numbers,sum
function SUMM(X,Y){
    //here X,Y act as local variables->scope
    console.log(X+Y);
}
SUMM(55552,36666);

function scoree(p,q){
    s=p+q;
    return s;
}
//Sum(3,5);//not print because here is not console.log in the function
let vall=scoree(3,5);
console.log(vall);
//function functionName(para1,para2,...){
//do some work
//}
//function parameters are like local variables of function having block scope(scope means living across a block only here)
//sum fuction 
function sum (a,b){
    return a+b;
}
//multiplication function
function mul(a,b){
    return a*b;
}

//ARROW FUNCTIONS: Compact way of writing a function
// syntax: const functionName=(param1,param2,...)=>{
//     //do some work
//     }

//arrow functions are the part of Modern js
const arrowSum=(a,b)=>{
    return(a+b);
}
console.log(arrowSum(5,4));

const arrowMul=(a,b)=>{
    return(a*b);
}
console.log(arrowMul(3,4));

const printHello=()=>{
    console.log("Hello");
}
console.log(printHello);
//practice question 
//Q. Create a function using the "function" keyword that takes a String as an argument & returns the number of vowels in the string.
function countVowels(STR1){
    let count=0;
    for(const char of STR1){
    if(char==="a" || char==="e"||char==="i" || char==="o" ||char==="u"){
        count++;
    }
  }
  return count;
}

console.log(countVowels("balleballe"));
// Q. Create an arrow function to perform the same task.
const countVow =(STR2)=>{
    let count =0;
    for (const char of STR2){
        if( char==="a" || char ==="e" || char==="i" ||char==="o" ||char==="u"){
            count++;
        }
    } return count;

}

console.log(countVow("discodancer"));

