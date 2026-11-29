
export function nav_bar(pg){
    let nav=document.querySelector("header");
    nav.classList.add("navbar");
    let links=[
               pg+"index.html",
               pg+"index.html",
               pg+"pages/html/01-Trips.html",
               pg+"index.html",
                pg+"index.html",
                pg+"index.html"
            ];
    let title=["Travel Vault","Home","Trips","Stats","AI-Services","Profile"];
    let images=[
                pg+"assets/images/Logo.jpeg",
                "",
                "",
                "",
                "",
                pg+ "assets/images/profile.png"];
    let sr=0;


    links.forEach((link)=>{

        let anchor=document.createElement("a");

        anchor.setAttribute("href",link);

        if(sr===0||sr===5)
        {
            let div=document.createElement("div");

            div.classList.add("icon_txt");

            let img=document.createElement("img");

            let h2=document.createElement("h2");

            h2.textContent=title[sr];

            div.setAttribute("id","logo");

            img.setAttribute("src",images[sr]);

            img.setAttribute("alt",title[sr]);

            div.appendChild(img);

            div.appendChild(h2);

            anchor.appendChild(div);

        }
        else{

            anchor.textContent=title[sr];
        }
        nav.appendChild(anchor);
        ++sr;
    });

}


export  function footer(path)
{

 let foo=document.querySelector("footer");
 foo.classList.add("foo");

 let contact=document.createElement("div");
contact.classList.add("contact"); //for styling contact 

 contact.textContent="Contact Us";

 foo.appendChild(contact);

 let links=["mail to:muhammadtayyab7541@gmail.com","https://www.facebook.com/share/1bocvXLiEo/","https://www.linkedin.com/in/muhammad-tayyab-a54554364?utm_source=share_via&utm_content=profile&utm_medium=member_android","tel:+92303..."];

let images = [
    path + "assets/images/gmail_logo.jpg",
    path + "assets/images/facebook_logo.jpg",
    path + "assets/images/linked-logo.jpg",
    path + "assets/images/call_logo.jpg"
];

let alt=["mail us","facebook","Linked In","call us"]

let sr=0;

let div_container=document.createElement("div"); //to contain the elements like link to gmail,linked in etc
div_container.classList.add("foot_container");

links.forEach((link)=>{
    let anchor = document.createElement("a");

    let img=document.createElement("img");

    img.setAttribute("src",images[sr]);

    img.setAttribute("alt",alt[sr]);

    img.classList.add("foot_img")

    anchor.setAttribute("href",link);

    anchor.appendChild(img);

    div_container.appendChild(anchor);
    ++sr;

});
foo.appendChild(div_container);

let copyright=document.createElement("div");

copyright.textContent="@Copyright Travel Vault has All Rights Reserved. All trademarks, logos, images, and content are the property of their respective owners.";

copyright.classList.add("copyright");

foo.appendChild(copyright);

}
