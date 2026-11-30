document.addEventListener("DOMContentLoaded",()=>{
  const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
  const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
  if(toggle&&nav) toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
  const form=document.getElementById("lead-form");
  if(form) form.addEventListener("submit",e=>{
    e.preventDefault();const d=new FormData(form);
    const msg=["જય શ્રીરામ","શિવ સુંદરકાંડ પરિવાર માટે નવી પૂછપરછ:","નામ: "+d.get("name"),"મોબાઈલ: "+d.get("phone"),"સેવા: "+d.get("service"),"તારીખ / સ્થળ: "+(d.get("dateplace")||"-"),"વિગત: "+(d.get("message")||"-")].join("\n");
    window.open("https://wa.me/918780819729?text="+encodeURIComponent(msg),"_blank");
  });
  // Gallery: add image paths and captions to assets/gallery.json; image dimensions are fitted automatically.
  const img=document.getElementById("slide-image");
  let slides=[
    {src:"assets/hanuman-ji.jpg",title:"શ્રી હનુમાનજીના દર્શન"},
    {src:"assets/hiren-kumar.jpg",title:"શ્રી હિરેન કુમાર"},
    {src:"assets/shiv-sunderkand-logo.jpg",title:"શિવ સુંદરકાંડ પરિવાર"}
  ];
  let slide=0;const count=document.getElementById("slide-count"),title=document.getElementById("slide-title");
  function showSlide(){if(!img||!slides.length)return;const item=slides[slide];img.src=item.src;img.alt=item.title||"ભક્તિમય દર્શન";if(title)title.textContent=item.title||"";if(count)count.textContent=String(slide+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");}
  if(img){fetch("assets/gallery.json").then(r=>r.ok?r.json():null).then(data=>{if(Array.isArray(data)&&data.length){slides=data;slide=0;showSlide();}}).catch(()=>{});showSlide();document.querySelector(".slide-arrow.prev")?.addEventListener("click",()=>{slide=(slide+slides.length-1)%slides.length;showSlide()});document.querySelector(".slide-arrow.next")?.addEventListener("click",()=>{slide=(slide+1)%slides.length;showSlide()});setInterval(()=>{slide=(slide+1)%slides.length;showSlide()},6500)}

  // Optional ambient music. Browsers require a user gesture before audio can start.
  const music=document.getElementById("site-music"),musicBtn=document.getElementById("music-toggle");
  if(music&&musicBtn){musicBtn.addEventListener("click",async()=>{if(music.paused){try{await music.play();musicBtn.classList.add("is-playing");musicBtn.innerHTML="♫ <span>Music On</span>";}catch(e){musicBtn.title="Add assets/divine-flute.mp3 to enable music.";alert("Add a licensed MP3 named divine-flute.mp3 inside the assets folder, then refresh the website.");}}else{music.pause();musicBtn.classList.remove("is-playing");musicBtn.innerHTML="♫ <span>Divine Music</span>";}})}

  // Digital jap mala: the current bead, completed malas and lifetime count persist on this device.
  const beadEl=document.getElementById("bead-count");if(!beadEl)return;
  const KEY="shivSunderkandJapV1";let state={bead:0,malas:0,total:0};
  try{state={...state,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){}
  const beadCount=document.getElementById("bead-count"),malaCount=document.getElementById("mala-count"),totalCount=document.getElementById("total-count"),fill=document.getElementById("progress-fill"),beads=document.getElementById("beads"),status=document.getElementById("jap-status");
  for(let i=0;i<108;i++){const b=document.createElement("span");beads.appendChild(b)}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
  function render(){beadCount.textContent=state.bead;malaCount.textContent=state.malas;totalCount.textContent=state.total;fill.style.width=(state.bead/108*100)+"%";[...beads.children].forEach((b,i)=>b.classList.toggle("done",i<state.bead));}
  function ramSound(){try{if("vibrate" in navigator)navigator.vibrate(80)}catch(e){}try{if("speechSynthesis" in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance("राम राम");u.lang="hi-IN";u.rate=.85;u.pitch=1;speechSynthesis.speak(u)}}catch(e){}}
  document.getElementById("ram-button").addEventListener("click",()=>{state.bead++;state.total++;ramSound();if(state.bead>=108){state.bead=0;state.malas++;status.textContent="જય શ્રીરામ! એક માળા પૂર્ણ થઈ. બીજી માળા શરૂ થઈ ગઈ છે."}else{status.textContent="શ્રી રામ 🙏 જાપ ચાલુ રાખો."}save();render()});
  document.getElementById("undo-button").addEventListener("click",()=>{if(state.total>0){state.total--;if(state.bead>0)state.bead--;else if(state.malas>0){state.malas--;state.bead=107}status.textContent="છેલ્લો જાપ પાછો લેવામાં આવ્યો.";save();render()}});
  document.getElementById("reset-button").addEventListener("click",()=>{if(state.bead===0){status.textContent="આ માળા પહેલેથી જ નવી છે.";return}if(confirm("આ માળાની હાલની ગણતરી શૂન્ય કરવી છે? કુલ જાપમાંથી આ ગણતરી ઘટાડવામાં આવશે.")){state.total=Math.max(0,state.total-state.bead);state.bead=0;status.textContent="નવી માળા માટે તૈયાર.";save();render()}});
  render();
});