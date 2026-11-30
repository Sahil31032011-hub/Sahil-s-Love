/* CUSTOMIZE THESE SETTINGS */
const SETTINGS={
 PASSWORD:"love123",
 NAME:"Someone Special",
 OPENING_MESSAGE:"This little surprise was created just for you.",
 LETTER:`Dear Someone Special,

Some people make ordinary days feel special.

This little website is a collection of memories,
music, pictures and a few words.

I hope it brings a smile to your face.

Keep smiling and enjoy this little surprise.

With best wishes,
Sahil 💗`,
 FINAL_MESSAGE:"Thank you for being a special part of this little surprise. Keep smiling! 💗",
 YOUR_NAME:"YOUR NAME", // Replace with your name
 HER_NAME:"HER NAME", // Replace with her name
 NAME_REVEAL_MESSAGE:"A little page made to celebrate a special moment. 💗",
 SPECIAL_MESSAGE:"The wait is over! This little message was saved just for this moment. May your day be full of happiness, laughter and lovely memories. Keep smiling! 💗"
};

/* ADD YOUR OWN PHOTO PATHS AND CAPTIONS */
const PHOTOS=[]; // Existing sample photos removed. New memories can still be pinned by visitors.

/* ADD YOUR OWN VIDEO PATHS AND CAPTIONS */
const VIDEOS=[
 {src:"videos/video1.mp4",caption:"A special video 💕"},
 {src:"videos/video2.mp4",caption:"Another beautiful memory 🌷"}
];

/* MUSIC FILE */
const MUSIC_FILE="music/lovemusic.mp3";
const SPOTIFY_PLAYLIST_URL="https://open.spotify.com/playlist/5HNN0651C5N5zFp7qcI3vM"; // Connected playlist

/* EXTRA CUSTOM SETTINGS */
const COUNTDOWN_TARGET = "2027-01-01T00:00:00+05:30"; // India time; include +05:30 for IST
const COUNTDOWN_LABEL = "Until a day worth celebrating";
const MUSIC_PLAYLIST = [
 {src:MUSIC_FILE,title:"Your special song"}
 // Add more: {src:"music/song2.mp3",title:"Another favourite"}
];
/* EXTRA INTERACTIVE EXPERIENCE CONTENT — customize these arrays */
const SECRET_LETTERS=[
 {title:"A note for a bright day",date:"Whenever you need encouragement",message:"I hope today brings you a reason to smile. Keep learning, growing and being yourself. Your effort matters."},
 {title:"A little reminder",date:"Open whenever you need it",message:"Even ordinary days can hold something good. Take things one step at a time and be kind to yourself."},
 {title:"A note for the future",date:"For another day",message:"May the days ahead bring new discoveries, good memories and opportunities to do things you are proud of."}
];
const MEMORY_QUIZ=[
 {question:"Which memories can this page display?",options:["Photos and videos","Only spreadsheets","Only text files","Weather maps"],answer:0,why:"The page includes a photo gallery and a video gallery."},
 {question:"Which feature reveals notes one at a time?",options:["The message jar","The video player","The countdown clock","The photo viewer"],answer:0,why:"The message jar chooses and displays a note when opened."},
 {question:"What happens when the main countdown reaches zero?",options:["The special message unlocks","The website deletes photos","The music file is removed","The page closes"],answer:0,why:"The main countdown unlocks the special message."},
 {question:"Which folder stores video files?",options:["videos/","photos/","music/","letters/"],answer:0,why:"The project uses the videos/ folder for video files."}
];
const COUNTDOWN_EVENTS=[
 {title:"The special moment",date:COUNTDOWN_TARGET,description:"The main countdown that unlocks the surprise."},
 {title:"A new year",date:"2027-01-01T00:00:00+05:30",description:"A fresh page and new memories."},
 {title:"A future celebration",date:"2027-02-14T00:00:00+05:30",description:"Replace this example date in the code."}
];

const JAR_MESSAGES = [
 "May your days be filled with laughter and calm moments. 💗",
 "Never forget how much good you can bring into the world. ✨",
 "Wishing you confidence for every new adventure. 🌸",
 "You deserve kindness, joy and wonderful memories. 💕",
 "Keep being yourself and keep shining. 🌟",
 "Small moments can become the sweetest memories. 🌷"
];


const music=document.getElementById("backgroundMusic");
music.src=MUSIC_FILE;
document.getElementById("openingTitle").textContent="For "+SETTINGS.NAME;
document.getElementById("openingText").textContent=SETTINGS.OPENING_MESSAGE;
document.getElementById("finalMessage").textContent=SETTINGS.FINAL_MESSAGE;
document.getElementById("yourNameDisplay").textContent=SETTINGS.YOUR_NAME;
document.getElementById("herNameDisplay").textContent=SETTINGS.HER_NAME;
document.getElementById("nameRevealMessage").textContent=SETTINGS.NAME_REVEAL_MESSAGE;

function showNameReveal(){
 showScreen("nameRevealScreen");
 replayNameReveal();
}
function replayNameReveal(){
 const stage=document.querySelector(".name-stage");
 stage.querySelectorAll(".reveal-name,.name-heart").forEach(el=>{
  el.style.animation="none";
  void el.offsetWidth;
  el.style.animation="";
 });
}


/* Persistent Spotify embed URL. */
const SPOTIFY_EMBED_URL="https://open.spotify.com/embed/playlist/5HNN0651C5N5zFp7qcI3vM?utm_source=generator";

/* PASSWORD */
function unlock(){
 const entered=document.getElementById("passwordInput").value;
 if(entered!==SETTINGS.PASSWORD){
  document.getElementById("message").textContent="Incorrect password. Try again.";
  return;
 }
 document.getElementById("message").textContent="";
 showScreen("parallaxScreen");
}
document.getElementById("passwordInput").addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});

/* SCREEN NAVIGATION */
// Keep the hidden parallax iframe idle until the user enters that screen.
const parallaxFrameForIdle=document.getElementById("parallaxJourneyFrame");
if(parallaxFrameForIdle){
 parallaxFrameForIdle.addEventListener("load",()=>{
  const active=document.getElementById("parallaxScreen");
  if(!active||!active.classList.contains("active")){
   parallaxFrameForIdle.contentWindow.postMessage({type:"sahils-love-parallax-pause"},"*");
  }
 },{once:true});
}

const screenHistory=[];
function goBack(){const previous=screenHistory.pop();if(previous)showScreen(previous,false);}
function showScreen(id,remember=true){
 const current=document.querySelector(".screen.active");
 const parallaxFrame=document.getElementById("parallaxJourneyFrame");
 // Stop the SVG animation while its screen is hidden; it is expensive to keep
 // dozens of scroll-linked and twinkling animations running in the background.
 if(current&&current.id==="parallaxScreen"&&parallaxFrame){
  parallaxFrame.contentWindow.postMessage({type:"sahils-love-parallax-pause"},"*");
 }
 if(remember&&current&&current.id!==id)screenHistory.push(current.id);
 const backButton=document.getElementById("globalBackButton");
 if(backButton)backButton.hidden=screenHistory.length===0;
 document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
 document.getElementById(id).classList.add("active");
 if(id==="parallaxScreen"&&parallaxFrame){
  // Resume the existing scene without rebuilding ScrollTrigger or jumping the page.
  requestAnimationFrame(()=>parallaxFrame.contentWindow.postMessage({type:"sahils-love-parallax-resume"},"*"));
 }
 if(id==="albumScreen"){if(!document.querySelector("#albumGrid li"))buildAlbum();requestAnimationFrame(()=>initAlbumScrollAnimation())}
 const homeButton=document.getElementById("homeNavButton");
 if(homeButton)homeButton.classList.toggle("is-visible",!["lockScreen","openingScreen"].includes(id));
 window.scrollTo({top:0,behavior:"auto"});
 if(id==="letterScreen")startTypewriter();
 if(id==="envelopeScreen")resetEnvelopeLetter();
 if(id!=="envelopeScreen"){stopEnvelopeTyping();stopLetterParticles();}
 if(id==="countdownScreen" && specialMessageUnlocked && !specialMessageShown)showSpecialMessage(true);
 if(id!=="videoScreen")document.querySelectorAll("#videoGallery video").forEach(v=>v.pause());
 if(id!=="photoScreen")stopSlideshow();
 if(id!=="cinematicScreen")pauseCinematicShow();
}

/* ENVELOPE LETTER: layered cinematic animations and accessible keyboard controls. */
let envelopeTypingTimer=null,envelopeTypingIndex=0,envelopeTypingActive=false,letterParticleTimer=null;
function resetEnvelopeLetter(){
 stopEnvelopeTyping();stopLetterParticles();
 const envelope=document.getElementById("interactiveEnvelope"),text=document.getElementById("envelopeTypedText");
 const cursor=document.getElementById("envelopeTypingCursor"),signature=document.getElementById("envelopeSignature");
 const next=document.getElementById("envelopeContinue"),hint=document.getElementById("envelopeTypingHint");
 const scene=document.getElementById("letterScene"),atmosphere=document.getElementById("letterAtmosphere");
 if(!envelope||!text)return;
 envelope.classList.remove("is-open","letter-finished");
 if(scene)scene.classList.remove("letter-reveal","music-playing");
 envelope.setAttribute("aria-expanded","false");text.textContent="";
 if(cursor)cursor.style.display="none";if(signature)signature.classList.remove("show");
 if(next){next.hidden=true;next.classList.remove("letter-button-reveal")}
 if(hint)hint.textContent="Tap the envelope to open your letter.";
 const secret=document.getElementById("letterSecretLine");if(secret)secret.classList.remove("show");
 const heart=document.getElementById("letterCinematicHeart");if(heart)heart.classList.remove("show");
 if(atmosphere)atmosphere.querySelectorAll(".letter-petal,.letter-spark").forEach(node=>node.remove());
}
function stopEnvelopeTyping(){if(envelopeTypingTimer!==null){clearTimeout(envelopeTypingTimer);envelopeTypingTimer=null}envelopeTypingActive=false}
function stopLetterParticles(){if(letterParticleTimer!==null){clearInterval(letterParticleTimer);letterParticleTimer=null}}
function launchLetterParticles(){
 const atmosphere=document.getElementById("letterAtmosphere");if(!atmosphere)return;
 stopLetterParticles();
 const makeParticle=()=>{
  const node=document.createElement("span"),petal=Math.random()>.35;
  node.className=petal?"letter-petal":"letter-spark";
  node.textContent=petal?["🌸","🌷","💗"][Math.floor(Math.random()*3)]:["✦","✧","·"][Math.floor(Math.random()*3)];
  node.style.left=(4+Math.random()*92)+"%";node.style.animationDuration=(5+Math.random()*5)+"s";
  node.style.fontSize=(12+Math.random()*12)+"px";atmosphere.appendChild(node);setTimeout(()=>node.remove(),10500);
 };
 for(let i=0;i<12;i++)setTimeout(makeParticle,i*170);
 letterParticleTimer=setInterval(makeParticle,650);
}
function syncLetterMusic(){
 const audio=document.getElementById("backgroundMusic"),scene=document.getElementById("letterScene");
 if(scene&&audio)scene.classList.toggle("music-playing",!audio.paused&&!audio.ended);
}
const letterMusic=document.getElementById("backgroundMusic");
if(letterMusic)["play","pause","ended"].forEach(eventName=>letterMusic.addEventListener(eventName,syncLetterMusic));
function openEnvelopeLetter(){
 const envelope=document.getElementById("interactiveEnvelope");
 if(!envelope||envelope.classList.contains("is-open"))return;
 envelope.classList.add("is-open");envelope.setAttribute("aria-expanded","true");
 const text=document.getElementById("envelopeTypedText"),cursor=document.getElementById("envelopeTypingCursor");
 const hint=document.getElementById("envelopeTypingHint"),signature=document.getElementById("envelopeSignature");
 const next=document.getElementById("envelopeContinue"),scene=document.getElementById("letterScene");
 const heart=document.getElementById("letterCinematicHeart"),secret=document.getElementById("letterSecretLine");
 text.textContent="";cursor.style.display="inline-block";signature.classList.remove("show");if(secret)secret.classList.remove("show");
 next.hidden=true;envelopeTypingIndex=0;envelopeTypingActive=true;hint.textContent="The letter is opening...";
 syncLetterMusic();launchLetterParticles();
 const typeNext=()=>{
  if(!envelopeTypingActive||!envelope.classList.contains("is-open"))return;
  if(envelopeTypingIndex<SETTINGS.LETTER.length){
   text.textContent+=SETTINGS.LETTER.charAt(envelopeTypingIndex++);
   envelopeTypingTimer=setTimeout(typeNext,44);
  }else{
   envelopeTypingTimer=null;envelopeTypingActive=false;cursor.style.display="none";
   signature.classList.add("show");envelope.classList.add("letter-finished");
   if(scene)scene.classList.add("letter-reveal");if(heart)heart.classList.add("show");
   if(secret)setTimeout(()=>secret.classList.add("show"),700);
   hint.textContent="A little message, written just for you.";next.hidden=false;
   setTimeout(()=>{if(next.isConnected)next.classList.add("letter-button-reveal")},120);
  }
 };
 hint.textContent="Your letter is being written...";envelopeTypingTimer=setTimeout(typeNext,1150);
}
const interactiveEnvelope=document.getElementById("interactiveEnvelope");
if(interactiveEnvelope){
 interactiveEnvelope.addEventListener("click",openEnvelopeLetter);
 interactiveEnvelope.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openEnvelopeLetter()}});
}
const letterConstellation=document.getElementById("letterConstellation");
if(letterConstellation&&typeof SETTINGS!=="undefined"){
 const first=SETTINGS.YOUR_NAME&&SETTINGS.YOUR_NAME!=="YOUR NAME"?SETTINGS.YOUR_NAME:"Sahil";
 const second=SETTINGS.HER_NAME&&SETTINGS.HER_NAME!=="HER NAME"?SETTINGS.HER_NAME:"Special Star";
 letterConstellation.textContent=first+" ✦ "+second;
}
if(typeof PHOTOS!=="undefined"&&PHOTOS.length){
 const cards=document.querySelectorAll("#letterAtmosphere .letter-photo");
 PHOTOS.slice(0,2).forEach((photo,index)=>{
  const card=cards[index];if(!card||!photo||!photo.src)return;
  card.textContent="";const image=document.createElement("img");image.src=photo.src;image.alt=photo.caption||"A saved memory";
  const caption=document.createElement("small");caption.textContent=photo.caption||"a little memory";card.append(image,caption);card.classList.add("has-real-photo");
 });
}

/* TYPEWRITER LETTER */
let typingTimer=null,typingIndex=0,isTyping=false;
function startTypewriter(){
 clearInterval(typingTimer);
 const target=document.getElementById("letterContent");
 target.textContent="";
 typingIndex=0;
 document.getElementById("letterNext").style.display="none";
 document.getElementById("skipTyping").style.display="inline-block";
 document.getElementById("letterCursor").style.display="inline-block";
 isTyping=true;
 const text=SETTINGS.LETTER;
 typingTimer=setInterval(()=>{
  if(typingIndex<text.length){
   target.textContent+=text.charAt(typingIndex++);
  }else finishTyping();
 },45);
}
function finishTyping(){
 if(!isTyping)return;
 clearInterval(typingTimer);
 typingTimer=null;
 document.getElementById("letterContent").textContent=SETTINGS.LETTER;
 document.getElementById("letterNext").style.display="inline-block";
 document.getElementById("skipTyping").style.display="none";
 document.getElementById("letterCursor").style.display="none";
 isTyping=false;
}

/* BUILD PHOTO GALLERY */
const photoGallery=document.getElementById("photoGallery");
PHOTOS.forEach(photo=>{
 const card=document.createElement("div");card.className="photo-card";
 const img=document.createElement("img");img.src=photo.src;img.alt=photo.caption;img.loading="lazy";
 img.addEventListener("click",()=>openViewer(photo.src,photo.caption));
 const caption=document.createElement("div");caption.className="caption";caption.textContent=photo.caption;
 card.append(img,caption);photoGallery.appendChild(card);
});

/* FULL-SCREEN MEMORY VIEWER */
let viewerIndex=0,viewerTouchStartX=0,viewerTouchStartY=0;
function renderViewerPhoto(){
 const photo=PHOTOS[viewerIndex];if(!photo)return;
 document.getElementById("viewerImage").src=photo.src;
 document.getElementById("viewerImage").alt=photo.caption||"Memory";
 document.getElementById("viewerCaption").textContent=photo.caption||"A memory to keep";
 document.getElementById("viewerDate").textContent=photo.date||"A date to remember";
 document.getElementById("viewerNote").textContent=photo.note||photo.handwrittenNote||"Some moments deserve a little place in our hearts.";
 document.getElementById("viewerBackTitle").textContent=photo.caption||"A little story";
 document.getElementById("viewerBackStory").textContent=photo.story||photo.note||photo.handwrittenNote||"Some moments deserve a little place in our hearts.";
 document.getElementById("viewerBackLocation").textContent=photo.location?"⌖ "+photo.location:"";
 document.getElementById("viewerBackAuthor").textContent=photo.author?"Written by "+photo.author:"";
 flipViewerCard(false);
 document.getElementById("viewer").setAttribute("aria-label","Memory "+(viewerIndex+1)+" of "+PHOTOS.length);
}
function flipViewerCard(force){
 const card=document.getElementById("viewerFlipCard");
 if(!card)return;
 const next=typeof force==="boolean"?force:!card.classList.contains("is-flipped");
 card.classList.toggle("is-flipped",next);
}
const viewerFront=document.getElementById("viewerFront");
viewerFront.addEventListener("click",()=>flipViewerCard());
viewerFront.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();flipViewerCard();}});
function openViewer(src,caption=""){
 const found=PHOTOS.findIndex(photo=>photo.src===src);
 viewerIndex=found>=0?found:0;
 if(found<0&&caption)PHOTOS[viewerIndex]={...PHOTOS[viewerIndex],caption};
 renderViewerPhoto();
 const viewer=document.getElementById("viewer");viewer.classList.add("open");viewer.style.display="flex";
 document.body.style.overflow="hidden";
 document.getElementById("viewerClose").focus({preventScroll:true});
}
function stepViewer(direction){
 if(!PHOTOS.length)return;
 viewerIndex=(viewerIndex+direction+PHOTOS.length)%PHOTOS.length;
 renderViewerPhoto();
}
function closeViewer(){
 const viewer=document.getElementById("viewer");viewer.classList.remove("open");viewer.style.display="none";
 document.getElementById("viewerImage").src="";
 document.body.style.overflow="";
}
function removeCurrentViewerMemory(){
 const photo=PHOTOS[viewerIndex];
 if(!photo)return;
 removeMemory(photo);
 closeViewer();
}
document.addEventListener("keydown",event=>{
 const viewer=document.getElementById("viewer");
 if(!viewer||!viewer.classList.contains("open"))return;
 if(event.key==="Escape")closeViewer();
 if(event.key==="ArrowRight")stepViewer(1);
 if(event.key==="ArrowLeft")stepViewer(-1);
});
const memoryViewer=document.getElementById("viewer");
memoryViewer.addEventListener("touchstart",event=>{
 const touch=event.changedTouches[0];viewerTouchStartX=touch.clientX;viewerTouchStartY=touch.clientY;
},{passive:true});
memoryViewer.addEventListener("touchend",event=>{
 const touch=event.changedTouches[0],dx=touch.clientX-viewerTouchStartX,dy=touch.clientY-viewerTouchStartY;
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.25)stepViewer(dx<0?1:-1);
},{passive:true});

/* BUILD VIDEO GALLERY */
const videoGallery=document.getElementById("videoGallery");
VIDEOS.forEach(video=>{
 const card=document.createElement("div");card.className="video-card";
 const player=document.createElement("video");
 player.src=video.src;player.controls=true;player.playsInline=true;player.preload="metadata";
 const caption=document.createElement("div");caption.className="caption";caption.textContent=video.caption;
 card.append(player,caption);videoGallery.appendChild(card);
});

/* Persistent Spotify player: one iframe is shared across every screen.
   Browsers/Spotify require a user gesture for playback; autoplay cannot be guaranteed. */

function syncMusicToggle(isOn){
 const button=document.getElementById("memoryMusicToggle");
 const dock=document.getElementById("globalSpotifyDock");
 if(button){
  button.textContent=isOn?"♫ Spotify: ON — TURN OFF":"♫ Spotify: OFF — TURN ON";
  button.setAttribute("aria-pressed",String(isOn));
 }
 if(!dock)return;
 if(!isOn){dock.replaceChildren();dock.hidden=true;return}
 dock.hidden=false;
 if(dock.querySelector("iframe"))return;
 const embed=document.createElement("iframe");
 embed.title="Spotify background playlist player";
 embed.src=SPOTIFY_EMBED_URL;
 embed.width="320";embed.height="152";
 embed.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
 embed.loading="eager";embed.style.border="0";embed.style.borderRadius="12px";
 embed.setAttribute("allowfullscreen","");
 dock.appendChild(embed);
}
function toggleMusic(){
 const button=document.getElementById("memoryMusicToggle");
 const isOn=button?.getAttribute("aria-pressed")==="true";
 syncMusicToggle(!isOn);
}


/* Drag the floating Spotify player with its MOVE handle. */
(function enableSpotifyDragging(){
 const dock=document.getElementById("globalSpotifyDock");
 const handle=dock?.querySelector(".spotify-drag-handle");
 if(!dock||!handle)return;
 let dragging=false,startX=0,startY=0,originX=0,originY=0;
 handle.addEventListener("pointerdown",event=>{
  if(event.button!==undefined&&event.button!==0)return;
  const rect=dock.getBoundingClientRect();
  dragging=true;startX=event.clientX;startY=event.clientY;
  originX=rect.left;originY=rect.top;
  dock.style.left=rect.left+"px";dock.style.top=rect.top+"px";
  dock.style.right="auto";dock.style.bottom="auto";
  handle.setPointerCapture?.(event.pointerId);
  event.preventDefault();
 });
 handle.addEventListener("pointermove",event=>{
  if(!dragging)return;
  const maxX=Math.max(0,window.innerWidth-dock.offsetWidth);
  const maxY=Math.max(0,window.innerHeight-dock.offsetHeight);
  const x=Math.min(maxX,Math.max(0,originX+event.clientX-startX));
  const y=Math.min(maxY,Math.max(23,originY+event.clientY-startY));
  dock.style.left=x+"px";dock.style.top=y+"px";
 });
 const stop=()=>{dragging=false};
 handle.addEventListener("pointerup",stop);
 handle.addEventListener("pointercancel",stop);
 handle.addEventListener("keydown",event=>{
  if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key))return;
  event.preventDefault();
  const rect=dock.getBoundingClientRect();
  const step=event.shiftKey?30:10;
  const dx=event.key==="ArrowLeft"?-step:event.key==="ArrowRight"?step:0;
  const dy=event.key==="ArrowUp"?-step:event.key==="ArrowDown"?step:0;
  const x=Math.min(Math.max(0,rect.left+dx),Math.max(0,window.innerWidth-dock.offsetWidth));
  const y=Math.min(Math.max(23,rect.top+dy),Math.max(23,window.innerHeight-dock.offsetHeight));
  dock.style.left=x+"px";dock.style.top=y+"px";dock.style.right="auto";dock.style.bottom="auto";
 });
})();

/* SLIDESHOW */
let slideshowTimer=null,slideshowIndex=0;
function startSlideshow(){
 if(!PHOTOS.length)return;
 stopSlideshow();slideshowIndex=0;showSlide();
 slideshowTimer=setInterval(()=>{slideshowIndex=(slideshowIndex+1)%PHOTOS.length;showSlide()},3000);
}
function showSlide(){const photo=PHOTOS[slideshowIndex];openViewer(photo.src,photo.caption)}
function stopSlideshow(){
 if(slideshowTimer){clearInterval(slideshowTimer);slideshowTimer=null}
 closeViewer();
}

/* FLOATING PARTICLES: capped and paused when the page is hidden. */
const particles=["💗","💕","✨","🌸","💖","🌹"];
const MAX_PARTICLES=12;
let particleTimer=null;
function createParticle(){
 if(document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 if(document.querySelectorAll(".particle").length>=MAX_PARTICLES)return;
 const el=document.createElement("div");el.className="particle";
 el.textContent=particles[Math.floor(Math.random()*particles.length)];
 el.style.left=Math.random()*100+"vw";
 el.style.fontSize=(15+Math.random()*22)+"px";
 const duration=5+Math.random()*6;
 el.style.animationDuration=duration+"s";
 document.body.appendChild(el);
 window.setTimeout(()=>el.remove(),duration*1000);
}
function startParticleEffects(){
 if(particleTimer===null && !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  particleTimer=window.setInterval(createParticle,1400);
 }
}
function stopParticleEffects(){
 if(particleTimer!==null){clearInterval(particleTimer);particleTimer=null}
}
document.addEventListener("visibilitychange",()=>{
 if(document.hidden)stopParticleEffects();else startParticleEffects();
});
startParticleEffects();


/* NEW FEATURE LOGIC */
function toggleSecret(){
 const panel=document.getElementById("secretReveal");
 panel.hidden=!panel.hidden;
 if(!panel.hidden)panel.classList.add("reveal");
}
function drawJarMessage(){
 const message=document.getElementById("jarMessage");
 if(!JAR_MESSAGES.length)return;
 let choice=Math.floor(Math.random()*JAR_MESSAGES.length);
 if(JAR_MESSAGES.length>1 && message.dataset.last!==undefined && choice===Number(message.dataset.last))choice=(choice+1)%JAR_MESSAGES.length;
 message.dataset.last=String(choice);
 message.textContent=JAR_MESSAGES[choice];
 message.classList.remove("reveal");void message.offsetWidth;message.classList.add("reveal");
}
function buildTimeline(){
 const timeline=document.getElementById("memoryTimeline");
 if(!timeline)return;
 timeline.innerHTML="";
 PHOTOS.forEach((photo,index)=>{
  const item=document.createElement("article");item.className="timeline-item";
  const heading=document.createElement("strong");heading.textContent=photo.date||("Memory "+(index+1));
  const caption=document.createElement("p");caption.textContent=photo.caption||"A moment to remember";
  const image=document.createElement("img");image.src=photo.src;image.alt=photo.caption||"Memory";image.loading="lazy";
  item.append(heading,caption,image);timeline.appendChild(item);
 });
}
buildTimeline();

/* ULTIMATE EXPERIENCE FEATURE LOGIC */
function buildMemoryWall(){
 const wall=document.getElementById("memoryWall");
 if(!wall)return;
 wall.innerHTML="";
 if(!Array.isArray(PHOTOS)||!PHOTOS.length){wall.textContent="Add photos to the PHOTOS collection to create your memory clothesline.";return}
 const makeTrack=(photos,direction)=>{
  const track=document.createElement("div");track.className="rassi-track";
  track.setAttribute("aria-label",direction==="left"?"Photos moving left":"Photos moving right");
  const rope=document.createElementNS("http://www.w3.org/2000/svg","svg");
  rope.setAttribute("class","rassi-rope");rope.setAttribute("viewBox","0 0 1000 44");rope.setAttribute("preserveAspectRatio","none");rope.setAttribute("aria-hidden","true");
  const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d","M0,5 Q500,43 1000,5");rope.setAttribute("viewBox","0 0 1000 120");rope.setAttribute("preserveAspectRatio","none");rope.style.height="76px";rope.appendChild(path);track.appendChild(rope);
  for(let bulb=0;bulb<15;bulb++){
   const light=document.createElement("span");light.className="rassi-bulb";
   light.style.setProperty("--bulb-x",(4+bulb*6.5)+"%");
   light.style.setProperty("--bulb-delay",(-Math.random()*2.2)+"s");
   track.appendChild(light);
  }
  /* Lightweight Verlet rope. Pointer input creates an impulse; the rope then settles naturally. */
  const reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reducedMotion){
   const segmentCount=18,points=[],previous=[],rest=1000/segmentCount;
   for(let n=0;n<=segmentCount;n++){const px=n*rest,py=5+30*Math.sin(Math.PI*n/segmentCount);points.push({x:px,y:py});previous.push({x:px,y:py})}
   let dragging=false,lastPointer=null,frame=0,lastTime=0,lastPaint=0,energy=1;
   const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
   const solve=()=>{
    points[0].x=0;points[0].y=5;points[segmentCount].x=1000;points[segmentCount].y=5;
    for(let pass=0;pass<4;pass++){
     for(let n=0;n<segmentCount;n++){
      const a=points[n],b=points[n+1],dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy)||1,diff=(dist-rest)/dist;
      if(n===0){b.x-=dx*diff;b.y-=dy*diff}
      else if(n+1===segmentCount){a.x+=dx*diff;a.y+=dy*diff}
      else{const ox=dx*diff*.5,oy=dy*diff*.5;a.x+=ox;a.y+=oy;b.x-=ox;b.y-=oy}
     }
     points[0].x=0;points[0].y=5;points[segmentCount].x=1000;points[segmentCount].y=5;
    }
   };
   const draw=()=>{
    let d="M0,5";
    for(let n=1;n<segmentCount;n++){const midX=(points[n].x+points[n+1].x)/2,midY=(points[n].y+points[n+1].y)/2;d+=" Q"+points[n].x.toFixed(1)+","+points[n].y.toFixed(1)+" "+midX.toFixed(1)+","+midY.toFixed(1)}
    d+=" Q"+points[segmentCount].x.toFixed(1)+","+points[segmentCount].y.toFixed(1)+" 1000,5";
    path.setAttribute("d",d);
    /* Each card hangs from its nearest rope point and follows the local rope angle. */
    const cards=row.querySelectorAll(".hanging-photo");
    const trackWidth=Math.max(track.clientWidth,1);
    cards.forEach(card=>{
     const rect=card.getBoundingClientRect();
     const x=clamp(((rect.left+rect.width/2-track.getBoundingClientRect().left)/trackWidth)*1000,0,1000);
     const index=clamp(Math.round(x/1000*segmentCount),1,segmentCount-1);
     const p=points[index],before=points[index-1],after=points[index+1];
     const angle=clamp(Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI,-12,12);
     const base=5+30*Math.sin(Math.PI*index/segmentCount);
     card.style.setProperty("--rope-angle",angle.toFixed(2)+"deg");
     card.style.setProperty("--rope-drop",clamp((p.y-base)*.42,-12,30).toFixed(1)+"px");
    });
   };
   const animate=(time)=>{
    frame=0;
    if(time-lastPaint<30){frame=requestAnimationFrame(animate);return}
    const dt=lastTime?Math.min(1.6,(time-lastTime)/16.67):1;lastTime=time;lastPaint=time;energy=0;
    for(let n=1;n<segmentCount;n++){
     const p=points[n],old=previous[n],vx=(p.x-old.x)*.97,vy=(p.y-old.y)*.97;
     previous[n].x=p.x;previous[n].y=p.y;p.x+=vx*dt;p.y+=vy*dt+.07*dt*dt;
     p.y=clamp(p.y,3,100);energy+=Math.abs(vx)+Math.abs(vy);
    }
    solve();draw();
    if(dragging||energy>.35){frame=requestAnimationFrame(animate)}else{lastTime=0}
   };
   const wake=()=>{if(!frame)frame=requestAnimationFrame(animate)};
   const locate=event=>{const rect=track.getBoundingClientRect();return{x:clamp((event.clientX-rect.left)/Math.max(rect.width,1)*1000,0,1000),y:clamp(event.clientY-rect.top,0,100)}};
   track.addEventListener("pointermove",event=>{
    if(!dragging)return;
    const pos=locate(event),idx=Math.round(pos.x/1000*segmentCount);
    if(lastPointer){
     const dx=pos.x-lastPointer.x,dy=pos.y-lastPointer.y;
     for(let n=Math.max(1,idx-3);n<=Math.min(segmentCount-1,idx+3);n++){
      const weight=1-Math.abs(n-idx)/4;
      previous[n].x-=clamp(dx*.16*weight,-10,10);
      previous[n].y-=clamp(dy*.20*weight,-14,14);
     }
    }
    lastPointer=pos;wake();
   },{passive:true});
   track.addEventListener("pointerdown",event=>{
    if(event.target.closest(".hanging-photo"))return;
    dragging=true;lastPointer=locate(event);
    if(event.pointerType==="mouse")track.setPointerCapture(event.pointerId);
    wake();
   });
   const release=()=>{dragging=false;lastPointer=null;wake()};
   track.addEventListener("pointerup",release);track.addEventListener("pointercancel",release);
   track.addEventListener("pointerleave",()=>{if(dragging)release()});
  }
  const row=document.createElement("div");row.className="rassi-row "+(direction==="left"?"move-left":"move-right");
  const addCard=(photo,index,copy)=>{
   const wrap=document.createElement("div");wrap.className="hanging-memory";
   const card=document.createElement("button");card.type="button";card.className="hanging-photo";card.setAttribute("aria-label","Open memory: "+(photo.caption||("Memory "+(index+1))));
   if(copy)card.tabIndex=-1;
   const img=document.createElement("img");img.src=photo.src;img.alt=photo.caption||"Memory";img.loading="lazy";
   const title=document.createElement("strong");title.textContent=photo.caption||("Memory "+(index+1));
   const date=document.createElement("small");date.textContent=photo.date||("Memory "+(index+1));
   card.append(img,title,date);card.addEventListener("click",()=>openViewer(photo.src,photo.caption||"Memory"));
   wrap.appendChild(card);
   row.appendChild(wrap);
  };
  photos.forEach((photo,index)=>addCard(photo,index,false));
  photos.forEach((photo,index)=>addCard(photo,index,true));
  track.appendChild(row);return track;
 };
 const first=PHOTOS.slice();
 const second=PHOTOS.slice().reverse();
 wall.append(makeTrack(first,"left"),makeTrack(second,"right"));
}
let windGustTimer=null;
function startMemoryWallWind(){
 if(windGustTimer)clearInterval(windGustTimer);
 windGustTimer=setInterval(()=>{
  const tracks=document.querySelectorAll("#memoryWall .rassi-track");
  tracks.forEach(track=>{track.classList.remove("wind-gust");void track.offsetWidth;track.classList.add("wind-gust")});
  setTimeout(()=>document.querySelectorAll("#memoryWall .rassi-track").forEach(track=>track.classList.remove("wind-gust")),2100);
 },11000);
}
const REMOVED_DEFAULT_MEMORIES_KEY="sahils-love-removed-default-memories-v1";
function getRemovedDefaultMemorySources(){
 try{return JSON.parse(localStorage.getItem(REMOVED_DEFAULT_MEMORIES_KEY)||"[]")}catch(error){return []}
}
function buildMemoryManager(){
 const manager=document.getElementById("memoryManager");
 if(!manager)return;
 manager.replaceChildren();
 const heading=document.createElement("h3");heading.textContent="Manage memories";
 const note=document.createElement("p");note.className="memory-manager-note";note.textContent="Remove a saved photo here. This only changes this browser/device.";
 manager.append(heading,note);
 if(!PHOTOS.length){const empty=document.createElement("p");empty.textContent="No memories to manage.";manager.appendChild(empty);return}
 PHOTOS.forEach((photo,index)=>{
  const item=document.createElement("div");item.className="memory-manager-item";
  const details=document.createElement("div");details.className="memory-manager-details";
  const name=document.createElement("strong");name.textContent=photo.caption||("Memory "+(index+1));
  const kind=document.createElement("small");kind.textContent=photo.localMemory?"Uploaded on this device":"Default website photo";
  details.append(name,kind);
  const button=document.createElement("button");button.type="button";button.className="memory-manager-remove";button.textContent="Remove";
  button.addEventListener("click",()=>removeMemory(photo));
  item.append(details,button);manager.appendChild(item);
 });
}
async function removeMemory(photo){
 if(!photo||!confirm("Remove this memory from this browser/device?"))return false;
 try{
  if(photo.localMemory&&Number.isInteger(photo.id)){
   const db=await openMemoryDatabase();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction("memories","readwrite");
    tx.objectStore("memories").delete(photo.id);
    tx.oncomplete=()=>{db.close();resolve()};
    tx.onerror=()=>{db.close();reject(tx.error)};
    tx.onabort=()=>{db.close();reject(tx.error)};
   });
  }else{
   const removed=getRemovedDefaultMemorySources();
   if(!removed.includes(photo.src)){removed.push(photo.src);localStorage.setItem(REMOVED_DEFAULT_MEMORIES_KEY,JSON.stringify(removed))}
  }
  const index=PHOTOS.indexOf(photo);
  if(index<0)return false;
  PHOTOS.splice(index,1);
  if(viewerIndex>=PHOTOS.length)viewerIndex=Math.max(0,PHOTOS.length-1);
  if(photo.localMemory&&photo.src.startsWith("blob:"))URL.revokeObjectURL(photo.src);
  buildMemoryWall();buildTimeline();renderCinemaSlide();buildMemoryManager();refreshNewFeatures();
  if(document.getElementById("pinMemoryStatus"))document.getElementById("pinMemoryStatus").textContent="Memory removed.";
  return true;
 }catch(error){
  console.error("Memory removal failed:",error);
  alert("Could not remove this memory. Please check browser storage permissions and try again.");
  return false;
 }
}
const MEMORY_DB_NAME="sahils-love-memories-v1";
function openMemoryDatabase(){
 return new Promise((resolve,reject)=>{
  if(!("indexedDB" in window)){reject(new Error("This browser does not support local photo storage."));return}
  const request=indexedDB.open(MEMORY_DB_NAME,1);
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("memories"))db.createObjectStore("memories",{keyPath:"id",autoIncrement:true})};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("Could not open local memory storage."));
 });
}
async function loadSavedMemories(){
 try{
  const db=await openMemoryDatabase();
  const clearedFlag="sahils-love-existing-memory-photos-cleared-v1";
  /* One-time cleanup: remove photos that were already saved before this update.
     New photos pinned after this cleanup will continue to persist normally. */
  if(localStorage.getItem(clearedFlag)!=="yes"){
   await new Promise((resolve,reject)=>{
    const tx=db.transaction("memories","readwrite");
    tx.objectStore("memories").clear();
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
   });
   localStorage.setItem(clearedFlag,"yes");
  }
  db.close();
  buildMemoryWall();buildTimeline();renderCinemaSlide();buildMemoryManager();startMemoryWallWind();
 }catch(error){
  console.warn("Saved memories cleanup could not complete:",error);
  buildMemoryWall();buildTimeline();buildMemoryManager();startMemoryWallWind();
 }
}
function togglePinMemoryForm(){
 const form=document.getElementById("pinMemoryForm");
 form.hidden=!form.hidden;
 if(!form.hidden)document.getElementById("memoryUpload").focus();
}
document.getElementById("pinMemoryForm").addEventListener("submit",async event=>{
 event.preventDefault();
 const status=document.getElementById("pinMemoryStatus"),file=document.getElementById("memoryUpload").files[0];
 if(!file){status.textContent="Choose a photo first.";return}
 if(!file.type.startsWith("image/")){status.textContent="Please choose an image file.";return}
 if(file.size>5*1024*1024){status.textContent="Choose an image smaller than 5 MB.";return}
 const caption=document.getElementById("memoryCaptionInput").value.trim();
 if(!caption){status.textContent="Add a caption before pinning.";return}
 const record={image:file,caption,date:document.getElementById("memoryDateInput").value||new Date().toISOString().slice(0,10),story:document.getElementById("memoryStoryInput").value.trim(),location:document.getElementById("memoryLocationInput").value.trim(),author:document.getElementById("memoryAuthorInput").value.trim(),createdAt:Date.now()};
 status.textContent="Saving your memory...";
 try{
  const db=await openMemoryDatabase();
  const savedId=await new Promise((resolve,reject)=>{
   const tx=db.transaction("memories","readwrite");
   const request=tx.objectStore("memories").add(record);
   let key=null;request.onsuccess=()=>{key=request.result};
   tx.oncomplete=()=>resolve(key);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
  });
  db.close();
  const src=URL.createObjectURL(file);
  PHOTOS.push({id:savedId,src,caption:record.caption,date:record.date,note:record.story,story:record.story,location:record.location,author:record.author,localMemory:true});
  buildMemoryWall();startMemoryWallWind();refreshNewFeatures();
  document.getElementById("pinMemoryForm").reset();
  status.textContent="Pinned to the memory rope. It will stay in this browser after refresh.";
 }catch(error){console.error(error);status.textContent="Could not save this photo. Browser storage may be full or unavailable."}
});

function buildSecretLetters(){const list=document.getElementById("secretLetterList");if(!list)return;SECRET_LETTERS.forEach((letter,i)=>{const card=document.createElement("button");card.type="button";card.className="secret-letter-card";const icon=document.createElement("span");icon.textContent="💌";const title=document.createElement("strong");title.textContent=letter.title||("Secret letter "+(i+1));const date=document.createElement("small");date.textContent=letter.date||"A note for you";card.append(icon,title,date);card.onclick=()=>{const panel=document.getElementById("secretLetterReading");panel.hidden=false;panel.textContent=(letter.title||"A little note")+"\n\n"+(letter.message||"")};list.append(card)})}
let quizIndex=0,quizScore=0,quizAnswered=false;
function startMemoryQuiz(){quizIndex=0;quizScore=0;renderMemoryQuiz()}
function renderMemoryQuiz(){const q=MEMORY_QUIZ[quizIndex],progress=document.getElementById("quizProgress"),question=document.getElementById("quizQuestion"),options=document.getElementById("quizOptions"),feedback=document.getElementById("quizFeedback"),next=document.getElementById("quizNext"),restart=document.getElementById("quizRestart");if(!q){progress.textContent="Quiz complete";question.textContent="Your score: "+quizScore+" / "+MEMORY_QUIZ.length;options.innerHTML="";feedback.textContent="Thanks for playing.";next.hidden=true;restart.hidden=false;return}progress.textContent="Question "+(quizIndex+1)+" of "+MEMORY_QUIZ.length;question.textContent=q.question;options.innerHTML="";feedback.textContent="";next.hidden=true;restart.hidden=true;quizAnswered=false;q.options.forEach((label,i)=>{const btn=document.createElement("button");btn.type="button";btn.className="quiz-option";btn.textContent=label;btn.onclick=()=>{if(quizAnswered)return;quizAnswered=true;const correct=i===q.answer;if(correct)quizScore++;[...options.children].forEach((b,j)=>{b.disabled=true;if(j===q.answer)b.classList.add("selected-correct");else if(j===i)b.classList.add("selected-wrong")});feedback.textContent=(correct?"That's right. ":"Not quite. ")+q.why;next.textContent=quizIndex===MEMORY_QUIZ.length-1?"SEE RESULTS":"NEXT QUESTION";next.hidden=false};options.append(btn)})}
function nextQuizQuestion(){if(!quizAnswered)return;quizIndex++;renderMemoryQuiz()}
let cinemaIndex=0,cinemaTimer=null;
function renderCinemaSlide(){if(!PHOTOS.length){document.getElementById("cinemaCaption").textContent="Add photos to PHOTOS in index.html.";document.getElementById("cinemaImage").removeAttribute("src");return}const photo=PHOTOS[cinemaIndex%PHOTOS.length];document.getElementById("cinemaImage").src=photo.src;document.getElementById("cinemaCaption").textContent=photo.caption||"A memory"}
function nextCinemaSlide(){if(!PHOTOS.length)return;cinemaIndex=(cinemaIndex+1)%PHOTOS.length;renderCinemaSlide()}
function previousCinemaSlide(){if(!PHOTOS.length)return;cinemaIndex=(cinemaIndex-1+PHOTOS.length)%PHOTOS.length;renderCinemaSlide()}
function startCinematicShow(){if(!PHOTOS.length)return;pauseCinematicShow();renderCinemaSlide();cinemaTimer=setInterval(nextCinemaSlide,4000)}
function pauseCinematicShow(){if(cinemaTimer){clearInterval(cinemaTimer);cinemaTimer=null}}
function buildEventCountdowns(){const list=document.getElementById("eventCountdownList");COUNTDOWN_EVENTS.forEach((event,i)=>{const card=document.createElement("article");card.className="event-card";const title=document.createElement("h3");title.textContent=event.title;const desc=document.createElement("p");desc.textContent=event.description||"";const timer=document.createElement("strong");timer.id="eventTimer"+i;card.append(title,desc,timer);list.append(card)});updateEventCountdowns()}
function updateEventCountdowns(){COUNTDOWN_EVENTS.forEach((event,i)=>{const el=document.getElementById("eventTimer"+i);if(!el)return;const target=Date.parse(event.date),remaining=target-Date.now();if(!Number.isFinite(target)){el.textContent="Set a valid date";return}if(remaining<=0){el.textContent="The day has arrived!";return}el.textContent=Math.floor(remaining/86400000)+"d "+Math.floor(remaining/3600000)%24+"h "+Math.floor(remaining/60000)%60+"m "+Math.floor(remaining/1000)%60+"s"})}
function updateGiftLock(){const button=document.getElementById("mysteryGiftButton");if(!button)return;const unlocked=isCountdownComplete();button.disabled=!unlocked;document.getElementById("giftLockText").textContent=unlocked?"The countdown is complete. Your mystery gift is ready.":"This gift stays locked until the main countdown finishes."}
function openMysteryGift(){if(!isCountdownComplete()){updateGiftLock();return}document.getElementById("mysteryGiftReveal").hidden=false;document.getElementById("mysteryGiftMessage").textContent=SETTINGS.SPECIAL_MESSAGE;document.getElementById("mysteryGiftButton").disabled=true}
syncMusicToggle(true);
buildMemoryWall();loadSavedMemories();startMemoryWallWind();buildSecretLetters();buildEventCountdowns();startMemoryQuiz();renderCinemaSlide();refreshNewFeatures();
try{const savedMood=localStorage.getItem("sahils-love-mood-v1");if(savedMood)setMood(savedMood)}catch(error){}
/* Event countdowns use the shared timer below. */


/* COUNTDOWN: the special message is locked until the exact target timestamp. */
document.getElementById("countdownLabel").textContent=COUNTDOWN_LABEL;
document.getElementById("specialMessageText").textContent=SETTINGS.SPECIAL_MESSAGE;
let specialMessageUnlocked=false;
let specialMessageShown=false;

function getCountdownTargetMs(){
 const target=Date.parse(COUNTDOWN_TARGET);
 return Number.isFinite(target)?target:NaN;
}
function isCountdownComplete(){
 const target=getCountdownTargetMs();
 return Number.isFinite(target) && Date.now()>=target;
}
function showSpecialMessage(){
 // Re-check the actual target every time; never trust a stale UI flag.
 if(!isCountdownComplete())return;
 specialMessageUnlocked=true;
 document.getElementById("specialMessageOverlay").classList.add("open");
 specialMessageShown=true;
}
function closeSpecialMessage(){
 document.getElementById("specialMessageOverlay").classList.remove("open");
}
function unlockSpecialMessage(){
 if(!isCountdownComplete())return;
 if(specialMessageUnlocked)return;
 specialMessageUnlocked=true;
 document.getElementById("countdownDone").hidden=false;
 document.getElementById("openSpecialMessageButton").hidden=false;
 if(document.getElementById("countdownScreen").classList.contains("active"))showSpecialMessage();
}
function updateCountdown(){
 const target=getCountdownTargetMs();
 if(!Number.isFinite(target)){
  document.getElementById("countdownLabel").textContent="Invalid date. Set COUNTDOWN_TARGET using YYYY-MM-DDTHH:MM:SS+05:30 (India time).";
  document.getElementById("countdownDone").hidden=true;
  document.getElementById("openSpecialMessageButton").hidden=true;
  document.getElementById("specialMessageOverlay").classList.remove("open");
  return;
 }
 const remaining=target-Date.now();
 if(remaining<=0){
  ["countDays","countHours","countMinutes","countSeconds"].forEach(id=>document.getElementById(id).textContent="00");
  unlockSpecialMessage();
  return;
 }
 // Keep the message locked while any time remains.
 specialMessageUnlocked=false;
 document.getElementById("countdownDone").hidden=true;
 document.getElementById("openSpecialMessageButton").hidden=true;
 document.getElementById("specialMessageOverlay").classList.remove("open");
 const units={countDays:Math.floor(remaining/86400000),countHours:Math.floor(remaining/3600000)%24,countMinutes:Math.floor(remaining/60000)%60,countSeconds:Math.floor(remaining/1000)%60};
 Object.entries(units).forEach(([id,value])=>document.getElementById(id).textContent=String(value).padStart(2,"0"));
}
updateCountdown();
updateGiftLock();
setInterval(()=>{updateCountdown();updateGiftLock();updateEventCountdowns()},1000);

/* Load the selected music file and advance through any configured playlist. */
let currentTrackIndex=0;
function loadTrack(index,autoplay=false){
 if(!Array.isArray(MUSIC_PLAYLIST)||!MUSIC_PLAYLIST.length)return;
 currentTrackIndex=(index+MUSIC_PLAYLIST.length)%MUSIC_PLAYLIST.length;
 music.src=MUSIC_PLAYLIST[currentTrackIndex].src;
 if(autoplay)playMusic();
}
music.addEventListener("ended",()=>{if(MUSIC_PLAYLIST.length>1)loadTrack(currentTrackIndex+1,true)});
loadTrack(0,false);

/* GRAND FINALE SPARKLE BURSTS */
const finaleScreen=document.getElementById("finalScreen");
const finaleBurst=document.getElementById("finaleBurst");
const finaleObserver=new MutationObserver(()=>{
 if(finaleScreen.classList.contains("active")){
  for(let i=0;i<34;i++){
   const spark=document.createElement("span");spark.className="finale-spark";
   spark.style.setProperty("--x",Math.random()*100+"%");
   spark.style.setProperty("--y",(15+Math.random()*70)+"%");
   spark.style.setProperty("--dx",(Math.random()*180-90)+"px");
   spark.style.setProperty("--dy",(Math.random()*180-90)+"px");
   spark.style.animationDelay=(Math.random()*.9)+"s";
   finaleBurst.appendChild(spark);setTimeout(()=>spark.remove(),2800);
  }
 }
});
finaleObserver.observe(finaleScreen,{attributes:true,attributeFilter:["class"]});



/* NEW CREATIVE FEATURES */
const GENERATED_MESSAGES=[
 "May today bring a small reason to smile. ✨",
 "Keep this memory close and keep looking forward.",
 "A kind thought can brighten an ordinary day.",
 "Some of the best moments are still ahead.",
 "You make this little corner of the internet feel special. 💗",
 "Pause, breathe, and remember how far you have come."
];
function buildScrapbook(){
 const host=document.getElementById("scrapbookPages");if(!host)return;host.replaceChildren();
 if(!PHOTOS.length){host.textContent="Your scrapbook is ready. Add photos to the PHOTOS collection or pin a memory to see it here.";return}
 PHOTOS.forEach((photo,index)=>{
  const page=document.createElement("article");page.className="scrapbook-page";
  const image=document.createElement("img");image.src=photo.src;image.alt=photo.caption||"Scrapbook memory";
  const title=document.createElement("h3");title.textContent=photo.caption||("Memory "+(index+1));
  const note=document.createElement("p");note.textContent=photo.story||photo.note||"A moment worth keeping.";
  const date=document.createElement("small");date.textContent=photo.date||"A day to remember";
  page.append(image,title,note,date);host.append(page);
 });
}
const DEMO_ALBUM=[
 {src:"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=85",caption:"Study Time",story:"A quiet desk, a clear plan and one page at a time."},
 {src:"https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=85",caption:"Books & Ideas",story:"Every book opens a door to a new idea."},
 {src:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85",caption:"A World of Books",story:"Curiosity makes every subject worth exploring."},
 {src:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",caption:"Learn Together",story:"Good notes and steady effort make progress."},
 {src:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",caption:"Classroom Moments",story:"Small lessons can lead to big discoveries."},
 {src:"https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=85",caption:"Keep Growing",story:"Stay curious, ask questions and keep learning."},
 {src:"https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=85",caption:"Reading Corner",story:"A little reading can take you a long way."}
];
let albumActiveIndex=0,albumPointerStart=null;
let albumScrollInitialized=false;
function buildAlbum(){
 const host=document.getElementById("albumGrid");if(!host)return;
 host.replaceChildren();
 const photos=PHOTOS.length?PHOTOS:DEMO_ALBUM;
 photos.forEach((photo,index)=>{
  const card=document.createElement("li");
  card.style.backgroundImage="url("+JSON.stringify(photo.src).slice(1,-1)+")";
  card.setAttribute("role","img");
  card.setAttribute("aria-label",photo.caption||("Memory "+(index+1)));
  card.title=photo.caption||("Memory "+(index+1));
  const caption=document.createElement("span");caption.className="album-photo-caption";caption.textContent=photo.caption||("Memory "+(index+1));
  card.append(caption);host.append(card);
 });
 albumScrollInitialized=false;
}
function initAlbumScrollAnimation(){
 if(albumScrollInitialized)return;
 const gallery=document.querySelector("#albumScreen .gallery");
 const cards=gsap.utils.toArray("#albumGrid li");
 if(!gallery||cards.length<2||!window.gsap||!window.ScrollTrigger||!window.Draggable)return;
 gsap.registerPlugin(ScrollTrigger,Draggable);
 let iteration=0;
 gsap.set(cards,{xPercent:400,opacity:0,scale:0});
 const spacing=.1,snapTime=gsap.utils.snap(spacing);
 const animateFunc=element=>{
  const tl=gsap.timeline();
  tl.fromTo(element,{scale:0,opacity:0},{scale:1,opacity:1,zIndex:100,duration:.5,yoyo:true,repeat:1,ease:"power1.in",immediateRender:false})
    .fromTo(element,{xPercent:400},{xPercent:-400,duration:1,ease:"none",immediateRender:false},0);
  return tl;
 };
 const seamlessLoop=buildAlbumSeamlessLoop(cards,spacing,animateFunc);
 const playhead={offset:0},wrapTime=gsap.utils.wrap(0,seamlessLoop.duration());
 const scrub=gsap.to(playhead,{offset:0,onUpdate(){seamlessLoop.time(wrapTime(playhead.offset));},duration:.5,ease:"power3",paused:true});
 const trigger=ScrollTrigger.create({trigger:gallery,start:"top top",end:"+=3000",pin:gallery,onUpdate(self){
  const scroll=self.scroll();
  if(scroll>self.end-1)wrap(1,2);
  else if(scroll<1&&self.direction<0)wrap(-1,self.end-2);
  else{scrub.vars.offset=(iteration+self.progress)*seamlessLoop.duration();scrub.invalidate().restart();}
 }});
 const progressToScroll=progress=>gsap.utils.clamp(1,trigger.end-1,gsap.utils.wrap(0,1,progress)*trigger.end);
 const wrap=(delta,scrollTo)=>{iteration+=delta;trigger.scroll(scrollTo);trigger.update();};
 function scrollToOffset(offset){
  const snapped=snapTime(offset);
  const progress=(snapped-seamlessLoop.duration()*iteration)/seamlessLoop.duration();
  const scroll=progressToScroll(progress);
  if(progress>=1||progress<0)return wrap(Math.floor(progress),scroll);
  trigger.scroll(scroll);
 }
 ScrollTrigger.addEventListener("scrollEnd",()=>scrollToOffset(scrub.vars.offset));
 document.getElementById("albumNext").onclick=()=>scrollToOffset(scrub.vars.offset+spacing);
 document.getElementById("albumPrev").onclick=()=>scrollToOffset(scrub.vars.offset-spacing);
 Draggable.create("#albumScreen .drag-proxy",{type:"x",trigger:"#albumGrid",onPress(){this.startOffset=scrub.vars.offset;},onDrag(){scrub.vars.offset=this.startOffset+(this.startX-this.x)*.001;scrub.invalidate().restart();},onDragEnd(){scrollToOffset(scrub.vars.offset);}});
 albumScrollInitialized=true;
}
function buildAlbumSeamlessLoop(items,spacing,animateFunc){
 const overlap=Math.ceil(1/spacing),startTime=items.length*spacing+.5,loopTime=(items.length+overlap)*spacing+1;
 const rawSequence=gsap.timeline({paused:true}),seamlessLoop=gsap.timeline({paused:true,repeat:-1,onRepeat(){this._time===this._dur&&(this._tTime+=this._dur-.01);}});
 const total=items.length+overlap*2;
 for(let i=0;i<total;i++){const index=i%items.length,time=i*spacing;rawSequence.add(animateFunc(items[index]),time);if(i<=items.length)seamlessLoop.addLabel("label"+i,time);}
 rawSequence.time(startTime);
 seamlessLoop.to(rawSequence,{time:loopTime,duration:loopTime-startTime,ease:"none"}).fromTo(rawSequence,{time:overlap*spacing+1},{time:startTime,duration:startTime-(overlap*spacing+1),immediateRender:false,ease:"none"});
 return seamlessLoop;
}
function generateSecretMessage(){
 const host=document.getElementById("generatedMessage");if(!host)return;
 let index=Math.floor(Math.random()*GENERATED_MESSAGES.length);
 if(GENERATED_MESSAGES.length>1&&host.dataset.last!==undefined&&index===Number(host.dataset.last))index=(index+1)%GENERATED_MESSAGES.length;
 host.dataset.last=String(index);host.textContent=GENERATED_MESSAGES[index];
 host.classList.remove("message-pop");void host.offsetWidth;host.classList.add("message-pop");
}
const CAPSULE_KEY="sahils-love-time-capsule-v1";
function saveTimeCapsule(){
 const message=document.getElementById("capsuleMessage").value.trim(),date=document.getElementById("capsuleDate").value,status=document.getElementById("capsuleStatus");
 if(!message||!date){status.textContent="Enter a message and an unlock date.";return}
 const unlockAt=new Date(date+"T00:00:00").getTime();
 if(!Number.isFinite(unlockAt)||unlockAt<=Date.now()){status.textContent="Choose a future date.";return}
 try{localStorage.setItem(CAPSULE_KEY,JSON.stringify({message,date,unlockAt}));status.textContent="Capsule sealed in this browser.";renderTimeCapsule()}
 catch(error){status.textContent="Could not save the capsule in this browser."}
}
function renderTimeCapsule(){
 const host=document.getElementById("capsuleReveal");if(!host)return;
 try{
  const saved=JSON.parse(localStorage.getItem(CAPSULE_KEY)||"null");
  if(!saved){host.hidden=true;return}
  host.hidden=false;
  if(Date.now()<saved.unlockAt){host.textContent="🔒 Your capsule is sealed until "+saved.date+".";return}
  host.textContent="🔓 Your message: "+saved.message;
 }catch(error){host.hidden=true}
}
function setMood(mood){
 const root=document.documentElement;
 ["mood-pink","mood-violet","mood-blue","mood-gold"].forEach(name=>root.classList.remove(name));
 if(mood!=="default")root.classList.add("mood-"+mood);
 document.getElementById("moodStatus").textContent=mood==="default"?"Default atmosphere selected.":mood.charAt(0).toUpperCase()+mood.slice(1)+" atmosphere selected.";
 try{localStorage.setItem("sahils-love-mood-v1",mood)}catch(error){}
}
function refreshNewFeatures(){
 buildScrapbook();buildAlbum();renderTimeCapsule();
}

/* REPLAY */
function restart(){
 clearInterval(typingTimer);typingTimer=null;isTyping=false;
 stopSlideshow();
 document.querySelectorAll("#videoGallery video").forEach(v=>v.pause());
 music.pause();music.currentTime=0;
 document.getElementById("passwordInput").value="";
 document.getElementById("message").textContent="";
 showScreen("openingScreen");
}

/* EXTRA INTERACTION + ANIMATION */
document.addEventListener("click",event=>{
 const target=event.target.closest("button,.photo-card img");
 if(!target || event.target.closest("#viewer"))return;
 const heart=document.createElement("span");
 heart.className="click-heart";
 heart.textContent=["💗","✨","💕","🌸"][Math.floor(Math.random()*4)];
 heart.style.left=event.clientX+"px";
 heart.style.top=event.clientY+"px";
 heart.style.fontSize=(18+Math.random()*15)+"px";
 document.body.appendChild(heart);
 setTimeout(()=>heart.remove(),1150);
});
/* Give the opening a gentle reveal when the password is accepted. */
window.addEventListener("message",event=>{
 const frame=document.getElementById("parallaxJourneyFrame");
 if(!frame||event.source!==frame.contentWindow)return;
 if(!event.data||event.data.type!=="sahils-love-parallax-done")return;
 showScreen("envelopeScreen");
});

/* Add a subtle glow pulse to the letter while it types. */
const letterPanel=document.querySelector(".love-letter");
const originalStartTypewriter=startTypewriter;
startTypewriter=function(){letterPanel.classList.remove("letter-glow");originalStartTypewriter();};
/* Keep background effects lightweight on smaller screens. */
if(matchMedia("(max-width:600px)").matches){document.body.classList.add("mobile-effects");}


/* TWINKLING STAR BACKDROP */
(function buildStarField(){
 const field=document.getElementById("starField");
 if(!field || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const fragment=document.createDocumentFragment();
 for(let i=0;i<42;i++){
  const star=document.createElement("span");
  star.className="twinkle-star";
  star.style.left=(Math.random()*100)+"%";
  star.style.top=(Math.random()*100)+"%";
  star.style.setProperty("--duration",(2.5+Math.random()*4)+"s");
  star.style.setProperty("--delay",(Math.random()*5)+"s");
  if(i%5===0){star.style.width="4px";star.style.height="4px";}
  fragment.appendChild(star);
 }
 field.appendChild(fragment);
})();

/* GENTLE SPARKLE TRAIL ON POINTER / TOUCH */
let sparkleThrottle=0;
function addPointerSparkle(x,y){
 const now=Date.now();
 if(now-sparkleThrottle<95)return;
 sparkleThrottle=now;
 const sparkle=document.createElement("span");
 sparkle.className="click-heart";
 sparkle.textContent=["✦","✧","💗","✨"][Math.floor(Math.random()*4)];
 sparkle.style.left=x+"px";
 sparkle.style.top=y+"px";
 sparkle.style.color="#ffd1ec";
 sparkle.style.fontSize=(10+Math.random()*13)+"px";
 document.body.appendChild(sparkle);
 setTimeout(()=>sparkle.remove(),1150);
}
/* Continuous pointer sparkles disabled to reduce background work. */



/* Floating signature animation shown across every screen. */
function startYourLoveSahilAnimation(){
 const layer=document.getElementById("yourLoveSahilLayer");
 if(!layer||layer.dataset.started==="yes")return;
 layer.dataset.started="yes";
 const addSignature=()=>{
  if(document.hidden||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const item=document.createElement("span");
  item.className="your-love-sahil";
  item.textContent="Your Love, Sahil";
  item.style.left=(4+Math.random()*82)+"vw";
  item.style.setProperty("--drift",(Math.random()*70-35)+"px");
  item.style.setProperty("--rise",(90+Math.random()*100)+"px");
  item.style.setProperty("--duration",(5.5+Math.random()*3)+"s");
  item.style.setProperty("--tilt",(Math.random()*12-6)+"deg");
  layer.appendChild(item);
  window.setTimeout(()=>item.remove(),9000);
 };
 addSignature();
 window.setInterval(addSignature,1700);
}
startYourLoveSahilAnimation();

