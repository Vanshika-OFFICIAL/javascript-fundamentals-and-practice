//console.dir(document.body.childNodes[1]);
//document.body.style.background="green";

//document.body.childNodes[3].innerText="abcd";
//WINDOW OBJECT:
//the window object represents an open window in a browser. It is browser's object(not Js) & is automatically created by browser.
//It is GLOBAL with lots of properties and methods
console.log("hello");
window.console.log("hello2");

//DOCUMENT OBJECT MODEL://***DOM ***//PART -1 
//When a web page is loaded , the browser creates a Document Object Model(DOM) of the page
//console.log=>print , console.dir(window.document)=> document=> we use this to print the object//part of window 
//console.log(window.document)=>prints HTML code not the widnow document
//tree like structure of document object model 
console.dir(document.body.childNodes[1]);
//console.dir(document.body.childNodes[1]);
//document.body.style.background="green";
//document.body.childNodes[3].innerText="abcd";
//DYNAMIC CHANGES OR MANIPULATION can be done by DOM in our web page 
//we have to add script tag with js file reference at just before ending the body  tag not before because DOM is not accessable then

//**DOM MANIPULATION**//
//SELECTING WITH ID=> document.getElementById("myId")
//note:if any id element is not present then null prints 
let para=document.getElementById("para");
console.dir(para);
//selecting with class=> returns HTML COLLECTION 
//document.getElementsByClassName("myClass")
let headings=document.getElementsByClassName("Heading-Class");
console.dir(headings);
console.log(headings);
//note:f any class element is not present then this prints empty HTML collection   

//SELECTING WITH TAG=> document.getElementByTagName("p")
let buttons=document.getElementsByTagName("button");
console.dir(buttons);

//QUERY SELECTOR =>returns NODE LIST=>Here the dom tree's nodes :window ,doc,html,head,body, script , etc are the nodes and list of these nodes returns 
//document.querySelector("myId/myClass/Tag")=>returns first element
//document.querySelectorAll("myId/("myClass/tag")=>returns a NODELIST
let firstEl=document.querySelector("#para")//1st element
console.dir(firstEl);

// let allEl=Document.querySelectorAll(".Heading-Class");//1st element
// console.dir(allEl);
//**DOM MANIPULATION PROPERTIES **//
console.log(firstEl.tagName);//To print tag of that element
//innerText: returns the text content of the element and all its children
//DOM Tree has basically three type of node :text node ,comment node and lastly element node
//**NAVIGATION**//Means to know the sequence of the tree or code:-
console.dir(document.body.firstChild);//DOM Has a FIRST CHILD PROPERTY which returns first child of DOM tree
console.dir(document.body.lastChild);//DOM Has a LAST CHILD PROPERTY ALSO
console.dir(document.querySelector("div"));//returns div
console.dir(document.querySelector("div").children);//returns html collection
//inner text propery of DOM manipulation
let div=document.querySelector(".div");
console.dir(div);
console.dir(div.innerText);
//**innerHTML**// returns the plain text or HTML contents in the element
console.dir(div.innerHTML);
//div.innerHTML="<div class=div>inner div text is changed</div>"
//heading.innerHTML="<i>new heading</i>";//we can change HTML file code on run time by js code
 //*** textContent***// returns textual  content even for hidden elements 
 let old_heading=document.querySelector("#old_heading");
 console.log(old_heading.textcontent);//which shows us the hiddden content text if visibility is hidden then it can not show by innerText but by textContent
//Practice question**
//Q. Create a H2 heading element with a text-" Hello Javascript". Append "from Apna College students" to this text using JS.//Here, APPEND means add it in last
let h2= document.querySelector("h2");
console.dir(h2.innerText);//here to add towards or append words or text in h2 we will use innerText property of DOM manipulation
h2.innerText=h2.innerText+" from Apna College";
console.dir(h2.innerText);//concatenation occurs here

//Q. Create 3 divs with common class name ="box". Access them & add some unique text to each of them.
let divs= document.querySelectorAll(".box");//output is nodelist of all the div.box
console.log(divs);
console.log(divs[1]);//second div
// divs[0].innerText="new unique value 1";
// console.dir(divs[0].innerText);
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";
let indd=1;
for (div of divs){
    div.innerText= `new unique value ${indd}`;
    indd++;
}

//***DOM -PART 2 ***//
//DOM manipulation attributes properties
//getAttribute(attr): to get the attribute value
// let classs= divs.getAttribute("class");
// console.log(classs);
//setAttribute(attr,value): to set the attribute val th
let superr=document.querySelector("#SUPER");
console.log(superr);//firstly we have to access that div and then apply getAttribute property to find its attribute
let id=div.getAttribute("id");
console.log(id);
//let para=document.querySelector("p");
//console.log(para.getattribute("class"));
//console.log(para.setattribute("class","newClass"));

//**we can change style with the help of js like this * */
SUPER.style.backgroundColor="green";
SUPER.style.backgroundColor="purple";
SUPER.style.fontSize="26px";
SUPER.innerText="Hello";
//SUPER.style.visibility="hidden";

//**INSERT ELEMENTS IN DOM MANIPULAION */
//TWO STEPS":1. CREATE THE ELEMENT 2. ADD 
//TO CREATE WE WRITE : let variable_name (like el)=document.createElement("tag_name");
let newBtn=document.createElement("button");
newBtn.innerText="click me! DOM";
console.log(newBtn);
//node.append(el) => adds at the end of node(inside)
let FRUIT= document.querySelector("#FRUITS");
div.append(newBtn);
//node.prepend(el) =>adds at the start of node(inside)
div.prepend(newBtn);
//node.before(el) => adds before the node(outside)
div.before(newBtn);
//node.after(el) => adds the after the node(outside)
div.after(newBtn);
let PARA =document.querySelector("p");
p.after(newBtn);

let newHeading=document.createElement("h1");
newHeading.innerHTML="<i>HI, I am new! </i>";
document.querySelector("body").prepend(newHeading);
//node_name.remove() => remove the node
let paraa=document.querySelector("p");
para.remove();
newHeading.remove();
//read about appendChild() and removeChild() from MDN

//Practice  Question
//Q.1 Create a new button element.Give it a text "Click me", background color of red & text color of white.
//Insert the button as the first element inside the body tag.

let btnElement= document.createElement("button");
btnElement.innerText="Click me!";
btnElement.style.color="white";
btnElement.backgroundColor="red";
document.querySelector("body").prepend(btnElement);

//Q.2 Create a <p> tag in html, give it a class & some styling.
//Now create a new class in CSS and try to append this class to the <p> element .
//Did you notice, how you overwrite the clss name when you add a new one? Solve this problem using classList.
let paara= document.querySelector("p");
//classList property: collection of that attribute of the element
paara.classList;
paara.classList.add("newClass");
