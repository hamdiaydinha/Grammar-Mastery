// Individually authored core exercises. Each row: prompt | answer variants | targeted clue.
const revisedData={};
function R(keys,guide,rows){for(const key of keys.split(' '))revisedData[key]={guide,rows:rows.trim().split('\n').map(s=>s.split('|'))};}
R('8-2 9-6',`<h3>Usage</h3><p>Use the past perfect for an action before another past action.</p><h3>Formation</h3><p>had + past participle: She had left before I arrived.</p><h3>Negation and questions</h3><p>He hadn't eaten. Had they arrived? Why had she left?</p><h3>Common mistakes</h3><p>Not had went, but had gone. Use the simple past for the later event.</p>`, `When I arrived, the film ___ already ___ (start).|had already started~had started|The film began first; use had + started. Write the whole verb phrase.
Before lunch, we ___ (finish) our work.|had finished|Finish is regular.
The bus ___ (leave) before Ben reached the stop.|had left|leave – left – left
She was hungry because she ___ (not eat).|had not eaten|Use had not + eaten.
They ___ (not see) snow before the trip.|had not seen|see – saw – seen
Write a question: he / lock the door / before he left|Had he locked the door before he left|Put had before he.
Write a question: why / Mia / leave early|Why had Mia left early|Start with why, then had.
Correct: I had forgot my bag.|I had forgotten my bag|forget – forgot – forgotten
Join using before: Sam packed his bag. He went to bed.|Sam had packed his bag before he went to bed|The packing happened first.
The ground was wet because it ___ (rain) earlier.|had rained|The rain happened before the past situation.
When the guests arrived, Dad ___ (make) dinner.|had made|make – made – made
I couldn't call because I ___ (lose) my phone.|had lost|lose – lost – lost
By the time school began, we ___ (read) the story.|had read|Read has the same written participle.
She knew the answer because she ___ (study) the topic.|had studied|Change y to i before ed.`);
R('8-3 9-1',`<h3>Usage</h3><p>Can expresses ability; must expresses obligation; may expresses permission. Use substitutes when a modal has no suitable tense form.</p><h3>Formation</h3><p>can + base verb; be able to; have to; be allowed to. Yesterday I had to work. Tomorrow I will be able to swim.</p><h3>Negation and questions</h3><p>Mustn't means forbidden; don't have to means not necessary. Can you swim? Did you have to pay?</p><h3>Common mistakes</h3><p>She can swim, not can swims or can to swim.</p>`, `I ___ swim when I was five. (past ability: can)|could|Past of can.
You ___ touch the hot pan. (forbidden: must)|must not|Forbidden is must not.
Yesterday we ___ wear uniforms. (have to)|had to|Past obligation.
Next year she will ___ drive. (be able to)|be able to|After will use the base form.
We ___ pay yesterday; entry was free. (not have to)|did not have to|No obligation in the past.
Ask using can: you / help me|Can you help me|Modal before subject.
Ask using have to: they / leave early / yesterday|Did they have to leave early yesterday|Use did and base form.
Correct: He can plays tennis.|He can play tennis|No s after can.
Rewrite using allowed: We could enter the room. (permission)|We were allowed to enter the room|Past permission with were.
At the library you ___ shout. (forbidden: must)|must not|A prohibition.
Last night I ___ finish the report. (have to)|had to|Past form of have to.
Tomorrow we will ___ use the pool. (be allowed to)|be allowed to|Future permission.
She ___ speak French when she was six. (can)|could|Past ability.
Correct: Did you had to wait?|Did you have to wait|After did use have.`);
R('8-5',`<h3>Usage</h3><p>Use one or ones instead of repeating a countable noun.</p><h3>Formation</h3><p>One replaces a singular noun; ones replaces a plural noun. I like the red bag, not the blue one. These shoes are nicer than the old ones.</p><h3>Questions and negatives</h3><p>Which one do you want? I don't like the big ones.</p><h3>Common mistakes</h3><p>Do not use one to replace an uncountable noun such as water.</p>`, `I need a pen. Have you got ___?|one|Pen is singular.
These socks are wet. Get some dry ___.|ones|Socks is plural.
Which cake? The chocolate ___.|one|One cake.
I don't like those chairs. I prefer the small ___.|ones|Several chairs.
My phone is broken. I need a new ___.|one|A single phone.
Complete: Which ___ are yours, the black shoes or the white shoes?|ones|Shoes is plural.
Rewrite without repeating bag: I want the green bag.|I want the green one|Replace bag.
Rewrite without repeating apples: I like the sweet apples.|I like the sweet ones|Replace plural apples.
Correct: Which ones is your bike?|Which one is your bike|Bike is singular.
These books are easy, but those ___ are difficult.|ones|Plural books.
I lost my ticket and bought another ___.|one|Singular ticket.
Which ___ do you prefer, the red coat or the blue coat?|one|One coat.
We need clean plates, not dirty ___.|ones|Plural plates.
Correct: I prefer the smaller ones. (talking about one desk)|I prefer the smaller one|One desk.`);
R('8-6',`<h3>Usage</h3><p>Question tags ask for agreement or confirmation.</p><h3>Formation</h3><p>Positive statement + negative tag; negative statement + positive tag. Use the same auxiliary and a subject pronoun.</p><p>She is here, isn't she? They don't swim, do they? Tom plays football, doesn't he?</p><h3>Common mistakes</h3><p>Use did for simple past without an auxiliary. I am late, aren't I?</p>`, `You are ready, ___?|aren't you|Positive be needs a negative tag.
Mia likes music, ___?|doesn't she|Simple present, she.
They didn't come, ___?|did they|Negative past needs positive did.
We can stay, ___?|can't we|Repeat can in the negative.
He isn't tired, ___?|is he|Negative statement.
The bus arrived late, ___?|didn't it|Simple past, bus = it.
Your parents work here, ___?|don't they|Plural subject.
She has finished, ___?|hasn't she|Repeat has.
Correct: You won't forget, won't you?|You won't forget, will you|Negative statement needs positive tag.
I am next, ___?|aren't I|Special tag for I am.
The boys were noisy, ___?|weren't they|Repeat were.
Sam doesn't eat meat, ___?|does he|Positive does.
We should go, ___?|shouldn't we|Repeat should.
It rained yesterday, ___?|didn't it|Past action.`);
R('8-7',`<h3>Usage</h3><p>Who asks about people. In a subject question, who does the action. In an object question, someone else does it.</p><h3>Formation</h3><p>Who called you? (subject; no did). Who did you call? (object; did + base verb). Who lives here? Who do you visit?</p><h3>Common mistakes</h3><p>Who broke the glass? Not Who did break the glass? in a normal subject question.</p>`, `Ask about the subject: Mia opened the door.|Who opened the door|Who replaces Mia.
Ask about the object: Ben called Lisa.|Who did Ben call|Use did + call.
Ask about the subject: Tom lives here.|Who lives here|Keep the third-person form.
Ask about the object: You visit your aunt.|Who do you visit|Use do.
Ask about the subject: A boy found the key.|Who found the key|No did needed.
Ask about the object: Ella likes Sam.|Who does Ella like|Use does + like.
Ask about the subject: Dad made dinner.|Who made dinner|Keep made.
Ask about the object: They invited Max.|Who did they invite|Past object question.
Correct: Who did wrote the letter? (subject question)|Who wrote the letter|No did.
Ask about the object: He helps his sister.|Who does he help|Does + base verb.
Ask about the subject: Lucy won the race.|Who won the race|Who is the subject.
Ask about the object: We met Anna.|Who did we meet|Use did + meet.
Ask about the subject: Jack teaches English.|Who teaches English|Keep teaches.
Correct: Who did you saw?|Who did you see|After did use see.`);
R('8-8 10-3',`<h3>Usage</h3><p>Type 1 describes a real future possibility. Type 2 describes an imaginary or unlikely situation.</p><h3>Formation</h3><p>Type 1: if + present, will + base verb. Type 2: if + past, would + base verb.</p><h3>Negation and questions</h3><p>If I didn't live here, I would miss my friends. What would you do if you won?</p><h3>Examples and mistakes</h3><p>If I were rich, I would travel. Do not put would in the if-clause in these exercises.</p>`, `Type 2: If I ___ (have) a dog, I would walk it daily.|had|Use past after if.
Type 2: If she knew the answer, she ___ (tell) us.|would tell|Would + base verb.
Type 2: If we ___ (live) near the sea, we would swim.|lived|Past form.
Type 2: If he ___ (not be) busy, he would come.|were not~was not|Negative past of be.
Type 2: I ___ (not buy) that car if I were you.|would not buy|Negative would.
Build a question: what / you / do / if you won?|What would you do if you won|Would before subject.
Correct: If I would have wings, I would fly.|If I had wings I would fly|Past after if.
Type 2: If the shop ___ (be) open, we would go in.|were~was|Imaginary condition.
Type 2: If I spoke Spanish, I ___ (work) in Madrid.|would work|Result with would.
Type 2: If they ___ (not miss) us, they would not call.|did not miss|Past negative.
Type 2: If you ___ (find) a wallet, what would you do?|found|find – found – found
Type 2: She would help if she ___ (know) how.|knew|Past of know.
Correct: We would went if we had time.|We would go if we had time|Would + base verb.
Type 2: If I were taller, I ___ (play) basketball.|would play|Imaginary result.`);
R('8-9 10-1',`<h3>Usage</h3><p>Simple present: habits and facts. Present progressive: actions happening now or temporary situations.</p><h3>Formation</h3><p>She walks. She is walking. Use am/is/are + -ing.</p><h3>Negation and questions</h3><p>She doesn't walk. She isn't walking. Does she walk? Is she walking?</p><h3>Common mistakes</h3><p>Use simple present with know, like and usually with other state verbs.</p>`, `Every morning, Leo ___ (walk) to school.|walks|Habit, third person.
Look! The dog ___ (run) across the road.|is running|Now; double n.
My parents ___ (work) on Saturdays.|work|Routine, plural.
I ___ (not understand) this rule.|do not understand|Understand is a state verb.
Listen! The children ___ (not sing); they are talking.|are not singing|Action now, plural.
Ask: she / play tennis / every week|Does she play tennis every week|Habit question.
Ask: they / wait / right now|Are they waiting right now|Progressive question.
Correct: He is knowing the answer.|He knows the answer|Know is a state verb.
Correct: My sister go to school by bus.|My sister goes to school by bus|Third person singular.
This month, I ___ (stay) with my aunt.|am staying|Temporary situation.
Water ___ (freeze) at zero degrees Celsius.|freezes|General fact.
Be quiet! Dad ___ (sleep).|is sleeping|Action now.
She usually ___ (carry) a small bag.|carries|Consonant + y changes to ies.
Why ___ (you / laugh) right now?|are you laughing|Question about now.`);
R('8-10',`<h3>Usage</h3><p>Adjectives describe nouns; adverbs often describe verbs.</p><h3>Formation</h3><p>A careful driver drives carefully. Happy becomes happily. Good becomes well. Fast and hard can be adverbs without -ly.</p><h3>Examples</h3><p>The soup smells good. She sings well.</p><h3>Common mistakes</h3><p>After look, feel or sound, use an adjective to describe the subject.</p>`, `The music is ___ (loud).|loud|Describes music.
Please speak ___ (slow).|slowly|Describes speak.
She smiled ___ (happy).|happily|Change y to i + ly.
The cake tastes ___ (wonderful).|wonderful|Describes the cake.
He plays football ___ (good).|well|Irregular adverb.
The train moves ___ (fast).|fast|No ly needed.
They worked ___ (hard) all day.|hard|Hard is also an adverb.
Correct: She is a carefully driver.|She is a careful driver|Adjective before noun.
Correct: He answered polite.|He answered politely|Adverb describes answered.
The children were ___ (quiet).|quiet|Describes children.
She opened the box ___ (careful).|carefully|Describes opened.
Your idea sounds ___ (great).|great|Adjective after sounds.
He waited ___ (patient).|patiently|Add ly.
The baby slept ___ (peaceful).|peacefully|Adverb describes slept.`);
R('8-11 10-2',`<h3>Usage</h3><p>Present perfect connects past and present. Since gives a starting point; for gives a length of time.</p><h3>Formation</h3><p>have/has + past participle. I have lived here for two years.</p><h3>Negation and questions</h3><p>She hasn't arrived. Have you finished? How long have you lived here?</p><h3>Common mistakes</h3><p>Since Monday, for three days. Use simple past with a finished time such as yesterday.</p>`, `I have lived here ___ 2020.|since|Starting point.
We have known each other ___ six years.|for|Length of time.
She ___ (live) here since May.|has lived|She + has.
They ___ (not see) him for weeks.|have not seen|Plural have + not + seen.
Ben ___ (not play) tennis since June.|has not played|Ben + has not.
Ask: you / finish your homework / yet|Have you finished your homework yet|Have before subject.
Ask: how long / she / know him|How long has she known him|Has + known.
Correct: I have lived here since three years.|I have lived here for three years|Duration needs for.
Correct: She has went home.|She has gone home|Past participle gone.
We ___ (be) friends since primary school.|have been|be – was/were – been
My brother has had this bike ___ two months.|for|Duration.
The shop has been closed ___ Friday.|since|Starting point.
I ___ (not hear) from her since Monday.|have not heard|hear – heard – heard
How long ___ (you / have) this phone?|have you had|Question with have + had.`);
R('8-12 10-4',`<h3>Usage</h3><p>Use the passive when the action or result is more important than the person doing it.</p><h3>Formation</h3><p>Present: am/is/are + past participle. Past: was/were + past participle.</p><h3>Negation and questions</h3><p>It isn't made here. They weren't invited. Is it sold here? When was it built?</p><h3>Common mistakes</h3><p>Use written, not wrote. The object of the active sentence becomes the passive subject.</p>`, `English ___ (speak) here every day.|is spoken|Present, singular.
The windows ___ (break) yesterday.|were broken|Past, plural.
These bags ___ (make) in Italy.|are made|Present, plural.
The parcel ___ (not deliver) last Monday.|was not delivered|Past negative.
These tickets ___ (not sell) online.|are not sold|Present negative.
Ask: when / the bridge / build|When was the bridge built|Past passive question.
Ask: the rooms / clean / every day|Are the rooms cleaned every day|Present passive question.
Rewrite: Someone stole my bike.|My bike was stolen~My bike was stolen by someone|Object becomes subject.
Correct: The letters were wrote yesterday.|The letters were written yesterday|write – wrote – written
The classroom ___ (clean) every afternoon.|is cleaned|Present routine.
Two paintings ___ (find) last week.|were found|Past plural.
Milk ___ (not produce) in this factory.|is not produced|Present negative.
Rewrite: The storm damaged the roof. (Keep the agent.)|The roof was damaged by the storm|Past passive.
Ask: where / these shoes / make / usually|Where are these shoes usually made~Where are these shoes made usually|Present question.`);
R('8-13',`<h3>Usage</h3><p>Reported speech tells someone what another person says. With a present reporting verb, no backshift is needed.</p><h3>Formation</h3><p>She says (that) she likes music. Change pronouns to match the speaker.</p><h3>Negation and questions</h3><p>He says he doesn't know. She asks if I am ready. Use statement word order in reported questions.</p><h3>Common mistakes</h3><p>Say something; tell someone something.</p>`, `Mia says: “I am tired.” Mia says that ___ tired.|she is|Mia = she.
Tom says: “I like pizza.” Tom says that ___ pizza.|he likes|Change I to he.
The girls say: “We are ready.” They say that ___ ready.|they are|We becomes they.
Ben says: “I don't swim.” Ben says that ___ swim.|he does not|Third person negative.
Ella says: “My bag is blue.” Ella says that ___ bag is blue.|her|Possessive pronoun.
Report: Jack says, “I can help.”|Jack says that he can help~Jack says he can help|Present reporting verb.
Report: Lisa says, “I have a dog.”|Lisa says that she has a dog~Lisa says she has a dog|Change have to has.
Correct: He says that I is tired. (He is talking about himself.)|He says that he is tired~He says he is tired|Change speaker pronoun.
Report: They say, “We don't know.”|They say that they do not know~They say they do not know|No backshift.
Sam says: “I play tennis.” Sam says that ___ tennis.|he plays|Third person s.
Anna says: “I am hungry.” Anna says that ___ hungry.|she is|Change I.
Report: Dad says, “I need help.”|Dad says that he needs help~Dad says he needs help|Present reporting verb.
Mia says: “My shoes are wet.” Mia says that ___ shoes are wet.|her|Possessive.
Report: The boys say, “We can come.”|The boys say that they can come~The boys say they can come|We becomes they.`);
R('8-14 9-8 9-9',`<h3>Usage</h3><p>Report what someone said earlier. In these exercises, use backshift after said.</p><h3>Formation</h3><p>Present → past; present perfect → past perfect; past → past perfect; will → would; can → could.</p><h3>Negation and questions</h3><p>She said she didn't know. He asked if I was ready. She asked where I lived.</p><h3>Common mistakes</h3><p>Reported questions use statement word order, not question word order.</p>`, `Mia said: “I am tired.” Mia said that ___ tired.|she was|Am shifts to was.
Tom said: “I like music.” Tom said that ___ music.|he liked|Present to past.
Ella said: “I will help.” Ella said that ___ help.|she would|Will becomes would.
Ben said: “I don't know.” Ben said that ___ know.|he did not|Present negative shifts to past.
They said: “We have finished.” They said that ___ finished.|they had|Present perfect to past perfect.
Report: Jack said, “I can swim.”|Jack said that he could swim~Jack said he could swim|Can becomes could.
Report: Lisa said, “I lost my keys.”|Lisa said that she had lost her keys~Lisa said she had lost her keys|Past shifts to past perfect.
Correct: He asked where did I live.|He asked where I lived|Statement word order.
Report: She asked me, “Are you ready?”|She asked me if I was ready~She asked me whether I was ready|Yes/no question with if or whether.
Sam said: “I am waiting.” Sam said that ___ waiting.|he was|Progressive backshift.
Anna said: “I have seen it.” Anna said that ___ seen it.|she had|Have becomes had.
Report: Dad said, “I will call.”|Dad said that he would call~Dad said he would call|Will becomes would.
They said: “We can't stay.” They said that ___ stay.|they could not|Can shifts to could.
Report: He asked me, “Where do you work?”|He asked me where I worked|No do in reported question.`);
R('9-2',`<h3>Usage</h3><p>Compare people, things and actions.</p><h3>Formation</h3><p>Short adjectives: tall, taller, tallest. Long adjectives and most -ly adverbs: more/most. Good/well → better → best; bad/badly → worse → worst.</p><h3>Examples</h3><p>She runs faster than me. He works more carefully than I do. This is the least expensive ticket.</p><h3>Common mistakes</h3><p>Not more easier. Use as + adjective/adverb + as for equality.</p>`, `This bag is ___ (heavy) than mine.|heavier|Change y to i.
She speaks ___ (clearly) than her brother.|more clearly|Use more with ly adverbs.
That was the ___ (bad) day of my trip.|worst|Irregular superlative.
He runs ___ (fast) than I do.|faster|Short adverb.
This is the ___ (interesting) book here.|most interesting|Long adjective.
She sings ___ (well) than me.|better|Irregular comparison.
The bus is not as ___ (quick) as the train.|quick|As + base form + as.
Correct: This test is more easier.|This test is easier|Do not use more with er.
Rewrite using as: Both rooms are equally large.|One room is as large as the other~The rooms are as large as each other|Equality.
The new laptop works ___ (efficiently) than the old one.|more efficiently|Long adverb.
This is the ___ (cheap) ticket.|cheapest|Short adjective.
I feel ___ (good) today than yesterday.|better|Irregular.
She arrived ___ (early) than expected.|earlier|Change y to i.
He answered the ___ (carefully) of all the students.|most carefully|Superlative adverb.`);
R('9-3',`<h3>Usage</h3><p>Relative clauses give information about a noun.</p><h3>Formation</h3><p>Who for people; which for things; that for either in defining clauses. Where for places. You can omit who/which/that when it is the object of a defining clause.</p><h3>Examples</h3><p>The girl who called me is here. The film (that) we watched was great.</p><h3>Common mistakes</h3><p>Do not omit a subject relative pronoun. Do not use that in a non-defining clause after a comma.</p>`, `The woman ___ teaches us is from Wales.|who~that|Person, subject.
The bike ___ I bought is red.|which~that|Thing, object.
This is the café ___ we met.|where|Place.
The boy ___ helped me is my neighbour.|who~that|Person doing action.
The film ___ won the prize was funny.|which~that|Thing doing action.
Remove the relative pronoun: The book that I read was exciting.|The book I read was exciting|That is object.
Join: I know a girl. She speaks four languages.|I know a girl who speaks four languages~I know a girl that speaks four languages|Who replaces she.
Correct: The man lives next door is friendly.|The man who lives next door is friendly~The man that lives next door is friendly|Subject pronoun needed.
Join: This is the song. We heard it yesterday.|This is the song we heard yesterday~This is the song that we heard yesterday~This is the song which we heard yesterday|Object pronoun may be omitted.
The dog ___ barked all night is asleep.|which~that|Subject relative.
The hotel ___ we stayed was cheap.|where|Place.
The teacher ___ I met was kind.|who~that~whom|Person, object.
Remove the relative pronoun: The jacket which she wore was green.|The jacket she wore was green|Object relative.
Join: I found the keys. I lost them yesterday.|I found the keys I lost yesterday~I found the keys that I lost yesterday~I found the keys which I lost yesterday|Object relative.`);
R('9-4',`<h3>Usage</h3><p>Past progressive describes an action in progress at a past time. Simple past often describes an interruption.</p><h3>Formation</h3><p>was/were + -ing. I was reading when the phone rang.</p><h3>Negation and questions</h3><p>They weren't sleeping. Was he working? What were you doing?</p><h3>Common mistakes</h3><p>Not was read or did you reading.</p>`, `At eight last night, I ___ (read).|was reading|Action in progress.
The children ___ (play) when it started to rain.|were playing|Plural subject.
She ___ (run) when she fell.|was running|Double n.
We ___ (not sleep) at midnight.|were not sleeping|Negative progressive.
He ___ (not listen) when I spoke.|was not listening|Singular was.
Ask: you / watch TV / at eight|Were you watching TV at eight|Were before you.
Ask: what / she / do / when you arrived|What was she doing when you arrived|Question word + was.
Correct: They was waiting outside.|They were waiting outside|Plural were.
While I was cooking, the phone ___ (ring).|rang|Short interruption.
At noon, the workers ___ (repair) the road.|were repairing|Ongoing past action.
She was walking home when she ___ (see) a fox.|saw|Completed interruption.
The dog ___ (not bark) when I came in.|was not barking|Negative progressive.
Ask: why / they / laugh|Why were they laughing|Were before they.
While Dad ___ (drive), Mum was reading.|was driving|Parallel ongoing action.`);
R('9-5',`<h3>Usage</h3><p>The present participle is the -ing form. It can describe an action happening at the same time or shorten a relative clause.</p><h3>Formation</h3><p>walk → walking; make → making; run → running. The boy sitting there is my friend. Walking home, I saw a fox.</p><h3>Common mistakes</h3><p>The subject of an introductory participle clause must match the subject of the main clause.</p>`, `Write the present participle of swim.|swimming|Double m.
Write the present participle of dance.|dancing|Drop final e.
The girl ___ (sit) by the window is my sister.|sitting|Double t.
The people ___ (wait) outside are cold.|waiting|Add ing.
The dog ___ (lie) on the sofa is asleep.|lying|Lie changes to lying.
Shorten: The man who is carrying a bag is my dad.|The man carrying a bag is my dad|Remove who is.
Shorten: The students who are working here are volunteers.|The students working here are volunteers|Remove who are.
Correct: The boy runing across the road is Tom.|The boy running across the road is Tom|Double n.
Join using an introductory participle: I walked home. I saw a fox.|Walking home I saw a fox|Same subject I.
The woman ___ (talk) to the teacher is my aunt.|talking|Present participle.
Write the present participle of make.|making|Drop e.
Shorten: The cat which is sleeping on the chair is mine.|The cat sleeping on the chair is mine|Remove which is.
The children ___ (play) in the garden are happy.|playing|Add ing.
Join: She opened the door. She heard music. Use an introductory participle.|Opening the door she heard music|Same subject.`);
R('9-10',`<h3>Usage</h3><p>Use will for spontaneous decisions, promises and predictions based on opinion. Use going to for plans and predictions based on present evidence.</p><h3>Formation</h3><p>will + base verb; am/is/are going to + base verb.</p><h3>Negation and questions</h3><p>I won't forget. She isn't going to come. Will you help? Are they going to travel?</p><h3>Common mistakes</h3><p>Do not omit be before going to.</p>`, `Look at those dark clouds! It ___ (rain). Use going to.|is going to rain|Evidence now.
I think our team ___ (win). Use will.|will win|Opinion prediction.
We have planned a trip. We ___ (visit) Rome. Use going to.|are going to visit|Prior plan.
I promise I ___ (not tell) anyone. Use will.|will not tell|Promise.
She has changed her plan. She ___ (not come). Use going to.|is not going to come|Negative plan.
Ask using will: you / help me|Will you help me|Will before subject.
Ask using going to: they / buy a car|Are they going to buy a car|Be before subject.
Correct: He going to study tonight.|He is going to study tonight|Missing is.
The phone is ringing. I ___ (answer) it! Use will.|will answer|Spontaneous decision.
I hope you ___ (enjoy) the film. Use will.|will enjoy|Hope/prediction.
Look! That glass ___ (fall). Use going to.|is going to fall|Visible evidence.
We ___ (not forget) your birthday. Use will.|will not forget|Promise.
Ask using going to: what / she / cook|What is she going to cook|Question word + is.
Correct: They will to arrive soon.|They will arrive soon|Will + base verb.`);
R('9-11',`<h3>Usage</h3><p>Use simple present for timetables and schedules. Use present progressive for personal arrangements.</p><h3>Formation</h3><p>The train leaves at six. We are meeting at seven.</p><h3>Negation and questions</h3><p>The shop doesn't open tomorrow. I'm not working tonight. When does the bus leave? Are you meeting Tom?</p><h3>Common mistakes</h3><p>Use does + base verb in schedule questions.</p>`, `The train ___ (leave) at 7.30 tomorrow. (timetable)|leaves|Fixed schedule.
I ___ (meet) Anna tonight. (arrangement)|am meeting|Personal arrangement.
The film ___ (start) at eight. (schedule)|starts|Fixed time.
We ___ (not travel) on Friday. (arrangement)|are not travelling~are not traveling|Negative progressive.
The museum ___ (not open) tomorrow. (schedule)|does not open|Negative simple present.
Ask: when / the bus / arrive (timetable)|When does the bus arrive|Does + base verb.
Ask: you / see Tom / tonight (arrangement)|Are you seeing Tom tonight|Progressive question.
Correct: When does the train leaves?|When does the train leave|Base verb after does.
The plane ___ (land) at noon. (timetable)|lands|Schedule.
They ___ (have) dinner with friends tonight. (arrangement)|are having|Personal arrangement.
The concert ___ (begin) at nine. (schedule)|begins|Third person.
She ___ (not work) tomorrow. (arrangement)|is not working|Negative progressive.
Ask: what time / the shop / close (schedule)|What time does the shop close|Does + base.
We ___ (fly) to Dublin on Saturday. (arrangement)|are flying|Personal arrangement.`);
R('10-5',`<h3>Usage</h3><p>Report earlier statements, requests and commands.</p><h3>Formation</h3><p>With a changed time or place: now → then; here → there; tomorrow → the next day; yesterday → the day before. Commands: tell + object + to-infinitive. Requests: ask + object + to-infinitive.</p><h3>Negation</h3><p>She told me not to wait.</p><h3>Questions</h3><p>He asked if I was ready. Use statement word order.</p><h3>Common mistakes</h3><p>Not told me to not go in these exercises; use not to go.</p>`, `Report later: “I am busy now,” she said. She said she was busy ___.|then|Now changes to then.
Report from another place: “I live here,” he said. He said he lived ___.|there|Here changes to there.
Report later: “I'll call tomorrow.” He said he would call ___.|the next day~the following day|Tomorrow changes.
Report: Mum told me, “Don't touch it.”|Mum told me not to touch it|Negative command.
Report: The teacher told us, “Open your books.”|The teacher told us to open our books|Tell + object + to.
Report: She asked me, “Please help me.”|She asked me to help her|Request and pronoun change.
Report: He asked me, “Are you free?”|He asked me if I was free~He asked me whether I was free|Reported yes/no question.
Correct: She asked me where was I going.|She asked me where I was going|Statement word order.
Report: Dad told me, “Don't forget your keys.”|Dad told me not to forget my keys|Negative command.
Report later: “I saw him yesterday.” She said she had seen him ___.|the day before~the previous day|Yesterday changes.
Report: The coach told us, “Run faster.”|The coach told us to run faster|Command.
Report: He asked me, “Please wait outside.”|He asked me to wait outside|Request.
Report: She told him, “Don't be late.”|She told him not to be late|Not to.
Report: He asked me, “Where do you live?”|He asked me where I lived|Backshift and statement order.`);
R('10-6',`<h3>Usage</h3><p>Simple past: completed events. Past progressive: background actions in progress. Past perfect: events before another past event.</p><h3>Formation</h3><p>She left. She was leaving. She had left.</p><h3>Negation and questions</h3><p>She didn't leave. She wasn't leaving. She hadn't left. Did she leave? Was she leaving? Had she left?</p><h3>Common mistakes</h3><p>After did use the base verb; after had use the past participle.</p>`, `Yesterday, the meeting ___ (end) at five.|ended|Completed event.
At five, we ___ (discuss) the problem when the lights went out.|were discussing|Ongoing background.
When I arrived, the train ___ already ___ (leave). Write the whole verb phrase.|had already left|Earlier past event.
She ___ (not hear) the alarm yesterday.|did not hear|Completed past negative.
He was tired because he ___ (not sleep) the night before.|had not slept|Earlier past negative.
Ask: what / you / do / when the phone rang|What were you doing when the phone rang|Ongoing action.
Ask: she / finish / before the meeting began|Had she finished before the meeting began|Earlier action.
Correct: I had saw the film before.|I had seen the film before|Past participle.
While we were walking, it suddenly ___ (start) to rain.|started|Interruption.
The streets were wet because it ___ (rain) overnight.|had rained|Earlier cause.
At midnight, they ___ still ___ (work). Write the whole verb phrase.|were still working|Ongoing action.
I ___ (not recognise) him at the party yesterday.|did not recognise~did not recognize|Finished past event.
Correct: Did you went home?|Did you go home|Base verb after did.
When the police arrived, the thief ___ (escape) already.|had escaped|Earlier event.`);
R('10-7',`<h3>Usage</h3><p>Type 3 describes an unreal past condition and its imagined past result. The real past cannot be changed.</p><h3>Formation</h3><p>If + had + past participle, would have + past participle. If I had studied, I would have passed.</p><h3>Negation and questions</h3><p>If she hadn't missed the bus, she wouldn't have been late. What would you have done if you had known?</p><h3>Common mistakes</h3><p>Do not use would have in the if-clause in these exercises.</p>`, `If I ___ (study), I would have passed.|had studied|Past perfect in condition.
If she had called, I ___ (help).|would have helped|Would have + participle.
If we ___ (leave) earlier, we would have caught the train.|had left|leave – left – left
If he ___ (not forget) his ticket, he would have entered.|had not forgotten|Negative past perfect.
I ___ (not miss) the bus if I had hurried.|would not have missed|Negative result.
Ask: what / you / do / if you had known|What would you have done if you had known|Would before subject.
Correct: If I would have seen him, I would have waved.|If I had seen him I would have waved|Had in condition.
Join using Type 3: She didn't study. She failed.|If she had studied she would not have failed~If she had studied she would have passed|Imagine opposite past.
If they had checked the map, they ___ (not get) lost.|would not have got~would not have gotten|Negative result.
If the driver ___ (see) the sign, he would have stopped.|had seen|see – saw – seen
We ___ (win) if we had played better.|would have won|win – won – won
If you ___ (not tell) me, I would not have known.|had not told|Past perfect negative.
Correct: She would have went if she had had time.|She would have gone if she had had time|Past participle gone.
If I had saved enough money, I ___ (buy) the laptop.|would have bought|buy – bought – bought`);
R('8-4',`<h3>Usage</h3><p>Type 1 describes a real future possibility.</p><h3>Formation</h3><p>If + simple present, will + base verb. If it rains, we will stay home.</p><h3>Negation and questions</h3><p>If you don't hurry, you will miss the bus. What will you do if it rains?</p><h3>Common mistakes</h3><p>Use present, not will, after if in these exercises.</p>`, `If it ___ (rain), we will stay home.|rains|Present after if.
If you hurry, you ___ (catch) the bus.|will catch|Will in result.
If Mia ___ (study), she will pass.|studies|Third person y to ies.
If he ___ (not come), we will start.|does not come|Present negative.
We ___ (not swim) if it is cold.|will not swim|Negative result.
Ask: what / you / do / if it rains|What will you do if it rains|Will before subject.
Correct: If she will call, I will answer.|If she calls I will answer|Present after if.
If Dad ___ (have) time, he will help.|has|Third person.
If we leave now, we ___ (arrive) early.|will arrive|Will + base.
If you ___ (not eat), you will be hungry.|do not eat|Present negative.
If the shop opens, I ___ (buy) bread.|will buy|Future result.
If he ___ (miss) the train, he will walk.|misses|Add es.
Correct: If I see her, I will tells her.|If I see her I will tell her|Base after will.
If they invite me, I ___ (go).|will go|Future result.`);
// Keep the two proven modules untouched. Other modules use a new storage key.
function revisedProgress(g,t){try{return (JSON.parse(localStorage.getItem(`gm5-${g}-${t}`))?.done.length||0)+'/7 stages mastered'}catch(e){return '0/7 stages mastered'}}
let rv,rs,rl,rq,rt;
function revisedOpen(g,t){rv=revisedData[g+'-'+t];rt=`gm5-${g}-${t}`;try{rs=JSON.parse(localStorage.getItem(rt))||{done:[],pos:{},test:[]}}catch(e){rs={done:[],pos:{},test:[]}};rv.title=modules[g+'-'+t]?.title||'If-clauses Type 1';rv.groups=[rv.rows.slice(0,2),rv.rows.slice(2,3),rv.rows.slice(3,5),rv.rows.slice(5,7),rv.rows.slice(7,8),rv.rows.slice(8,9),rv.rows.slice(9)];revisedDash()}
const rn=['Recognise the Structure','Build the Form','Develop','Questions and Structures','Correct and Transform','Apply Your Knowledge','Mastery Test'];
function revisedDash(){home.hidden=false;work.hidden=true;home.innerHTML=`<button class="secondary" onclick="overview()">← Grade ${grade}</button><h2>${rv.title}</h2><progress max="7" value="${rs.done.length}"></progress><h3>01 · Learn</h3><details class="guide" open><summary>Grammar Guide</summary>${rv.guide}</details><h3>02 · Practise</h3>${rn.map((n,i)=>`${i===6?'<h3>03 · Master</h3>':''}<div class="topic"><b>${rs.done.includes(i)?'✓ ':''}${n}<br><small>${rv.groups[i].length} tasks</small></b><button ${i&&!rs.done.includes(i-1)?'disabled':''} onclick="revisedStart(${i})">Start / resume</button></div>`).join('')}`}
function revisedSave(){try{localStorage.setItem(rt,JSON.stringify(rs))}catch(e){}}
function revisedStart(i){rl=i;rq=rs.pos[i]||0;if(i===6&&!rq)rs.test=[];revisedRender()}
function revisedRender(){home.hidden=true;work.hidden=false;let [s,a,h]=rv.groups[rl][rq],tries=0;let answers=a.split('~');work.innerHTML=`<button class="secondary" onclick="revisedDash()">← Levels</button><h2>${rn[rl]}</h2><progress max="${rv.groups[rl].length}" value="${rq}"></progress><p>Question ${rq+1} / ${rv.groups[rl].length}</p>${rl===6?'<p>No hints · Pass with 80%.</p>':`<details class="guide"><summary>Grammar Guide</summary>${rv.guide}</details>`}<form id="rf"><div class="sentence"></div><textarea required id="ra" rows="2" autocapitalize="none" spellcheck="false" placeholder="Enter your answer"></textarea><button id="rc">${rl===6?'Submit answer':'Check answer'}</button><button type="button" id="rnext" hidden>Continue →</button></form><div id="feedback" aria-live="polite"></div>`;work.querySelector('.sentence').textContent=s;const inp=work.querySelector('#ra'),f=work.querySelector('#feedback');work.querySelector('#rf').onsubmit=e=>{e.preventDefault();let ok=answers.some(x=>norm(x)===norm(inp.value));if(rl===6){rs.test[rq]={ok,s,given:inp.value,expected:answers[0]};revisedNext();return}if(ok){f.className='good';f.textContent='Excellent! Correct answer.';inp.disabled=true;work.querySelector('#rc').hidden=true;work.querySelector('#rnext').hidden=false}else{tries++;f.className='bad';f.textContent='Hint '+Math.min(tries,3)+': '+(tries===1?h:tries===2?'Check the grammar guide. '+h:'Compare your answer with this form: '+answers[0])}};work.querySelector('#rnext').onclick=revisedNext}
function revisedNext(){rq++;if(rq<rv.groups[rl].length){rs.pos[rl]=rq;revisedSave();revisedRender();return}rs.pos[rl]=0;let score=rs.test.filter(x=>x.ok).length,pass=rl!==6||score/rv.groups[6].length>=.8;if(pass&&!rs.done.includes(rl))rs.done.push(rl);revisedSave();work.innerHTML=`<h2>${pass?'Well done!':'Keep practising!'}</h2><p>${rl===6?score+' / '+rv.groups[6].length+' correct':'Level completed.'}</p>`;if(rl===6)for(const x of rs.test.filter(x=>!x.ok)){let p=document.createElement('p');p.textContent=x.s+' | Your answer: '+x.given+' | Expected: '+x.expected;work.append(p)}work.insertAdjacentHTML('beforeend',`<button onclick="${rl<6?'revisedStart('+(rl+1)+')':pass?'revisedDash()':'revisedStart(6)'}">${rl<6?'Next level':pass?'Back to overview':'Retry test'}</button><button class="secondary" onclick="revisedDash()">Back to levels</button>`)}
