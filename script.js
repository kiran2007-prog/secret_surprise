const yes = document.getElementById("yes");
const no = document.getElementById("no");
const msg = document.getElementById("message");

let size = 20;
let clicks = 0;

no.addEventListener("click",()=>{

clicks++;

size += 15;

yes.style.fontSize=size+"px";
yes.style.padding=(size)+"px "+(size+20)+"px";

if(clicks>=8){

yes.style.position="fixed";
yes.style.left="0";
yes.style.top="0";
yes.style.width="100vw";
yes.style.height="100vh";
yes.style.borderRadius="0";
yes.style.fontSize="80px";
yes.innerHTML="YES ❤️";

no.style.display="none";

}

});

yes.addEventListener("click",()=>{

document.body.innerHTML=`

<div style="display:flex;
justify-content:center;
align-items:center;
flex-direction:column;
height:100vh;
background:linear-gradient(135deg,#ff4d6d,#ff99ac);
color:white;
font-family:Arial;
text-align:center;">

<h1 style="font-size:70px;">❤️ YAYYYYY ❤️</h1>

<h2 style="font-size:45px;margin:20px;">
You Made Me The Happiest Person 🥹
</h2>

<p style="font-size:28px;">
Happy Birthday My Princess 🎂❤️<br><br>

I Promise To Love You Forever 💍💕
</p>

<div style="font-size:80px;margin-top:40px;">
🎉🎂❤️🥳💖🎈
</div>

</div>

`;

});