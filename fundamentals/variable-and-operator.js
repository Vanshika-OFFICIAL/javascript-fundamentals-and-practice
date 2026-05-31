//variables and datatypes
fullName="Vanshika Aggarwal ";
console.log(fullName);
Age=19;
console.log(Age);
//NULL AND UNDEFINED
X=null;
Y=undefined;
console.log(X);
console.log(Y);
PRICE=33.33;
console.log(PRICE);
isFollow=true;//BOOLEAN
console.log(isFollow);
//LET,CONST,VAR
const PI=22/7;
console.log(PI);
let COST=444;
console.log(COST);
let a;
a=66;
console.log(a);
const b=44;
console.log(b);
{
    let a=34;
    console.log(a);
}
{
    let a=3;
    console.log(a);
}
//BigInt and Symbol
let x=BigInt("564");
console.log(x);
let y=Symbol("Hello!");
console.log(y);

console.log("WELCOME HOME DEVELOPER!");
console.log("I LOVE JS");
//object 
const Student={
    full_name: "Rohit Kumar",
    age: 17,
    cgpa:8.2,
    isPass: true
};
console.log(Student['full_name']);
console.log(Student.age);
Student["age"]=Student["age"]+1;
console.log(Student.age);
Student.full_name="Rohit Kumar Singhal";
console.log(Student.full_name);
console.log(Student);
const product={
    productName:"Ball black pen",
    rating:4,
    offer:5,
    price: 270
};
console.log(product);
const InstaProfile={
    userName: "@Gardenheart7766",
    followers: 119,
    following:117,
    isFollow: false
};
console.log(InstaProfile.userName);
console.log(InstaProfile["isFollow"]);
//operators
/*learn coding with dedication */
//Arithematic operators
let p=5;
let q=2;
console.log("p + q =", p + q );
console.log("p - q =", p - q );
console.log("p * q =", p * q );
console.log("p / q =", p / q );
console.log("p % q =", p % q );//this is modulus operator
console.log("p ** q =", p ** q );// p^q means  5^2 this is exponentiation
//UNARY OPERATORS
//a++ means a+1 and a-- means a-1 these are unary operators: increment and decrement operators
console.log("p =",p, "q =", q);
p++;
console.log(p);
q--;
console.log(q);
console.log("++p=", ++p);//pre increment 
console.log(p);
console.log("p++ =", p++);//post increment  post decrement
console.log(p);

console.log("--q=", --q);//pre decrement
console.log(q);
console.log("q-- =",--q);
console.log(q);
//ASSIGNMENT OPERATORS
//a += 4 means a = a + 4 similarly a -= 2 means a = a -2
let u=5;
let v= 2;
u += 4;// u = u + 4
console.log("u=", u);//9
u -= 4;// u = u - 4
console.log("u=", u);//9-4=5
u *= 4;// u = u * 4
console.log("u=", u);//5*4=20
u /= 4;// u = u / 4
console.log("u=", u);//20/4=5
u %= 4;// u = u % 4
console.log("u=", u);//5%4=1
u **= 4;// u = u ** 4
console.log("u=", u);//1**4=1
//Comparison operators
console.log("5==2", a==b);//false
console.log("5!=2", a!=b);//TRUE
let t="4";
console.log("5==4" , u==t);//string->number
console.log("5===4",u===t);//strict version of equal to
console.log("5!==4", u!==t);//strict version of not equal to 
console.log("u<=v", u<=v);
//logical operators
let cond1= u>=t;//true
let cond2= u===5;//true
console.log(cond1 && cond2);//true
console.log(7>8 && 3==3);//logical AND 
console.log(5==5 || 11>=5);//logical OR//PIPE SYMBOL
console.log("vanshika wants Technovate");
console.log("!(6<5)=", !(6===5));
//conditional statements
let age=25;

if (age >=18){
    console.log("you can vote")
}
if (age<18){
    console.log("you cannot vote");
}

let stream= "science" ;
if (stream!="maths"){
    console.log("you can do B.TECH")}
    else { 
        "you cannot do B.TECH "};
 let mode ="light";
 let colour;
 if ( mode==="dark"){
    colour="black"
 };
 if ( mode ==="light"){
    colour="white"
 };
 console.log(colour);
 let num= 22;
 if(num%2==0){
    console.log(num, "is even")
 }else{
    console.log(num, "is odd")};
 let Mode="dark";
 let color;
 if (Mode==="dark"){
    color="black"
 }else if(Mode==="light"){
    color="white"
 }else if (Mode==="blue"){
    color="blue"
 }else if(Mode==="pink"){
    color="pink"}
    else{color="white"};
console.log(color);
//Ternary operators
//condition?true output:false output
let fight="Break";
let relationship= fight=="SORT"?"BREAK UP!": "Healthy";//SIMPLER, Compact if-else
console.log(relationship);
//switch statement
const Fruit="MANGO";
switch(Fruit){
    case 'Oranges':
        console.log("Oranges are sour");
        case 'Banana':
            console.log("Bananas are not sour")
            case 'MANGO':
                console.log("I LOVE MANGOES");
                break;
                default:
                    console.log("FRUITS ARE HEALTHIER");
}
//practice question
alert("welcome to wonderland");//one time pop up
//question 1
let Num=prompt("Enter a number");
if(Num%5==0){
    console.log(Num, " is multiple of 5")}
    else{ console.log(Num ," is not a multiple of 5")};
//question 2-JS Program
let Score=prompt("Enter your Score (0-100)");
let Grade;
if (Score>=90 && Score<=100){
    Grade="A"}
    else if ( Score>=70 && Score<=89){
       Grade="B"
    }else if( Score>=60 && Score<=69){
        Grade="C"
    }else if( Score>=50 && Score <=59){
        Grade="D"
    }else if (Score>=0 && Score<=49){
        Grade="F"
    }
    console.log("According to your Scores, your grade was:", Grade);

