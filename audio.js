const Audio_={last:null,player:null,
 say(text,file){this.stop();this.last=[text,file];
  if(file){this.player=new Audio(file);this.player.play().catch(()=>this.speak(text))}else this.speak(text)},
 speak(text){const n=document.getElementById('note');
  if(!('speechSynthesis'in window)){n.textContent='Suara tidak didukung browser ini. Mohon guru membacakan teks di layar.';return}
  n.textContent='';const u=new SpeechSynthesisUtterance(text.replace(/\p{Extended_Pictographic}|\uFE0F/gu,''));u.lang='id-ID';u.rate=.85;
  u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))n.textContent='Suara belum dapat diputar. Mohon guru membacakan.'};
  speechSynthesis.speak(u)},
 again(){if(this.last)this.say(...this.last)},
 stop(){if(window.speechSynthesis)speechSynthesis.cancel();if(this.player)this.player.pause()}};
