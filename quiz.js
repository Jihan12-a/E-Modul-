const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const level=s=>s>=80?'Sudah paham 🌟':s>=60?'Mulai paham 👍':'Perlu pendampingan 🤝';
function runQuiz(el,list,nOpt,done){let i=0,benar=0;
 function show(){const [q,o,why,ikon]=list[i];
  const opts=shuffle([o[0],...shuffle(o.slice(1)).slice(0,nOpt-1)]);
  el.innerHTML=`<p>Soal ${i+1} dari ${list.length}</p><div class="pic">${ikon}</div><h2>${q}</h2><div class="grid">${opts.map(x=>`<button data-o>${x}</button>`).join('')}</div><p class="fb" role="status"></p>`;
  el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const ok=b.textContent===o[0];if(ok)benar++;
   el.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(x.textContent===o[0])x.classList.add('on')});
   if(!ok)b.classList.add('no');
   el.querySelector('.fb').textContent=(ok?'✅ Benar! Hebat. ':'🔁 Belum tepat. Tidak apa-apa. ')+why;
   const n=document.createElement('button');n.className='primary';n.textContent=i<list.length-1?'Soal berikutnya':'Lihat skor';
   n.onclick=()=>{++i<list.length?show():end()};el.append(n)})}
 function end(){const s=Math.round(benar/list.length*100);
  el.innerHTML=`<h2>Skor: ${s}</h2><p>${benar} dari ${list.length} benar. ${level(s)}. Terima kasih sudah berusaha!</p><button>🔄 Ulangi kuis</button>`;
  el.querySelector('button').onclick=()=>{i=benar=0;show()};done(s)}
 show()}
