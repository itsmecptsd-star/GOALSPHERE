/* ====================================
   GOALSPHERE
   SCRIPT.JS
==================================== */

const progressBar = document.querySelector(".progress-bar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

const scrollTop = document.documentElement.scrollTop;

const scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const progress = (scrollTop / scrollHeight) * 100;

progressBar.style.width = progress + "%";

if(scrollTop > 400){

backToTop.style.display = "block";

}else{

backToTop.style.display = "none";

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
/* ====================================
   ANIMASI SCROLL
==================================== */

const revealElements = document.querySelectorAll(

"article p, article h2, blockquote, .hero, .share-box"

);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{

threshold:0.15

});

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition=".8s ease";

observer.observe(el);

});
/* ====================================
   TITLE BERUBAH
==================================== */

const originalTitle = document.title;

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

document.title="⚽ Jangan lupa kembali ke GoalSphere";

}else{

document.title=originalTitle;

}

});

/* ====================================
   LOADING FOTO
==================================== */

const hero = document.querySelector(".hero");

hero.onload=()=>{

hero.style.filter="blur(0px)";

hero.style.opacity="1";

}

hero.style.filter="blur(8px)";

hero.style.opacity=".7";

/* ====================================
   SHARE BUTTON
==================================== */

document.querySelectorAll(".share-buttons a")

.forEach(btn=>{

btn.addEventListener("click",(e)=>{

e.preventDefault();

navigator.clipboard.writeText(window.location.href);

showToast("🔗","Link berhasil disalin");

});

});

/* ====================================
   WAKTU MEMBACA
==================================== */

const article=document.querySelector("article");

const words=article.innerText.trim().split(/\s+/).length;

const reading=Math.ceil(words/200);

const meta=document.querySelector(".meta");

meta.innerHTML +=

`<br><span>📖 Estimasi baca ${reading} menit</span>`;
const readingFill=document.querySelector(".reading-fill");

window.addEventListener("scroll",()=>{

const article=document.querySelector("article");

const start=article.offsetTop;

const end=article.offsetTop+article.offsetHeight-window.innerHeight;

let percent=((window.scrollY-start)/(end-start))*100;

percent=Math.max(0,Math.min(percent,100));

readingFill.style.width=percent+"%";

});
/*========================================
  SPLASH SCREEN PREMIUM
========================================*/

const splash = document.getElementById("splash");

window.addEventListener("load", () => {

    // Kunci scroll saat splash tampil
    document.body.style.overflow = "hidden";

    // Tunggu loading selesai
    setTimeout(() => {

        splash.classList.add("hideSplash");

        // Aktifkan scroll kembali
        document.body.style.overflow = "auto";

        // Animasi isi website
        document.body.classList.add("page-loaded");

    }, 2400);

});
/*==================================
      DARK MODE PREMIUM
==================================*/

const themeToggle=document.getElementById("themeToggle");

// Cek preferensi yang tersimpan
const savedTheme=localStorage.getItem("theme");

if(savedTheme==="dark"){

document.body.classList.add("dark");

themeToggle.innerHTML="☀️";

}

else if(savedTheme==="light"){

themeToggle.innerHTML="🌙";

}

else{

// Ikuti tema perangkat

if(window.matchMedia("(prefers-color-scheme: dark)").matches){

document.body.classList.add("dark");

themeToggle.innerHTML="☀️";

}

}

themeToggle.onclick=()=>{

document.body.classList.toggle("dark");

const dark=document.body.classList.contains("dark");

if(dark){

themeToggle.innerHTML="☀️";

localStorage.setItem("theme","dark");

}else{

themeToggle.innerHTML="🌙";

localStorage.setItem("theme","light");

}

};
/*==================================
 NAVBAR PREMIUM
==================================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.classList.add("scrolled");

}else{

header.classList.remove("scrolled");

}

});
/*==================================
 REVEAL PRO
==================================*/

const revealItems=document.querySelectorAll(

".hero, article h2, article p, blockquote, .share-box"

);

revealItems.forEach((el,index)=>{

el.classList.add("reveal");

el.classList.add(`delay-${index%4}`);

});

const revealObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.15

}

);

revealItems.forEach(el=>{

revealObserver.observe(el);

});
/*==================================
 TOAST
==================================*/

const toast=document.getElementById("toast");
const toastText=document.getElementById("toastText");
const toastIcon=document.getElementById("toastIcon");

function showToast(icon,text){

toastIcon.textContent=icon;

toastText.textContent=text;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2500);

}
/*=============================
 WEB SHARE API
==============================*/

const shareBtn=document.getElementById("shareArticle");

const copyBtn=document.getElementById("copyArticle");

shareBtn.addEventListener("click",async()=>{

const shareData={

title:document.title,

text:"Baca artikel ini di GoalSphere.",

url:window.location.href

};

if(navigator.share){

try{

await navigator.share(shareData);

showToast("📤","Artikel siap dibagikan");

}catch(e){

// pengguna menutup dialog share, tidak perlu apa-apa

}

}else{

navigator.clipboard.writeText(window.location.href);

showToast("🔗","Browser tidak mendukung, link disalin");

}

});

copyBtn.addEventListener("click",()=>{

navigator.clipboard.writeText(window.location.href);

showToast("🔗","Link berhasil disalin");

});
/*==================================
 ACTIVE HEADING
==================================*/

const headings=document.querySelectorAll("article h2");

const headingObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

headings.forEach(h=>{

h.classList.remove("active-heading");

});

entry.target.classList.add("active-heading");

}

});

},

{

threshold:.55

}

);

headings.forEach(h=>{

headingObserver.observe(h);

});
