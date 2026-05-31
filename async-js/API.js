//Application Progrmming Interfaced:API
//The fetch API provides and interface for fetching (sending/receiving)resources.
//it uses Request and Response objects.
//The fetch() method is used to fetch a resource(data).
//syntax: let promise=fetch(url,[options]);
const URL="httfps://cat-fact.herokuapp.com/facts";

const factPara=document.querySelector("#fact");


//GET Request
//when we are fetching the data and we are not giving the [options] in code with url
//vo request jo sirf humare pass data laane ka kaam krti h unhe kehte h GET Requst

//**UNDERSTANDING TERMS **//

//AJAX : is asynchronous JS & XML
//JSON :is JavaScript Object Notation
//json() method : returns a second promise that resolves with the result of parsing the response body text as JSON.
//(Input is JSON, Output is JS object)
//STEP1= Response(JSON) ; STEP2= IT CONVERTS THE RESPONSE INTO JSON OBJECT
//AJAJ : asynchronous javascript and JSON

const getFacts=async()=>{
    console.log("getting data...")
    let response=await fetch(url);
    console.log(response);//json format
    let data=await response.json();
    // console.log(data[0]).text;//this data will be useable data
    factPara.innerText=data[4].text;
}
getFacts();//call the getFacts

const btn=document.querySelector("#btn");
btn.addEventListener("click",getFacts);

function GetFact(){
    fetch(URL)
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        console.log(data);
        factPara.innerText=data[4].text;
    });
}

//**REQUESTS AND RESPONSE **//
//http verbs: hypertext transfer protocol verbs
//Response Status Code
//HTTP Response headers also contain details about the responses, such as content type, HTTP Status Code etc.
 

//HOMEWORK TASK
//Sending POST Request
//fetch(URL,options)
