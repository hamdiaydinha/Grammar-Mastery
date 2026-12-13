// Separate storage namespace: existing grades and their progress remain unchanged.
const oldMenu=menu, oldOverview=overview, oldOpen=openTopic;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function getLocal(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function putLocal(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
menu=function(){oldMenu();home.innerHTML='<h2>Choose your grade</h2>'+[5,6,7,8,9,10].map((g,i)=>`<button onclick="overview(${g})">Grade ${g} · ${['A1','A1+','A2','A2','A2/B1','B1'][i]}</button>`).join('')+'<hr><h2>Irregular Verb Mastery</h2><p>Learn, practise and test your verbs. Choose a grade or an alphabetical range.</p><button onclick="verbMenu()">Open verb trainer →</button>'};
overview=function(g=grade){if(g>=8)return oldOverview(g);grade=g;work.hidden=true;home.hidden=false;home.innerHTML=`<button class="secondary" onclick="menu()">← Grades</button><h2>Grade ${g} – Grammar overview</h2>`+Object.entries(juniorData).filter(([k])=>k.startsWith(g+'-')).sort((a,b)=>Number(a[0].split('-')[1])-Number(b[0].split('-')[1])).map(([k,m])=>`<div class="topic"><span>G${k.split('-')[1]}</span><b>${esc(m.title)}<br><small>${getLocal('gm-junior-'+k,{done:[]}).done.length}/4 stages mastered</small></b><button onclick="juniorOpen('${k}')">Open</button></div>`).join('')};
openTopic=function(t){if(grade<8)return juniorOpen(grade+'-'+t);return oldOpen(t)};
let jk,jm,js,jstage,jpos,jerrors,jtries;
function juniorOpen(k){jk=k;jm=juniorData[k];grade=Number(k.split('-')[0]);js=getLocal('gm-junior-'+k,{done:[],pos:{},errors:[]});juniorDash()}
function juniorDash(){home.hidden=false;work.hidden=true;home.innerHTML=`<button class="secondary" onclick="overview(${grade})">← Grade ${grade}</button><h2>G${jk.split('-')[1]} · ${esc(jm.title)}</h2><details class="guide" open><summary>Grammar Guide (Grammatikhilfe)</summary><p>${esc(jm.rule)}</p>${jm.ref?`<button onclick="juniorOpen('${jm.ref}')">Review Grade (Wiederhole Klasse) ${jm.ref.split('-')[0]} · G${jm.ref.split('-')[1]}</button>`:''}</details><progress max="4" value="${js.done.length}"></progress>`+['Recognise (Erkennen)','Build the form (Form bilden)','Apply (Anwenden)','Mastery Test (Abschlusstest)'].map((s,i)=>`<div class="topic"><b>${js.done.includes(i)?'✓ ':''}${s}</b><button ${i&&!js.done.includes(i-1)?'disabled':''} onclick="juniorStart(${i})">Start / resume (Starten / fortsetzen)</button></div>`).join('')}
function jgroup(){let n=jm.rows.length;return jm.rows.slice(Math.floor(jstage*n/4),Math.floor((jstage+1)*n/4))}
function juniorStart(i){jstage=i;jpos=js.pos[i]||0;jerrors=i===3&&jpos?js.errors:[];juniorRender()}
function juniorRender(){home.hidden=true;work.hidden=false;jtries=0;let rows=jgroup(),[p,a]=rows[jpos];let options=[...new Set([a,...jm.rows.map(r=>r[1]).filter(x=>norm(x)!==norm(a))])].slice(0,4).sort(()=>Math.random()-.5);work.innerHTML=`<button class="secondary" onclick="juniorDash()">← Levels</button><h2>${esc(jm.title)}</h2><progress max="${rows.length}" value="${jpos}"></progress><p>${jpos+1} / ${rows.length}</p>${jstage===3?'<p>Mastery Test (Abschlusstest) · No hints (Keine Hinweise)</p>':`<details class="guide"><summary>Grammar Guide (Grammatikhilfe)</summary>${esc(jm.rule)}</details>`}<p>${p.includes("___")?"Complete the sentence. (Ergänze den Satz.)":"Follow the instruction. (Bearbeite die Aufgabe.)"}</p><p class="sentence">${esc(p)}</p><form id="jf">${jstage===0&&options.length>1?`<select required id="ja"><option value="">Choose… (Auswählen…)</option>${options.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:'<textarea required id="ja" rows="2" autocapitalize="none" spellcheck="false"></textarea>'}<button id="jc">${jstage===3?'Submit (Abgeben)':'Check answer (Antwort prüfen)'}</button><button type="button" id="jn" hidden>Continue (Weiter) →</button></form><div id="feedback" aria-live="polite"></div>`;let inp=work.querySelector('#ja'),f=work.querySelector('#feedback');work.querySelector('#jf').onsubmit=e=>{e.preventDefault();let ok=a.split('~').some(x=>jnorm(x)===jnorm(inp.value));if(jstage===3){if(!ok)jerrors.push([p,inp.value,a]);juniorNext();return}if(ok){f.textContent='Excellent! (Sehr gut!)';f.className='good';inp.disabled=true;work.querySelector('#jc').hidden=true;work.querySelector('#jn').hidden=false}else{jtries++;f.className='bad';f.textContent=jtries<3?jm.rule:'Compare (Vergleiche): '+a}};work.querySelector('#jn').onclick=juniorNext}
function jnorm(s){return norm(s).replace(/\b(i)'m\b/g,'i am').replace(/\b(he|she|it)'s\b/g,'$1 is').replace(/\b(you|we|they)'re\b/g,'$1 are').replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(he|she|it)'d\b/g,'$1 would').replace(/mustn't/g,'must not').replace(/needn't/g,'need not').replace(/\b(i|you|we|they)'d\b/g,'$1 would')}
function juniorNext(){jpos++;let n=jgroup().length;js.pos[jstage]=jpos<n?jpos:0;js.errors=jerrors;let pass=jstage!==3||(n-jerrors.length)/n>=.8;if(jpos===n&&pass&&!js.done.includes(jstage))js.done.push(jstage);putLocal('gm-junior-'+jk,js);if(jpos<n)return juniorRender();work.innerHTML=`<h2>${pass?'Well done!':'Keep practising!'}</h2><p>${jstage===3?`${n-jerrors.length}/${n} correct`:'Stage completed'}</p>`+jerrors.map(x=>`<p>${esc(x[0])}<br>Your answer (Deine Antwort): ${esc(x[1])}<br>Expected (Erwartete Antwort): ${esc(x[2])}</p>`).join('')+'<button onclick="juniorDash()">Back to levels (Zurück zu den Stufen)</button>'}
let vs=getLocal('gm-verb-settings',{grade:5,from:'A',to:'Z',scope:'all',amount:20}),vp=getLocal('gm-verb-progress',{}),selected=null,session=[],vi=0,vm='',mistakes=[],attempt=0;
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function pool(){return verbData.filter(v=>Number(v[0])<=vs.grade&&(vs.scope!=='new'||Number(v[0])===vs.grade)&&v[1][0].toUpperCase()>=vs.from&&v[1][0].toUpperCase()<=vs.to)}
function chosen(){return pool().filter(v=>selected===null||selected.has(v[1]))}
function vset(k,v){vs[k]=v;if(vs.from>vs.to)vs.to=vs.from;selected=null;putLocal('gm-verb-settings',vs);verbMenu()}
function opts(a,v){return a.map(x=>`<option ${String(x)===String(v)?'selected':''}>${x}</option>`).join('')}
function vmaster(v){return Array.from({length:vs.grade<=6?2:3},(_,i)=>(vp[v[1]+':'+i]?.streak||0)>=3).every(Boolean)}
function vb(en,de){return vs.grade<=7?en+" ("+de+")":en}
function verbMenu(){home.hidden=false;work.hidden=true;let p=pool(),c=chosen();home.innerHTML=`<button class="secondary" onclick="menu()">← Grades</button><h2>Irregular Verb Mastery</h2><div class="guide"><label>Grade <select onchange="vset('grade',Number(this.value))">${opts([5,6,7,8,9,10],vs.grade)}</select></label> <label>From <select onchange="vset('from',this.value)">${opts(letters,vs.from)}</select></label> <label>To <select onchange="vset('to',this.value)">${opts(letters.filter(x=>x>=vs.from),vs.to)}</select></label><p><label>Vocabulary <select onchange="vset('scope',this.value)">${opts(['all','new'],vs.scope)}</select></label> <label>Length <select onchange="vset('amount',this.value)">${opts([10,20,30,'all'],vs.amount)}</select></label></p></div><p>${c.length} selected · ${c.filter(vmaster).length} mastered</p><details><summary>Custom selection</summary><button onclick="selected=new Set();verbMenu()">Clear</button><button onclick="selected=null;verbMenu()">Select all</button><div class="verbgrid">${p.map(v=>`<label><input type="checkbox" ${selected===null||selected.has(v[1])?'checked':''} onchange="toggleVerb('${v[1]}',this.checked)">${esc(v[1])}</label>`).join('')}</div></details><div>${['Learn','Practise','Translation','In Context','Mastery Test','Repeat Mistakes'].map(m=>`<button ${!c.length?'disabled':''} onclick="verbStart('${m}')">${m}</button>`).join('')}</div>`}
function toggleVerb(v,on){if(selected===null)selected=new Set(pool().map(x=>x[1]));if(on)selected.add(v);else selected.delete(v);verbMenu()}
function shuffle(a){return a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
const context=Object.fromEntries(`be|I|at home.
break|I|my cup.
buy|I|a book.
come|I|home.
do|I|my homework.
eat|I|an apple.
fall|I|off my bike.
feed|I|my cat.
find|I|my pen.
forget|I|my bag.
get|I|a letter.
give|I|Mia a gift.
go|I|to the park.
have|I|lunch.
hear|I|the song.
know|I|the answer.
make|I|a cake.
meet|I|my friend.
put|I|the book on the desk.
read|I|the book.
ring|I|the bell.
run|I|to school.
say|I|hello.
see|I|a dog.
send|I|a letter.
sing|I|a song.
sit|I|on the chair.
sleep|I|for eight hours.
spell|I|my name.
take|I|a photo.
tell|I|a story.
think|I|about it.
wear|I|my new shoes.
win|I|the game.
write|I|a letter.
drink|I|some water.
swim|I|in the lake.
ride|I|my bike.
bring|I|my lunch.
build|I|a house.
choose|I|a book.
cut|I|the paper.
draw|I|a picture.
feel|I|better.
fly|I|to London.
hang|I|the picture on the wall.
hit|I|the ball.
hurt|I|my leg.
keep|I|the ticket.
lay|I|the book on the table.
leave|I|the house.
lend|I|Tom a pen.
lose|I|my key.
pay|I|for lunch.
sell|I|my bike.
show|I|Mia the photo.
spend|I|my money.
stand|I|by the door.
sweep|I|the floor.
understand|I|the question.
wake up|I|early.
become|I|a teacher.
beat|I|Tom at chess.
bleed|My finger|a little.
burn|I|the toast.
cost|The ticket|five pounds.
dream|I|about a holiday.
fight|I|with my brother.
freeze|The water|in the garden.
grow up|I|in a small town.
hide|I|the gift.
hold|I|the baby.
mean|I|something different.
sink|The boat|in the lake.
smell|I|the flowers.
speak|I|to my teacher.
throw|I|the ball.
begin|The film|at six.
catch|I|the bus.
dig|I|a hole.
drive|I|to town.
grow|I|some flowers.
lead|I|the group.
shine|The sun|all day.
shoot|I|a short film.
spill|I|my juice.
spring up|New shops|in town.
steal|Someone|my bike.
teach|I|English.
tear|I|the paper.
deal with|I|the problem.
let|I|the dog out.
lie|I|on the sofa.
shake|I|the bottle.
quit|I|my job.
rise|The sun|early.
stick|I|the photo on the wall.
tread|I|on a leaf.`.split('\n').map(x=>{let [v,s,o]=x.split('|');return [v,[s,o]]}));
function verbStart(m){vm=m;let p=chosen();if(m==='Learn'){verbLearn(p);return}if(m==='In Context')p=p.filter(v=>context[v[1]]);if(m==='Repeat Mistakes')p=p.filter(v=>Object.keys(vp).some(k=>k.startsWith(v[1]+':')&&vp[k].wrong));let n=vs.amount==='all'?p.length:Number(vs.amount);session=shuffle(p).slice(0,n).map(v=>({v,idx:Math.floor(Math.random()*(vs.grade<=6?2:3))}));vi=0;mistakes=[];if(!session.length){verbMenu();home.insertAdjacentHTML('beforeend','<p>No verbs to repeat in this selection.</p>');return}verbRender()}
function verbLearn(p){home.hidden=true;work.hidden=false;work.innerHTML=`<button class="secondary" onclick="verbMenu()">← Selection</button><h2>Learn · Grade ${vs.grade} · ${vs.from}–${vs.to}</h2><button onclick="verbLearn(shuffle(chosen()))">Shuffle</button><button onclick="window.print()">Print</button><p>Hide columns: ${['Infinitive','Simple Past',...(vs.grade>=7?['Past Participle']:[]),'German'].map((x,i)=>`<label><input type="checkbox" onchange="work.querySelectorAll('.vc${i}').forEach(e=>e.style.visibility=this.checked?'hidden':'visible')">${x}</label> `).join('')}</p><div style="overflow:auto"><table class="verbtable"><thead><tr>${['Infinitive','Simple Past',...(vs.grade>=7?['Past Participle']:[]),'German'].map((x,i)=>`<th class="vc${i}">${x}</th>`).join('')}</tr></thead><tbody>${p.map(v=>`<tr>${[v[1],v[2],...(vs.grade>=7?[v[3]]:[]),v[4]].map((x,i)=>`<td class="vc${i}">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function verbRender(){home.hidden=true;work.hidden=false;attempt=0;let {v,idx}=session[vi],forms=v.slice(1,vs.grade<=6?3:4),answers=forms[idx].split('/'),prompt='';if(vm==='Translation'){idx=vi%2?0:3;answers=idx===0?[v[1]]:v[4].split(';');prompt=idx===0?'Translate into English: '+v[4]:'Translate into German: '+v[1]}else if(vm==='In Context'){idx=vs.grade>=7&&vi%2?2:1;answers=forms[idx].split('/');prompt=idx===1?'Yesterday, '+context[v[1]][0]+' ___ '+context[v[1]][1]+' ('+v[1]+')':context[v[1]][0]+' '+(context[v[1]][0]==='I'||context[v[1]][0]==='We'||context[v[1]][0]==='They'||context[v[1]][0]==='New shops'?'have':'has')+' already ___ '+context[v[1]][1]+' ('+v[1]+')';if(v[1]==='be'&&idx===1)answers=['was']}else{prompt=forms.map((x,i)=>i===idx?'___':x).join(' – ')+' · '+v[4]}work.innerHTML=`<button class="secondary" onclick="verbMenu()">← Selection</button><h2>${vm}</h2><progress max="${session.length}" value="${vi}"></progress><p>${vi+1} / ${session.length}</p><p class="sentence">${esc(prompt)}</p><form id="vf"><input required id="va" autocomplete="off" autocapitalize="none" spellcheck="false"><button id="vc">${vm==='Mastery Test'?'Submit':'Check'}</button><button type="button" id="vn" hidden>Continue →</button></form><div id="feedback" aria-live="polite"></div>`;let f=work.querySelector('#feedback'),inp=work.querySelector('#va');work.querySelector('#vf').onsubmit=e=>{e.preventDefault();let ok=answers.some(a=>jnorm(a)===jnorm(inp.value));let key=v[1]+':'+idx,stat=vp[key]||{streak:0,wrong:false};if(!attempt){if(!ok){mistakes.push([prompt,inp.value,answers.join(' / ')]);stat.streak=0;stat.wrong=true}else{stat.streak++;if(stat.streak>=3)stat.wrong=false}vp[key]=stat;putLocal('gm-verb-progress',vp)}attempt++;if(vm==='Mastery Test')return verbNext();if(ok){f.textContent='Correct!';f.className='good';inp.disabled=true;work.querySelector('#vc').hidden=true;work.querySelector('#vn').hidden=false}else{f.className='bad';f.textContent=attempt===1?'Try again. First letter: '+answers[0][0]:'Remember: '+answers.join(' / ');work.querySelector('#vn').hidden=false}};work.querySelector('#vn').onclick=verbNext}
function verbNext(){vi++;if(vi<session.length)return verbRender();work.innerHTML=`<h2>Training complete</h2><p>${session.length-mistakes.length} / ${session.length} correct on first attempt.</p>`+mistakes.map(x=>`<p>${esc(x[0])}<br>Your answer: ${esc(x[1])}<br>Expected: ${esc(x[2])}</p>`).join('')+'<button onclick="verbMenu()">Back to selection</button><button onclick="verbStart(\'Repeat Mistakes\')">Repeat mistakes</button>'}
menu();

const verbLabels={'Grade':'Klasse','From':'Von','To':'Bis','Vocabulary':'Wortschatz','Length':'Anzahl','Custom selection':'Eigene Auswahl','Clear':'Auswahl löschen','Select all':'Alle auswählen','Learn':'Lernen','Practise':'Üben','Translation':'Übersetzung','In Context':'Im Satz','Mastery Test':'Abschlusstest','Repeat Mistakes':'Fehler wiederholen','Shuffle':'Mischen','Print':'Drucken','Hide columns:':'Spalten ausblenden:','Check':'Prüfen','Submit':'Abgeben','Continue →':'Weiter','Back to selection':'Zurück zur Auswahl','Repeat mistakes':'Fehler wiederholen','← Selection':'Zurück zur Auswahl','Training complete':'Training abgeschlossen','all':'alle','new':'neue'};
function verbBilingual(root){if(vs.grade>7)return;let walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){let t=n.nodeValue.trim();if(verbLabels[t]){if(n.parentElement.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=t;n.nodeValue=n.nodeValue.replace(t,t+' ('+verbLabels[t]+')')}}}
const baseVM=verbMenu,baseVL=verbLearn,baseVR=verbRender,baseVN=verbNext;
verbMenu=function(){baseVM();verbBilingual(home)};
verbLearn=function(p){baseVL(p);verbBilingual(work)};
verbRender=function(){baseVR();if(vs.grade<=7){let p=work.querySelector('.sentence');let en=vm==='Translation'?(vi%2?'Translate into English. (Übersetze ins Englische.)':'Translate into German. (Übersetze ins Deutsche.)'):vm==='In Context'?'Complete the sentence. (Ergänze den Satz.)':'Complete the missing verb form. (Ergänze die fehlende Verbform.)';let el=document.createElement('p');el.textContent=en;p.before(el)}verbBilingual(work)};
verbNext=function(){baseVN();if(vi>=session.length)verbBilingual(work)};
