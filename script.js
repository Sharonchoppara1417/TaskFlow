

const menuToggle = 
document.getElementById("menu-toggle"
);
const menuBar=
document.getElementById("menubar");

menuToggle.addEventListener("click",() =>{

    menuBar.classList.toggle("active");
});

//Scroll Reveal Animation
window.addEventListener("scroll", () =>{
    document.querySelectorAll(".reveal").forEach((el)=>{
       if(el.getBoundingClientRect().top < window.innerHeight - 100){
        el.classList.add("active");
       } 
    });
});

//dark and light mode
const toggle= document.getElementById("theme-toggle");
if(localStorage.getItem("theme") ==="dark"){
    document.body.classList.add("dark");
}
toggle.onclick = () =>{
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
        document.body.classList.contains("dark") ? "dark" :"light"
    );
};

//Active Navigation menu
const sections=
document.querySelectorAll("section");
const navlinks=
document.querySelectorAll(".menubar a");

window.addEventListener("scroll", ()=>{
    let current = "";
    sections.forEach((section)=>{
        const top = sections.offsetTop - 100;
        const height = section.offsetHeight;
        if(window.scrollY >=top && window.scrollY < top + height){
            current = section.getAttribute("id");
        }
    });
    navlinks.forEach((link)=>{
        link.classList.remove("active");
        if(link.getAttribute("href")=== "#" + current){
            link.classList.add("active");
        }
    });
});

//scroll progress bar
window.addEventListener("scroll", ()=>{
    const scroll = document.documentElement.scrollTop;
    const height =document. documentElement.scrollHeight - document.documentElement.clientHeight;
    const width=(scroll / height) + 100;
    document.getElementById("progress-bar").style.width = width + "%";
});
    