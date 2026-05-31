//OBJECT: A javascript object is an entity having state and behaviour(properties and method)
//PROTOTYPE:
// JS Objects have a special property called Prototype
//We can set prototype using __proto__
//note: in js , typeof arr is  object
const student={
    fullName:"Vanshika Singhal",
    marks:85,
    printMarks: function(){
        console.log("Marks=",this.marks);//student.marks
    }
}
const employee={
    calTax1(){
        console.log("Tax rate is 10%");
    }
}
const KaranArjun1={
    salary:50000,
    calTax1(){
        console.log("The rate is 20%");
    }
}
const KaranArjun2={
    salary:50000,
}
const KaranArjun3={
    salary:50000,
}
const KaranArjun4={
    salary:50000,
}
KaranArjun1.__proto__=employee;//we are adding or using prototype of employee in KaranArjun object
console.log(KaranArjun1.calTax1());

KaranArjun2.__proto__=employee;
KaranArjun3.__proto__=employee;
KaranArjun4.__proto__=employee;
//prototype is a reference of an object
//if object & prototype have same method , object's method will be used.

//**CLASSES IN JS **//
//Class is a program code template/blueprint for creating objects.
//Those objects will have some state(variables )& some behaviour (functions) inside it.

//SYNTAX:
//class MyClass{
//  constructor(){..}
//  myMethod(){..}
//}
class ToyotaCar{
    constructor(Brand="",milage=0){
        console.log("creating new object");
        this.Brand=Brand;
        this.milage=milage;
    }
    start(){
        console.log("Start");
    }
    stop(){
        console.log("Stop");
    }
    setBrand(Brand){
        this.Brand=Brand;
    }
}
// syntax: let myObj=new MyClass(); //to create object from class

let fortuner=new ToyotaCar("fortuner",10);//constructor
fortuner.setBrand("fortuner");
console.log("fortuner");
let lexus=new ToyotaCar();
lexus.Brand="lexus",12;//or
lexus.setBrand("lexus");
console.log("lexus");
console.log(fortuner.start);
console.log(fortuner.stop);

//CONSTRUCTOR() METHOD IS:
//in js,automatically invoked by new
//initializes object

//**INHERITANCE IN JS**//
//Inheritance is passing down properties & methods from parent class to child class.
//Syntax:
//class Parent{
//}
//class Child extends Parent{
//}
class Person{
    constructor(name){
        this.species="homo sepiens";
        this.name=name;
    }
    eat(){
        console.log("eat");
     }
     sleep(){
        console.log("sleep");
     }
     work(){
        console.log("no work");
     }
}
class Engineer extends Person{
    constructor(name,branch){
        super(name);//to invoke parent class constructor
        this.branch=branch;
    }
    work(){
        super.sleep();
        console.log("solve problems,build something");//invoke child class function of work
    }
}
let engObj=new Engineer("vanshika");
//note: if child & Parent have same method, child's method will be used.//method overriding

let p1= new Person();
console.log("p1");
let e1=new Engineer();
console.log("e1");//same properties 

//**SUPER KEYWORD**//
//The super keyword is used to call the constructor of its parent clas to access the parent's properties and methods.
//Syntax: super(args)//call parent's constructor
//super.parentMethod(args)

//let's practice
//q.1 you are creating a website for your college.creates a class User with 2 properties, name & email. It also has a method called ViewData() that allows user to view website data.

let DATA="Secret information";
class User{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log("Data=",DATA);
    }
}
let student1=new User("vanshika","vanshi123@gmail.com");
let student2=new User("rohit","rohit123@gmail.com");
console.log(student1.viewData);
let teacher1=new User("Dean","Dean123@clg.com");
teacher1.viewData();
//Create a new class called Admin which inherits from User.Add a new method called editData to Admin that allowsit to edit website data.

class Admin extends User{
    constructor(name,email ){
        super(name,email);
    }
    editData(){
        DATA="Some new Value";
    }
}

let admin1=new Admin("admin","admin@college.com");
admin1.editData();
console.log("DATA");

//**Error Handling**//
 //try-catch syntax:
// try{
//     ...normal code
// }catch(err){//err is error object
//     ...handling console.error
// }
let A=5;
let B=10;
try{
    console.log("A+B=",A+C);//error
}catch(err){
    console.log(err);
}
