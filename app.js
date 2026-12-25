const KEY='abmd-v1',blank=()=>({nama:'',opsi:3,dampingi:false,besar:false,act:[],quiz:[],eval:null,refleksi:null,rubrik:{},catatan:[]});
let S=blank();try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
const $=s=>document.querySelector(s),main=$('#isi');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){$('#note').textContent='Data tidak bisa disimpan di browser ini.'}progress()};
const done=i=>!!S.act[i]&&S.quiz[i]!=null;
function progress(){const n=UNITS.reduce((a,_,i)=>a+!!S.act[i]+(S.quiz[i]!=null),0);$('#prog').value=n;$('#progTxt').textContent=`Progres belajar: ${n*10}%`;document.documentElement.style.setProperty('--size',S.besar?'24px':'')}
const tile=(href,ikon,judul,ket='')=>`<a class="btn tile" href="#${href}"><span class="pic">${ikon}</span>${judul}<small>${ket}</small></a>`;
const toc=()=>`<div class="grid">${UNITS.map((u,i)=>tile(`unit-${i+1}-1`,u.ikon,`Unit ${i+1}: ${u.t}`,done(i)?'✅ Selesai':'Belum selesai')).join('')}</div>`;
const mascot='<svg viewBox="0 0 100 100" role="img" aria-label="Sari, teman belajar"><circle cx="50" cy="50" r="38" fill="#ffd9b3"/><path d="M12 48Q15 8 50 10t38 38Q62 40 52 25Q38 46 12 48" fill="#4a2c20"/><circle cx="37" cy="54" r="4"/><circle cx="63" cy="54" r="4"/><path d="M36 68q14 12 28 0" fill="none" stroke="#123c46" stroke-width="4" stroke-linecap="round"/></svg>';

function activity(el,u,i){const a=u.akt;el.innerHTML=`<h2>Kegiatan</h2><p>${a.petunjuk}</p><div id="area"></div><p class="fb" role="status"></p><button id="reset">🔄 Ulangi kegiatan</button>`;
 const area=el.querySelector('#area'),fb=t=>el.querySelector('.fb').textContent=t;
 const win=()=>{S.act[i]=true;save();fb('🌟 Hebat! Kegiatan selesai.')};
 el.querySelector('#reset').onclick=()=>activity(el,u,i);
 const btn=(x,parent,fn)=>{const b=document.createElement('button');b.className='tile';b.innerHTML=`<span class="pic">${x[0]}</span>${x[1]}`;b.onclick=()=>fn(b);parent.append(b);return b};
 const grid=()=>{const g=document.createElement('div');g.className='grid';area.append(g);return g};
 if(a.type==='sort'){let ok=0;a.items.forEach(x=>{const r=document.createElement('div');r.className='row';r.innerHTML=`<p><span class="pic">${x[0]}</span> ${x[1]}</p>`;
   [['✅ Bersih',1],['❌ Tidak bersih',0]].forEach(([t,v])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{
     if(v===x[2]){b.className='on';r.querySelectorAll('button').forEach(z=>z.disabled=true);fb('✅ Benar!');if(++ok===a.items.length)win()}else fb('🔁 Coba lagi. Lihat gambarnya.')};r.append(b)});area.append(r)})}
 if(a.type==='order'){const g=grid();let n=0;const bs=[];shuffle(a.items.map((x,k)=>[x,k])).forEach(([x,k])=>bs[k]=btn(x,g,b=>{
     if(k!==n)return fb('🔁 Belum urutannya. Coba lagi.');b.disabled=true;b.className='tile on';b.prepend(`${++n}. `);fb('✅ Benar!');if(n===a.items.length)win()}));
   if(S.opsi===2){const h=document.createElement('button');h.textContent='💡 Tunjukkan langkah berikutnya';h.onclick=()=>{if(bs[n]){bs[n].focus();fb('Coba pilih: '+a.items[n][1])}};area.append(h)}}
 if(a.type==='pick'){const g=grid(),sel=new Set();shuffle(a.items).forEach(x=>btn(x,g,b=>{sel.has(x)?sel.delete(x):sel.add(x);b.classList.toggle('on',sel.has(x));b.setAttribute('aria-pressed',sel.has(x))}).setAttribute('aria-pressed',false));
   const c=document.createElement('button');c.className='primary';c.textContent='Periksa';c.onclick=()=>a.items.every(x=>sel.has(x)===!!x[2])?win():fb('🔁 Belum tepat. Periksa pilihanmu lagi.');area.append(c)}
 if(a.type==='match'){const l=grid(),r=(area.append(document.createElement('hr')),grid());let pick=null,ok=0;
   shuffle(a.pairs).forEach(p=>btn([p[0],p[1]],l,b=>{l.querySelectorAll('button:not(:disabled)').forEach(z=>z.className='tile');b.className='tile primary';pick={p,b}}));
   shuffle(a.pairs).forEach(p=>btn([p[2],p[3]],r,b=>{if(!pick)return fb('Pilih benda di atas dulu.');if(pick.p!==p)return fb('🔁 Belum cocok. Coba lagi.');
     [b,pick.b].forEach(z=>{z.className='tile on';z.disabled=true});pick=null;fb('✅ Cocok!');if(++ok===a.pairs.length)win()}))}}

function simulate(el,steps){let k=0;const draw=()=>{el.innerHTML=`<h2>Simulasi: langkah ${k+1} dari ${steps.length}</h2><div class="pic">${steps[k][0]}</div><p>${steps[k][1]}</p><div class="row"><button id="p" ${k?'':'disabled'}>Langkah sebelumnya</button><button id="n" class="primary">${k<steps.length-1?'Langkah berikutnya':'Mulai lagi'}</button></div>`;
 el.querySelector('#p').onclick=()=>{k--;draw()};el.querySelector('#n').onclick=()=>{k=(k+1)%steps.length;draw()}};draw()}

function unit(i,step){const u=UNITS[i],names=['Belajar','Kegiatan','Latihan','Ringkasan'];
 const prev=step>1?`unit-${i+1}-${step-1}`:i?`unit-${i}-4`:'materi',next=step<4?`unit-${i+1}-${step+1}`:i<4?`unit-${i+2}-1`:'evaluasi';
 main.innerHTML=`<h1>${u.ikon} Unit ${i+1}: ${u.t}</h1><div class="row">${names.map((n,k)=>`<a class="btn ${k+1===step?'primary':''}" href="#unit-${i+1}-${k+1}">${n}</a>`).join('')}</div>
 ${S.dampingi?'<section class="on">👩‍🏫 Guru: beri contoh dulu, lalu kurangi bantuan sedikit demi sedikit.</section>':''}<section id="box"></section><div id="sim"></div>
 <div class="row"><a class="btn" href="#${prev}">⬅ Kembali</a><a class="btn primary" href="#${next}">Lanjut ➡</a></div>`;
 const box=$('#box');
 if(step===1){box.innerHTML=`<h2>Tujuan</h2><p>${u.tujuan}</p>${u.gambar?`<img src="${u.gambar}" alt="${u.t}">`:''}<div class="grid">${u.materi.map(m=>`<div class="tile"><span class="pic">${m[0]}</span>${m[1]}</div>`).join('')}</div>`;
   const steps=u.langkah||(i===1?u.akt.items:null);if(steps){$('#sim').innerHTML='<section></section>';simulate($('#sim section'),steps)}}
 if(step===2)activity(box,u,i);
 if(step===3)runQuiz(box,u.soal,S.opsi,s=>{S.quiz[i]=s;save()});
 if(step===4)box.innerHTML=`<h2>Ringkasan</h2><div class="pic">${u.ikon}</div><p>${u.ringkas}</p><p>${done(i)?'✅ Unit ini sudah selesai. Kamu hebat!':'Selesaikan Kegiatan dan Latihan agar unit ini tuntas.'}</p>`}

const RUB=['Mencuci tangan','Menyikat gigi','Mandi dan merawat rambut','Berganti pakaian','Menaruh pakaian kotor','Menyiapkan dan merapikan barang'];
const SKALA=['Belum dinilai','1 - Bantuan penuh','2 - Bantuan sebagian','3 - Dengan isyarat/lisan','4 - Mandiri'];
const pages={
 beranda:()=>`<section class="hero">${mascot}<div><h1>Aku Bisa Merawat Diri</h1><p>E-Modul Interaktif Perawatan Diri dan Kemandirian Aktivitas Sehari-hari</p><p>Halo${S.nama?', '+esc(S.nama):''}! Aku Sari. Ayo belajar.</p><a class="btn primary" href="#unit-1-1">▶ Mulai belajar</a></div></section>${toc()}`,
 materi:()=>`<h1>Daftar isi</h1>${toc()}`,
 aktivitas:()=>`<h1>Aktivitas</h1><p>Pilih satu kegiatan.</p><div class="grid">${UNITS.map((u,i)=>tile(`unit-${i+1}-2`,u.ikon,u.akt.petunjuk,S.act[i]?'✅ Selesai':'')).join('')}</div>`,
 evaluasi:()=>`<h1>Evaluasi akhir</h1><p>Tidak ada batas waktu.</p><section id="box"></section><a class="btn" href="#rekap">Lihat rekap</a>`,
 rekap:()=>`<h1>Rekap hasil</h1><section class="scroll"><p>Nama: ${esc(S.nama)||'belum diisi'}</p><table><tr><th>Bagian</th><th>Kegiatan</th><th>Skor</th><th>Keterangan</th></tr>${UNITS.map((u,i)=>`<tr><td>${u.t}</td><td>${S.act[i]?'Selesai':'Belum'}</td><td>${S.quiz[i]??'-'}</td><td>${S.quiz[i]!=null?level(S.quiz[i]):'-'}</td></tr>`).join('')}<tr><td>Evaluasi akhir</td><td>-</td><td>${S.eval??'-'}</td><td>${S.eval!=null?level(S.eval):'-'}</td></tr></table><p>Skor bukan satu-satunya ukuran. Lihat juga penilaian praktik guru.</p><button onclick="print()">🖨 Cetak</button></section>`,
 refleksi:()=>`<h1>Refleksiku</h1><section>${[['rasa','Perasaanku',['😊 Senang','😐 Biasa','😟 Sulit']],['bisa','Yang sudah aku bisa',UNITS.map(u=>u.t)],['bantu','Aku masih perlu bantuan',['Tidak perlu',...UNITS.map(u=>u.t)]]].map(([k,l,o])=>`<label>${l}<select id="${k}">${o.map(x=>`<option ${S.refleksi?.[k]===x?'selected':''}>${x}</option>`).join('')}</select></label>`).join('')}<button id="simpan" class="primary">Simpan refleksi</button><p class="fb" role="status"></p></section>`,
 sertifikat:()=>UNITS.every((_,i)=>done(i))?`<section class="cert"><div class="pic">🏅</div><h1>Sertifikat Belajar</h1><p>Diberikan kepada</p><h2>${esc(S.nama)||'........................'}</h2><p>karena telah menyelesaikan 5 unit e-modul "Aku Bisa Merawat Diri".</p><p>${new Date().toLocaleDateString('id-ID',{dateStyle:'long'})}</p><p>Guru pendamping: ........................</p></section><button onclick="print()">🖨 Cetak</button> <a class="btn" href="#profil">Isi nama</a>`:`<h1>Sertifikat</h1><section><p>Belum terbuka. Selesaikan semua unit dulu.</p>${toc()}</section>`,
 profil:()=>`<h1>Profil dan pengaturan</h1><section><label>Nama peserta didik<input id="nama" value="${esc(S.nama)}"></label><label>Tingkat kesulitan<select id="opsi"><option value="2">Mudah: 2 pilihan, ada petunjuk urutan</option><option value="3" ${S.opsi===3?'selected':''}>Standar: 3 pilihan</option></select></label><label><input type="checkbox" id="dampingi" style="width:auto" ${S.dampingi?'checked':''}> Mode pendampingan guru</label><label><input type="checkbox" id="besar" style="width:auto" ${S.besar?'checked':''}> Tulisan lebih besar</label><button id="simpan" class="primary">Simpan</button> <button id="hapus">Hapus data (peserta baru)</button><p class="fb" role="status"></p></section>
 <section><h2>Identitas pengembang</h2><p>Jihan Sovia Rahma, S.Pd.<br>NPM 26320030<br>S2 Manajemen Pendidikan, Universitas Dehasen Bengkulu<br>Mata kuliah: Teori Model dan Difusi Inovasi dalam Pendidikan<br>Dosen pengampu: Dr. Saipul, S.Pd.Ek., M.Ak.</p><p>Rancangan inovasi untuk konteks SLB Negeri 1 Bengkulu Selatan. Belum diuji lapangan atau divalidasi.</p></section>`,
 guru:()=>`<h1>Halaman guru</h1><section><h2>Petunjuk</h2><p>Atur nama, tingkat, dan pendampingan di Profil. Tiap unit: Belajar, Kegiatan, Latihan, Ringkasan. Cetak rekap sebelum menghapus data untuk peserta lain.</p><h2>Tujuan pembelajaran</h2><ul>${UNITS.map(u=>`<li>${u.tujuan}</li>`).join('')}</ul><h2>Saran pendampingan</h2><p>Beri satu instruksi, contohkan, praktikkan dengan benda nyata, beri waktu, lalu kurangi bantuan bertahap.</p><h2>Penyesuaian</h2><ul><li>Hambatan penglihatan: audio, benda nyata, dan perabaan. Uji dengan pembaca layar.</li><li>Hambatan pendengaran: peragaan, bahasa isyarat, dan gambar.</li><li>Hambatan intelektual atau autisme: langkah dipecah, jadwal visual, pengulangan.</li><li>Hambatan gerak: alat bergagang besar, bantuan fisik seperlunya dengan persetujuan anak.</li></ul></section>
 <section class="scroll"><h2>Rubrik penilaian praktik</h2><table><tr><th>Keterampilan</th><th>Tingkat kemandirian</th></tr>${RUB.map((r,i)=>`<tr><td>${r}</td><td><select data-r="${i}" aria-label="${r}">${SKALA.map((s,k)=>`<option value="${k}" ${+S.rubrik[i]===k?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</table><h2>Catatan perkembangan</h2><ul>${S.catatan.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><label>Catatan baru<textarea id="cat" rows="3"></textarea></label><button id="simpan" class="primary">Simpan catatan</button> <button onclick="print()">🖨 Cetak</button></section>`,
 referensi:()=>`<h1>Referensi</h1><section><ul>${[['Kemenkes RI. Ayo Biasakan Cuci Tangan Pakai Sabun','https://www.kemkes.go.id/id/ayo-biasakan-cuci-tangan-pakai-sabun'],['Ditjen Farmalkes Kemenkes. 6 Langkah Mencuci Tangan','https://farmalkes.kemkes.go.id/unduh/6-langkah-mencuci-tangan/'],['WHO. Oral health (fact sheet)','https://www.who.int/News-Room/Fact-Sheets/detail/Oral-Health'],['World Oral Health Day (FDI). Oral hygiene fact sheet','https://www.worldoralhealthday.org/sites/default/files/2022-11/WOHD23-factsheet-oralhygiene-EN.pdf']].map(([t,h])=>`<li><a href="${h}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></section>`};

function route(){Audio_.stop();Audio_.last=null;$('#note').textContent='';
 const h=location.hash.slice(1)||'beranda',m=h.match(/^unit-([1-5])-([1-4])$/);
 if(m)unit(m[1]-1,+m[2]);else{const p=pages[h]?h:'beranda';main.innerHTML=pages[p]();
  if(p==='evaluasi')runQuiz($('#box'),[...UNITS.flatMap(u=>u.soal.slice(0,2)),...EXTRA],S.opsi,s=>{S.eval=s;save()});
  const b=$('#simpan');if(b)b.onclick=()=>{
   if(p==='profil'){Object.assign(S,{nama:$('#nama').value.trim(),opsi:+$('#opsi').value,dampingi:$('#dampingi').checked,besar:$('#besar').checked})}
   if(p==='refleksi')S.refleksi={rasa:$('#rasa').value,bisa:$('#bisa').value,bantu:$('#bantu').value};
   if(p==='guru'){const t=$('#cat').value.trim();if(t)S.catatan.push(new Date().toLocaleDateString('id-ID')+': '+t);save();return route()}
   save();$('.fb').textContent='✅ Tersimpan.'};
  if($('#hapus'))$('#hapus').onclick=e=>{if(e.target.dataset.ok){S=blank();save();route()}else{e.target.dataset.ok=1;e.target.textContent='Tekan lagi untuk menghapus'}};
  document.querySelectorAll('[data-r]').forEach(s=>s.onchange=()=>{S.rubrik[s.dataset.r]=s.value;save()})}
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(m?'materi':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 progress();scrollTo(0,0)}
$('#play').onclick=()=>{const m=location.hash.match(/^#unit-(\d)-1$/);Audio_.say(main.innerText,m?UNITS[m[1]-1].audio:'')};
$('#again').onclick=()=>Audio_.last?Audio_.again():$('#play').click();
$('#stop').onclick=()=>Audio_.stop();
$('#help').onclick=()=>{const t='Tekan Dengarkan untuk mendengar. Tekan Lanjut untuk maju. Tekan Kembali untuk mundur. Kamu boleh minta bantuan guru.';$('#note').textContent=t;Audio_.speak(t)};
addEventListener('hashchange',route);route();
