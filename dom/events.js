
//The change in the state of an object is known as Event.
//Events are fired to notify code of "intresting changes" thaat may affect code execution.
//EX:- Mouse events(click, double click)
// keyboard events(keypress, keyup, keydown)
//form events(submit etc.)
//print evnet and many more.

//these kind of events of js add inside html line by line is known as inline event handling  

//SYNTAX: 
//node.event =()=>{
    // handle here
//}
let btn1=document.querySelector("#btn1");
btn1.onclick =()=>{
    console.log("btn1 was clicked");
    let a =25;
    a++;
    console.log(a)//26
}
let divv=document.querySelector("#div");
divv.onmouseover=() =>{
    console.log("you are inside div");

}
//NOTE** priority of event handling is js code handling not the inline event handling

//**EVENT OBJECT *//
//It is a special that has details about the event.
//All event handlers have access to the Event Object's properties and methods.

//Sytax:
//node.event =(e)=>{
    //handle here
//}
//e.target, e.type, e.clientX ,e.clientY

let content=document.querySelector(".content");
content.onmouseover=(evt)=>{
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
}//here it prints event coobject data with a lot of details of properties etc.

//EVENT LISTENERS
//node.addEventListener(event,callback) //callback is the function which executes when event happens
btn1.addEventListener("click", (evt)=>{
    console.log("button was clicked -handler 1");
    console.log(evt);
    console.log(evt.type);
})


btn1.addEventListener("click", ()=>{
    console.log("button was clicked -handler 2");
})

const handler3=()=>{
    console.log("button was clicked -handler 4");
}

btn1.addEventListener("click", handler3);
btn1.addEventListener("click", ()=>{
    console.log("button was clicked -handler 4");
})
//so we can do multiple work for same event with the help of event listeners that's the benefit 

//node.removeEventListener(event,callback)
//*Note: The callback reference should be same to remove

btn1.removeEventListener("click",()=>{
    console.log("button was clicked -handler 4");
})

//Practice question
//Create a toggle button that changes the screen to dark-mode when clicked & light-mode when clicked agaon.
//Toggle means when on one click its dark mode and another click make it light this is called toggling 
//one state to another and another to previous state that is toggle
let modeBtn=document.querySelector("#mode");
let body=document.querySelector("body");
let currMode="light";

modeBtn.addEventListener("click", ()=>{
    if(currMode==="light"){
        currMode="dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }else{
        currMode="light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currMode);
});
