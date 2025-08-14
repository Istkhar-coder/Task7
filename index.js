let button = document.querySelector(".btn");
let para = document.querySelector("#para");

let getfacts = async()=>{
   let URL =  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/location";
   console.log("fetching the API.......");
   let response = await fetch(URL);
   console.log(response);
   let data = await response.json();
   console.log(data);
   para.innerText = data[0];
}
button.addEventListener("click",getfacts)