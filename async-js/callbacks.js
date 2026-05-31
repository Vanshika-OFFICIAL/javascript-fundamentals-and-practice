//we are going to study about ASYNC AWAIT>>PROMISE CHAINS>>CALBACK HELL

//**SYNC IN JS**//
//Synchronous :
//means the code runs in a particular sequence of instructions given in the program. 
//Each instruction waits for the previous instruction to complete its execution.

//**ASYNCHRONOUS :
//Due to synchronous programming, sometimes imp instructions get blocked due to some previous instructions,
//which causes a delay in UI. 
//Asynchronous code execution allows to execute next instructions immediately and doesn't block the flow.
//setTimeOut function use:-


// function hello(){
//     console.log("hello");
// }
// setTimeout(hello,2000);//timeout:2sec=2000ms
console.log("one");
console.log("two");

setTimeout(()=>{
    console.log("hello");
},4000);//TIMEOUT:4sec=4000ms;

console.log("three");
console.log("four");

//CALLBACKS
//A callback is a function passed as an argument to another function.
function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumcallback){
    sumcallback(a,b);
}
calculator(1,2,sum);//THIS IS CALLBACK OF SYNCHRONOUS FUNCITON

const Hello=()=>{
    console.log("hello");
}
setTimeout(Hello,3000);//THIS IS ASYNCHRONOUS CALLBACK METHOD

//**CALLBACK HELL**//this is a problem as its name hell ,complex to understand
//Nested callbacks stacked below one another forming a pyramid structure
//(pyramid of Doom
//This style of programming becomes difficult to understand & manage.
 
function getData(dataId, getNextData){
    //2s
    setTimeout(() => {
        console.log("data",dataId);
        if(getNextData){
            getNextData();
        }
    }, 2000);
}

//callback hell
getData(1,()=>{
    console.log("getting data2...");
    getData(2,()=>{
        console.log("getting data3...");
        getData(3,()=>{
            console.log("getting data4...");
            getData(4);
        });
    });
});
//**To solve this callback hell problem we are using promises

//***PROMISES***//
//Promise is for "eventual" completion of task. It is an object in js.
//It is a solution to callback hell.
//SYNTAX: let promise=new(resolve,reject)=>{...})//this is function of two handler
//handlers: resolve and reject
//resove and reject are callbacks provided by js
//three states in promise as pending ,fulfilled and reject

let myPromise=new Promise((resolve,reject)=>{
    console.log("I am a promise");
    resolve("success");
    //reject("some error occured");
})//generally we are not creating promises by ourselves
//we just handls promises not create it.

//A javascript promise object can be:
//i) Pending: the result is undefined
//ii) Resolved: the result is a value(fulfilled)
//iii)Rejected: the result is an error object.
//Promise has state (pending,fulfilled)& some result (result for resolve & error for reject).
//resolve(result) and reject(error)

// function getData(dataId,getNextData);
// return new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         console.log("data",dataId);
//         resolve("success");
//         if(getNextData){
//             getNextData()
//         }
//     }, 5000);
// })
//let promise=getData(123);

//**    .then() & .catch()
// .then  //promise.then((res)=>{...})//this line is used only after the function was fulfilled and resolved .
//.catch  //promise.catch((err)=>{...})//this line is used only after the rejection or the error occured condition.
const getPromise=()=>{
    return new Promise((resolve,reject)=>{
        console.log("I am a promise");
        resolve("promise fulfilled success");
        // reject("network error");
    });
};

let promise=getPromise();
promise.then((res)=>{
    console.log("promise fulfilled");
});

promise.catch((err)=>{
    console.log("rejected",err);
})

//**PROMISE CHAIN **/

function asyncFunc1(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("same data1");
            resolve("success");
        }, 4000);
    })
}
console.log("fetching data1...");
let P1=asyncFunc1();
P1.then(((res)=>{
    console.log(res);
}));

function asyncFunc2(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("same data1");
            resolve("success");
        }, 4000);
    })
}
console.log("fetching data2...");
let p2=asyncFunc2();
p2.then(((res)=>{
    console.log(res);
}));

console.log("fetching data...");
asyncFunc1().then((res)=>{
    console.log("fetching data again...");
    asyncFunc2().then((res)=>{});
})
    
//PROMISE CHAIN
getData(1)
.then((res)=>{
    return getData(2);
})
.then((res)=>{
    return getData(3);
})
.then((res)=>{
    console.log(res);
});

//**ASYNC-AWAIT **//
// async function myFunc(){...}
// await pauses the execution of its surrounding async function until the promise is settled.

function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("Weather data");
            resolve(200);
        }, 2000);
    });
}
async function getWeatherData(){
    await api();//1st time
    await api();//2nd time
}
//phle phla kaam ho tabhi dusra kaam ho ,use for asynchronous data only 

(async function() {
    console.log("getting data1..");
    await getAllData(1);
    console.log("getting data2..");
    await getAllData(2);
    console.log("getting data3..");
    await getAllData(3);
    console.log("getting data4..");
    await getAllData(4);
    console.log("getting data5..");
    await getAllData(5);
    console.log("getting data6..");
    await getAllData(6);
    
})();
//NOTE:
//we generally use the async-await and not the .then and .catch and if we use .then or .catch we can't use async-await there and if we use async-await then we can't use the .then and .catch .

//********************* **/

//IIFE : Immediately Invoked Function Expression
//IIFE is a function that is called immediately as soon as it is defined.

//(function (){
// //...
//});

//(()=>{
    //...
//})();

// (async ()=>{
//     //...
// })();
//immediately execute after write the code
//this use to avoid polluting the global namespace
