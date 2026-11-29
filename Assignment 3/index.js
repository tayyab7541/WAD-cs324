import { nav_bar,footer } from "./pages/js/nav_footer.js";
document.addEventListener("DOMContentLoaded",()=>{
  
//Arrays for dynamic content creation
let links=["pages/html/01-Trips.html","pages/html/01-Trips.html","pages/html/01-Trips.html","pages/html/01-Trips.html#islamabad-gallery","pages/html/01-Trips.html#naran-gallery","pages/html/01-Trips.html#gligit-gallery","pages/html/01-Trips.html#lahore-gallery","pages/html/01-Trips.html#faislabad-gallery"];
let days=[150,15,5000,15,30,45,50,10]
let titles=["Toatal Trips","Places Visited","Total Photos","Islamabad","Naran Kaghan","Gilgit","Lahore","Faislabad"];

let images=["assets/images/total_trips.webp","assets/images/places_visited.webp","assets/images/total_photos.webp","assets/images/islamabad-01.jpg","assets/images/naran-05.jpg","assets/images/gilgit.webp","assets/images/lahore-01.jpg","assets/images/faisalabad-06.jpg"];

let object= titles.map((title,index)=>{ //this is to convert the array into array of objects
  return {title,link:links[index],image:images[index],days:days[index]};
     
})


nav_bar(""); //for making the navbar
footer(""); //for making footer 
elements_creation(links,titles,images,days);

function applying_Filter(e){  //filter functionlity

let filtered = object.filter((item) =>item.title.toLowerCase().includes(e.target.value.toLowerCase()));
let result = filtered.sort((a,b)=>a.title>b.title);
let link=[]; //these are arrays to store sorted values of link
let img=[]; //these are arrays to store sorted values of image link
let titl=[]; //these are arrays to store sorted values of title of image
let days=[];
result.forEach((obj)=>{ //for making the array from object 
  link.push(obj.link);
  img.push(obj.image);
  titl.push(obj.title);
  days.push(obj.days);
});
if(titl.length===0) // no match exists remove all the elements
{
   let list = document.querySelectorAll(".main .card");
  list.forEach((item)=>{
    document.querySelector(".main").removeChild(item); //removing the DOM Elements to add new elements
  })
}
if(titl.length!==0)
{
  //getting all the cards
  let list = document.querySelectorAll(".main .card");

  list.forEach((item)=>{
    document.querySelector(".main").removeChild(item); //removing the DOM Elements to add new elements
  })
elements_creation(link,titl,img,days);
}
}

document.querySelector("#Filter").addEventListener("input",applying_Filter)  //filter event listener

// creation of humbrgur menue ||||||||||||||||||||||||||

let a=document.querySelectorAll("header a");//acessing the links in header

document.querySelector("header").addEventListener("click",(e)=>{ //applying the listener on parent event delegation 

if(e.target!==document.querySelector("#btn_humbergur")) return;  
document.querySelector("header").classList.toggle("head_bckg"); //setting background color

document.querySelector("#btn_humbergur").classList.toggle("button_hide");

  a.forEach((a)=>{
        a.classList.toggle("hamburger");
 })});



//event delegation  ||||||||||||||||||

document.querySelector("#images").addEventListener("click",(e)=>{
e.target.classList.toggle("border_color");
});

//||||||||||| event delegation combined with find method |||||||||||||| 
document.querySelector("#images").addEventListener("click",(e)=>{
let src_link=e.target.dataset.src;
let result=links.find((link)=>src_link===link);  //finding the link from array 

  let index=links.indexOf(result); //getting index of array to find other corresponding entries
  let text="Image Information::Image Source:"+ links[index]+"\n Days Spent:" + days[index] +"Description:"+ titles[index];
  let node=document.createTextNode(text);
  document.querySelector("#images").appendChild(node);

})


//Applying reduce function here
document.querySelector("#days_spent").addEventListener("click",(e)=>{

let total_day=days.reduce((sum,current)=>sum+current ,0)
let label=document.querySelector("#total_days");
label.textContent=total_day-5000;
label.classList.add("total_days");
console.log(label.textContent);
})

 function Sorting(e)
 {
  
 if(e.target.value==1) //sorting elements according to numbered criteria
 {
   let result=object.sort((a,b)=>{
    if(a.days>b.days) return 1;
    else if(a.days<=b.days) return -1;
   });
  
   
  let link=[]; //these are arrays to store sorted values of link
  let img=[]; //these are arrays to store sorted values of image link
  let titl=[]; //these are arrays to store sorted values of title of image
  let days=[];
  result.forEach((obj)=>{ //for making the array from object 
  link.push(obj.link);
  img.push(obj.image);
  titl.push(obj.title);
  days.push(obj.days);
});
 //getting all the cards
  let list = document.querySelectorAll(".main .card");
  list.forEach((item)=>{
    document.querySelector(".main").removeChild(item); //removing the DOM Elements to add new elements
  })

  elements_creation(link,titl,img,days);

 }
 else if(e.target.value==0) //sorting the elements according to alphabatical order
 {
  console.log(e.target.value);
  let result=object.sort((a,b)=>{
    if(a.title>b.title) return 1;
    else if(a.title<=b.title) return -1;
   });

  let link=[]; //these are arrays to store sorted values of link
  let img=[]; //these are arrays to store sorted values of image link
  let titl=[]; //these are arrays to store sorted values of title of image
  let days=[];
  result.forEach((obj)=>{ //for making the array from object 
  link.push(obj.link);
  img.push(obj.image);
  titl.push(obj.title);
  days.push(obj.days);
});
 //getting all the cards
  let list = document.querySelectorAll(".main .card");
  list.forEach((item)=>{
    document.querySelector(".main").removeChild(item); //removing the DOM Elements to add new elements
  })
  elements_creation(link,titl,img,days);

 }

 }

 //Sorting the elements according to different criterias
 document.querySelector("#sort").addEventListener("change",Sorting);


 //function for creation of elements ||||||||||||||||||||||||||||||||||||||||||\\
function elements_creation(links,titles,images,days)
{
let src=0;

let main=document.querySelector(".main");

main.classList.add("disp"); //to set the display of cards in column direction

titles.forEach((title)=>{

// console.log("Creating : ",days[src] );   this is to check whether array is in sorted order or not 
let parent_div=document.createElement("div");
parent_div.classList.add("card");
parent_div.classList.add("border"); //to give border round the card

let div_img=document.createElement("div");

div_img.classList.add("marg_padd");

let div_description=document.createElement("div");

div_description.classList.add("justify");

div_description.classList.add("marg_padd");

let img=document.createElement("img");

let anchor=document.createElement("a");

img.setAttribute("src",images[src]);

img.setAttribute("alt",title);

img.classList.add("img_style");

anchor.setAttribute("href",links[src]);
anchor.classList.add("display");
anchor.appendChild(img);

div_img.appendChild(anchor);

let h3=document.createElement("h3");

h3.textContent=title;

let day=document.createElement("h4");

day.textContent=days[src];

div_description.appendChild(h3);

div_description.appendChild(day);

parent_div.appendChild(div_img);

parent_div.appendChild(div_description);
parent_div.setAttribute("id","c"+src);
main.append(parent_div);
++src;
})

}





//function for lazy loading  |||||||||||||||||||||||||||||||
function lazy_load(){
let list=document.querySelectorAll("#images img");
list.forEach((image)=>{
  if(image.offsetTop<(window.innerHeight+window.pageYOffset))
  {
    image.src=image.dataset.src;
    image.alt=image.dataset.alt;
  }
});

}
document.addEventListener("scroll",lazy_load);
window.addEventListener("resize",lazy_load);
window.addEventListener("orientationchange",lazy_load);

});