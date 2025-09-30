let cont=document.getElementById('cont');
let yesBtn=document.getElementById('yesBtn');
let noBtn=document.getElementById('noBtn');
let klma=document.getElementById('klma');

let contRec=cont.getBoundingClientRect();
let noBtRec=noBtn.getBoundingClientRect();

noBtn.addEventListener('click',()=>{
    let x= Math.floor(Math.random()*(contRec.width-noBtRec.width))+1;

    let y=Math.floor(Math.random()*(contRec.height-noBtRec.height))+1;

    noBtn.style.left=x+'px';
    noBtn.style.top=y+'px';
})

yesBtn.addEventListener('click',()=>{
    klma.innerHTML=` 
<div class="heart">
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>

  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>

  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel soft-pink"></div>

  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>

  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>

  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>

  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>

  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>

  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>

  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel white"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>

  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel soft-pink"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>

  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel pink"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
  <div class="pixel"></div>
</div>
<div class="yestext">
i knew it <i class="fa-regular fa-face-smile-wink"></i>
</div>
`;
})

noBtn.addEventListener('mouseover',()=>{
    let x= Math.floor(Math.random()*(contRec.width-noBtRec.width))+1;

    let y=Math.floor(Math.random()*(contRec.height-noBtRec.height))+1;

    noBtn.style.left=x+'px';
    noBtn.style.top=y+'px';
})