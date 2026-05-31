//Loops And Strings
for(let i=1 ; i<=5;i++){//print 1 to 5
    console.log("Dukh Dard Peeda");
};
//calculate sum of 1 to 10
let Sum=0;
let n=100;
for(i=1; i<=n; i++){
    Sum=Sum+i;
}
console.log("Sum=",Sum);
console.log("loop has ended");

for(var i=1 ; i<=5;i++){//print 1 to 5 using var which is global in whole code not only for that loop only or block only
    console.log("i=", i);//we should not use var in our program we should use let instead of var
};
console.log(i);
//infinite loop:a loop that never ends
//we should never use this in programming
//here, stopping condition of a loop gives always true than it forms a infinite loop
//this loop take more space in cpu and storage issue arrises and our program can clash because of it


//while loop
let j=1;
while (j<=10){//there is no semi colon after while loop but we have to write it in do-while loop
    console.log("TICKETS ARE NOT AVAILABLE");
    j++;
}

//do-while loop
//it prints atleast once if there is false situation given still it prints once in do while loop 
let k=20;
do{
    console.log("INSTAGRAM");
    k++;
}while(k<=10);


let P=1;
do{
    console.log("P=",P);
    P++;
}while(P<=10);
//for-of loop //for-in loop
//helps to iterate in some special datatypes
let str="TECHNOVATE";
let size=0;
for(let val of str){
    console.log("val=",val);
    size++;
}
console.log("string size=",size);//10
//for-in loop
//this loop returns us the key values of any object
let vidhyarthi={
    naam: "VIDYA SAGAR",
    umr: 20,
    ank: 8.8
};
for(let i in vidhyarthi ){
    console.log(i);
}
//we can access key value pair with the help of for-in loop
for (let key in vidhyarthi){
    console.log("key=",key, "value=",vidhyarthi[key]);
}
//PRACTICE QUESION
//Q.1 print all even numbers from 0 to 100.
for(let num=0; num<=100;num++){
    if(num%2===0){//even number
        console.log("num=",num);
    }
}
//question 2
//create a game where you start with any random game number.
//ask the user to keep guessing the game number until the user enters the correct value.
let gameNum=67;

let userNum= prompt("Guess the game number:");
while(userNum !=gameNum){//game
    userNum= prompt("you entered wrong number,guess agian:");
    }
    console.log("congratulations, you entered the right number");
//STRINGS:SEQUENCE OF CHARACTERS USED TO REPRESENT TEXT
//INBUILT PROPERTIES //FUNCTIONS ,ALSO CALLED METHODS ALSO PRESENT IN STRINGS CONCEPT
let str1="BUTTERFLY";
let str2="vanshika";
console.log(str1[0]);//B
console.log(str1.length);//length count 

//TEMPLATE LITERALS
//Template literals in js:a way to hvae embedded expressions in strings
let specialString=`This is a template literal`;
console.log(typeof specialString);
let obj={
    item:"pen",
    price:10,
};
let output= `the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);

console.log("the cost of ",obj.item, "is",obj.price, "rupees");
let specialStrinG =  `This is a template literal ${1+2+3}`;
console.log(specialStrinG);
//STRING INTERPOLATION: TO CREATE STRINGS BY DOING SUBSTITUITION OF PLACEHOLDERS (part of template literals
//`String text ${expression} string text`

//escape character used as \n
console.log("Apna\ncollege");//used for new line 
console.log("Vanshika\tAggarwal");//used for tab spacing between the strings
//length of \n or \t is consider as 1 not 2

//String methods in js:these are built in functions to manipulate a string
// str.toUpperCase()
//str.toLowerCase()
// str.trim()//removes whitespaces
let str3=("apna college");
let newStr3= str.toUpperCase();
console.log(str3);
console.log(newStr3);
//strings are immutable in javascript
newstr3= str.toLowerCase(0);
console.log(newStr3);
let str4= " Communication is  the key  ";
console.log(str.trim());
//str.slice(start,end?)//returns part of string and ending value is non inclusive
let str5="012345";
console.log(str.slice(1,5));
//str1.concat(str2) //joins str2 with str1
let str6= "Software";
let str7= "Engineering";
let res =str6.concat(str7);
console.log(res);
let res1= "I am doing"+ str6+ str7;
console.log(res1);
//str.replace(searchVal,newVal)
let str8="hellololo";
console.log(str8.replace("h","m"));
console.log(str8.replaceAll("lo","p"));
//str.charAt(idx)
let str9="ILoveJS";
console.log(str9.charAt(4));//e
Str8=str8.replace("I","s");
console.log(Str8);
//PRACTICE QUESTION
//Q.1 Prompt the user to enter their full name. Generate a username for them based on the input. 
//Start username with @, followed by their name and ending with the fullname length.
//having no space between the full name 
//eg. user name="shradhakapra", username should be "@shradhakapra13"
let fullname=prompt("Enter your full name without spaces");
console.log(fullname);
let userName="@"+fullname+fullname.length;
console.log(userName);