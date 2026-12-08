// Cross-grade revision routes and independent advanced exercises.
const links={'9-1':['8-3'],'9-2':['8-10'],'9-6':['8-2'],'9-8':['8-14'],'9-9':['8-14','9-8'],'10-1':['8-9'],'10-2':['8-11'],'10-3':['8-4','8-8'],'10-4':['8-12','9-7'],'10-5':['8-13','9-8','9-9'],'10-6':['8-1','9-4','9-6'],'10-7':['10-3','8-2']};
function jumpGrammar(key){const [g,t]=key.split('-').map(Number);grade=g;openTopic(t)}
function extra(key,guide,rows){const old=revisedData[key];revisedData[key]={guide,rows:rows.trim().split('\n').map(x=>x.split('|')).concat(old.rows.slice(0,0))};}
extra('10-4','<p>Choose the tense from the context. Keep it when changing active to passive: is/are, was/were, has/have been, will be + past participle.</p>',`The council ___ (repair, passive) the bridge every spring. Rewrite with the bridge as subject.|The bridge is repaired by the council every spring~The bridge is repaired every spring|Routine: present passive.
Rewrite: Someone stole our equipment during the night.|Our equipment was stolen during the night|Past passive; equipment is singular.
Rewrite: Volunteers have collected the donations.|The donations have been collected by volunteers~The donations have been collected|Present perfect passive.
Rewrite: They will announce the results tomorrow.|The results will be announced tomorrow|Future passive.
The application ___ (not approve, passive) yet.|has not been approved|Yet signals present perfect.
Ask: when / the stadium / build (past passive)|When was the stadium built|Past question.
Correct: The documents were send yesterday.|The documents were sent yesterday|Past participle of send.
Rewrite: You must return the forms by Friday.|The forms must be returned by Friday|Modal + be + participle.
The exhibition ___ (visit, passive) by thousands last year.|was visited|Finished past.
Rewrite: The company employs 200 people.|200 people are employed by the company|Present passive.
The missing files ___ (find, passive) already.|have already been found~have been found already|Present perfect passive.
Rewrite: Nobody informed the passengers.|The passengers were not informed|Negative past passive.
Ask: the invitations / send / yet (present perfect passive)|Have the invitations been sent yet|Have + subject + been.
Rewrite: They can recycle these containers.|These containers can be recycled|Modal passive.
The new library ___ (open, passive) next month. Use will.|will be opened|Future passive.
Correct: The road has been close since Monday.|The road has been closed since Monday|Use closed.
Rewrite: A local artist designed the logo.|The logo was designed by a local artist|Keep agent.
The rooms ___ (clean, passive) daily.|are cleaned|Present plural.
Rewrite: They have not published the report.|The report has not been published|Negative perfect.
Ask: where / the products / manufacture (present passive)|Where are the products manufactured|Present plural.`);
extra('10-3','<p>Choose Type 1 for a realistic future condition and Type 2 for an imagined situation. Use present + will or past + would.</p>',`Real possibility: If the weather improves, we ___ (continue) the expedition.|will continue|Type 1 result.
Imaginary: If I ___ (be) in charge, I would change the rules.|were~was|Type 2 condition.
Real: Unless you ___ (submit) the form, you will lose your place.|submit|Unless means if not.
Imaginary: If public transport were cheaper, more people ___ (use) it.|would use|Type 2 result.
Correct: If the train will be late, we will call you.|If the train is late we will call you|Present after if.
Ask: what / you / change / if you were mayor|What would you change if you were mayor|Would question.
Rewrite using unless: If you do not hurry, you will miss the train.|Unless you hurry you will miss the train|Remove negative.
Imaginary: I ___ (not accept) the offer if I were you.|would not accept|Negative result.
Real: If the tickets ___ (sell) out, we will stay home.|sell|Present plural.
Imaginary: If she ___ (know) the password, she would log in.|knew|Past of know.
Real: If the council agrees, the project ___ (start) in June.|will start|Future result.
Imaginary: If we ___ (not live) so far away, we would visit more often.|did not live|Past negative.
Correct: If I would earn more, I would save more.|If I earned more I would save more|Past condition.
Ask: what / happen / if we miss the deadline (Type 1)|What will happen if we miss the deadline|Will question.
Real: Unless it ___ (stop) raining, the match will be cancelled.|stops|Present third person.
Imaginary: If he had more experience, he ___ (apply) for the job.|would apply|Would + base.
Real: We ___ (not finish) on time if the computer breaks.|will not finish|Negative future.
Imaginary: If I ___ (speak) Japanese, I would work in Tokyo.|spoke|Past of speak.
Correct: If she studies, she would pass. (Type 1)|If she studies she will pass|Match Type 1.
Imaginary: What ___ (you / do) if you found a wallet?|would you do|Question order.`);
const baseOpen=revisedOpen;
revisedOpen=function(g,t){const key=g+'-'+t;const m=revisedData[key];rv={...m,title:modules[key]?.title||'If-clauses Type 1'};rt='gm5-spiral-'+key;try{rs=JSON.parse(localStorage.getItem(rt))||{done:[],pos:{},test:[]}}catch(e){rs={done:[],pos:{},test:[]}};const split=m.rows.length-10;rv.groups=Array.from({length:6},(_,i)=>m.rows.slice(Math.floor(i*split/6),Math.floor((i+1)*split/6)));rv.groups.push(m.rows.slice(split));if(links[key])rv.guide='<p><b>Need a grammar refresher?</b> Review the earlier explanations:</p>'+links[key].map(k=>`<button type="button" class="secondary" onclick="jumpGrammar('${k}')">Year ${k.split('-')[0]} · ${modules[k]?.title||'If-clauses Type 1'} →</button>`).join('')+m.guide;revisedDash()};
revisedProgress=function(g,t){try{return (JSON.parse(localStorage.getItem(`gm5-spiral-${g}-${t}`))?.done.length||0)+'/7 stages mastered'}catch(e){return '0/7 stages mastered'}};
// Supplement the compact authored sets with distinct existing exercises, preserving original prompts and answers.
for(const [key,m] of Object.entries(revisedData)){if(m.rows.length>=22)continue;const existing=new Set(m.rows.map(r=>r[0]));const pool=(modules[key]?.levels||levels.map(x=>x[1])).flat().filter(x=>x[1].length===1);for(const [prompt,answers,hint,kind] of pool){const s=prompt.replace(/\|/g,'___');if(existing.has(s))continue;existing.add(s);m.rows.push([s,answers[0],hint]);if(m.rows.length>=28)break;}}
