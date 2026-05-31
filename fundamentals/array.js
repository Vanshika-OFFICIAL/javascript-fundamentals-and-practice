//ARRAYS IN JS: COLLECTION OF ITEMS
//array is a special type of object
let marks=[97,82,75,54,36];
console.log(marks);
marks[0]=66;//mutable 
console.log(marks);
console.log(marks.length);//property,
let heroes = ["Ironman", "Thor","hulk","shaktiman","spiderman","antman"];
console.log(heroes);

//important note: // strings are immutable but arrays are mutable

//Looping over an array: print all elements of an array
//for loop
for (let idx=0; idx< heroes.length; idx++){
    console.log(heroes[idx]);
}
//for of
for(let hero of heroes){
    console.log(hero);
}
let cities=["delhi","mumbai","pune","gurgaon","hyderabad"];

for(let city of cities){
    console.log(city);
    console.log(city.toUpperCase());
}
//PRACTICE QUESTION
//Q.1 For a given array with marks of students->[85,97,44,37,76,60]. Find the average marks of the entire class
let Marks=[85,97,44,37,76,60]
let SUM= 0;
for(let val of Marks){
    SUM+= val;
}
let avg=SUM/Marks.length;
console.log(`avg marks of the class= ${avg}`);
//Q.2 For a given array with prices of 5 items->[250,645,300,900,50]. All items have an offer of 10% OFF on them. Change the array to store final price after applying offer.
let items=[250,645,300,900,50];
let h=0;
// for(val of items){
//     console.log(`value of index ${h}=${val}`);
//     let offer= val/10;
//     items[h]= items[h]- offer;
//     console.log(`value of items after offer= ${items[h]}`)

//     h++;
// }
for(let h=0;h<items.length;h++){
    let offer=items[h]/10;
    items[h]-=offer;
}
console.log(items);
//ARRAY METHODS
let foodItems=["Potato","Apple","lichi","tomato"];
console.log(foodItems);
console.log(foodItems.push("Chips","burgur"));//push() method: add to end 
console.log(foodItems);
//pop(): delete from end & return
let deletedItem= foodItems.pop();
console.log(foodItems);
console.log("deleted=", deletedItem);
//toString(): converts array to string
console.log(foodItems.toString());
console.log(foodItems);//no change in original array
//concat():joins multiple arrays & return
let marvelHeroes=["thor","spiderman","ironman","dr. strange"];
let dcHeroes=["superman","batman"];
let indianHeroes=["Shaktimaan","Krish"];
let Hero=marvelHeroes.concat(dcHeroes, indianHeroes);
console.log(Hero);
//unshift method(): add to start:works as push
console.log( marvelHeroes.unshift('antman'));
console.log(marvelHeroes);
//shift method :delete from start and return :works as pop 
let val= marvelHeroes.shift();
console.log("deleted",val);
//slice method:returns a peice of the array: doesn't change in original array
//slice(startidx.endidx):syntax
console.log(marvelHeroes.slice(1,3));//here 3rd element is not inclusive in the output
console.log(marvelHeroes.slice());//this returns the copy of the array
//splice method(): change original array(add ,remove,replace);//important method
//syntax: splice (startidx,delCount, newEl1...)
let arr=[1,2,3,4,5,6,7];
arr.splice(2,2,101,102,103);
console.log(arr);
//Add element
arr.splice(1,0,802);
console.log(arr);
//delete element
arr.splice(4,1);
console.log(arr);
//replace Element
arr.splice(3,1.100);
console.log(arr);
//arr. splice(4); //delete all the elements from 4 index towards
//PRACTICE QUESTION
//Q.1 Create an array to store companies-> "Boomberg","Microsoft"."Uber","Google","IBM","Netflix"
//a. remove the first company from the array
//b. Remove Uber and add ola in its place
// c. Add amazon at the end
let companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
let Val= companies.shift();
console.log(Val);
console.log(companies);//answer of a.
let Val1= companies.splice(2,1,"Ola");
console.log(Val1);
console.log(companies);//answer of b. 
let Val2= companies.push("Amazon");
console.log(Val2);
console.log(companies);//answer of c.

//NOTE:forEach method is only used for values not for strings
//IMP. QUEN. => WHAT IS HIGHER ORDER FUNCTIONS OR METHODS 
//These take other functions as parameters or return any fucntion as a value , these functions are known as higher order functions 
//PRACTICE QUESTION
//Q. For a given array of numbers, print the square of each value using the forEach loop.
let digits= [2,3,5,7,11];
//digits.forEach=(num)=>{
//    console.log(num*num);//num**2 for square });
let calcSquare=(num)=>{
    console.log(num*num);//num**2 for square 
}
digits.forEach(calcSquare);
//some more array methods
//Map method
//it creates a new array with the results of some operation. The value its callback returns are used to form new array
let newDigits=digits.map((Val)=>{
    return Val*3;
});
console.log(newDigits);
//**Filter method **//
//creates a new array of elements that give true for a condition/filter. eg. all even elements.
let arr2=[23,24,25,26,27];
let evenArr=arr2.filter((Val)=>{
    return Val % 2=== 0;
});
console.log(evenArr);
//**REDUCE METHOD**//
//Performs some operations and reduces the array to a single value. It returns that single value.like to find average or sum we have to give multiple inputs but we got a single value output.

const Output =arr2.reduce((prev,curr)=>{
    //return prev+curr;//125
    return prev>curr? prev: curr;//: this symbol means otherwise, like here print prev is cond is true otherwise print curr 
});
console.log(Output);//27
//PRACTICE QUESTION 
//Q. We are given array of marks of students. Filter out of marks of students that scored 90+.
let mark =[87,93,64,99,86];
let topMark=mark.filter((Val)=>{
    return Val>90;
});
console.log(topMark);
//Q. Take a number n as input from user. Create an array of numbers from 1 to n . use the reduce method to calculate sum of all numbers in the array. use the reduce method to calculate product of all numbers in the array.
let N = parseInt(prompt("ENTER A NUMBER: "));
let arr3=[];
for ( a= 1; a<=N;a++){
    arr3[a-1]=a;//
};
console.log(arr3);
let finalSum=arr3.reduce((res,curr)=>{
    return res+curr;
},0);
console.log("SUM=" , finalSum);
let factorial=arr3.reduce((prev,curr)=>{
    return prev*curr;
},1);
console.log(factorial);
//forEach loop in arrays
//arr.forEach(callBackFunction)
//Callback Function: Here, it is a function to execute for each element in the array
//A CallbackFunction is a function passed as an argument to another function.
//NOTE: IN JS, functions can pass as parameters 
let arr1 =["VANSHIKA","Monika","Vandana"];
// arr1.forEach(function print(Val){
//     console.log(Val);
// });
arr1.forEach((Val,Indx)=>{
    console.log(Val.toUpperCase(), Indx, arr1);
});
