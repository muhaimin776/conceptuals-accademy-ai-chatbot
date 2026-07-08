// ===============================
// Conceptuals Academy
// Main JavaScript
// ===============================

// Welcome message
console.log("Welcome to Conceptuals Academy!");

// Fade-in animation when scrolling
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".card,.about,.cta").forEach(section=>{
    observer.observe(section);
});

// Floating Chat Button Animation

const chatButton=document.querySelector(".floating-chat");

if(chatButton){

setInterval(()=>{

chatButton.style.transform="scale(1.08)";

setTimeout(()=>{

chatButton.style.transform="scale(1)";

},500);

},3000);

}

// Hero Button Hover Effect

const buttons=document.querySelectorAll(".btn");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 20px rgba(255,140,0,0.5)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="none";

});

});

// Navbar Background on Scroll

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>50){

navbar.style.background="#0b1220";

}else{

navbar.style.background="rgba(15,23,42,.9)";

}

});