/* Forgotten Island - language layer (Thai default, English optional) + story pages.
   Loaded before game.js. Exposes window.I18N. */
(function(){
const LANG_KEY='forgotten-island-lang',VOL_KEY='forgotten-island-volume';
let LANG='th';
try{
 const q=new URLSearchParams(location.search).get('lang');
 const s=localStorage.getItem(LANG_KEY);
 LANG=(q==='en'||q==='th')?q:(s==='en'||s==='th')?s:'th';
}catch(e){}

/* ---------- interface strings ---------- */
const UI={
 th:{
  tagline:'ทุกการเลือกทิ้งร่องรอย<br>ทุกความทรงจำเผยตัวตนที่ซ่อนอยู่',
  thaiTitle:'เกาะแห่งความทรงจำ',
  start:'เริ่มการเดินทาง',cont:'เดินทางต่อจากจุดที่บันทึกไว้',
  soundHint:'♪ แตะหรือกดที่ใดก็ได้เพื่อเปิดเพลง',
  chooseTitle:'เลือกตัวตนของคุณ',chooseSub:'เลือกผู้เดินทางที่คุณต้องการให้เป็นตัวแทนของคุณบนเกาะแห่งนี้',
  woman:'ผู้เดินทางหญิง',man:'ผู้เดินทางชาย',confirm:'ยืนยันตัวละครและเริ่มเกม',
  hint:'E / แตะ เพื่อสำรวจ',explore:'สำรวจ',objLabel:'เป้าหมายต่อไป',memUpdated:'บันทึกความทรงจำอัพเดท',tooFar:'เดินเข้าไปใกล้อีกนิด แล้วค่อยสำรวจ',closeMemory:'ปิดบันทึก',
  paused:'พักการเดินทาง',resume:'เดินทางต่อ',saveExit:'บันทึกและกลับหน้าหลัก',restart:'เริ่มเกมใหม่',
  journal:'บันทึกความทรงจำ',
  download:'ดาวน์โหลดผลลัพธ์',share:'แชร์ผลลัพธ์ ↗',credits:'ดูเครดิตผู้สร้าง',again:'เล่นอีกครั้ง',
  strongest:'YOUR STRONGEST TRAITS',
  saveTouch:'กดค้างที่ภาพ แล้วเลือก “บันทึกรูปภาพ”',saveMouse:'คลิกขวาที่ภาพเพื่อบันทึก หรือกดปุ่มด้านล่าง',
  saveFile:'ดาวน์โหลดไฟล์ภาพ',close:'ปิด',creditBack:'กลับสู่ผลลัพธ์',
  closing:'การเดินทางบางครั้งอาจสิ้นสุดลง แต่ความทรงจำบางอย่างจะยังคงอยู่กับเราเสมอ',
  volume:'เสียงเพลง',language:'ภาษา',
  fullscreen:'เต็มจอ',journalLabel:'บันทึก',pauseLabel:'หยุดเกม',
  objDefault:'สำรวจเกาะและค้นหาความทรงจำ',objStep1:'ขั้นที่ 1',
  toastSaved:'ความทรงจำถูกบันทึกแล้ว',
  toastControls:'W A S D เดิน · ลากเมาส์/นิ้วเพื่อหมุนกล้อง · E สำรวจ',
  err3d:'เริ่มระบบ 3D ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ต (ต้องโหลด three.js) หรือเปิด Hardware Acceleration ใน Browser แล้วรีเฟรชหน้านี้',
  complete:'เสร็จสิ้น',chapterDone:'ความทรงจำของบทนี้ครบแล้ว',
  stepOf:(a,b,c)=>`ขั้นที่ ${a} / ${b} · CHAPTER 0${c}`,
  arrived:'ถึงแล้ว กด E หรือคลิก/แตะปุ่มสำรวจ',
  distance:d=>`อีกประมาณ ${d} เมตร`,
  hintNear:l=>`E / แตะ เพื่อสำรวจ · ${l}`,
  copied:'คัดลอกลิงก์ผลลัพธ์แล้ว',noImage:'ไม่พบภาพผลลัพธ์',imageFail:'โหลดภาพไม่สำเร็จ ลองใหม่อีกครั้ง',
  shareText:n=>`ฉันได้ผลลัพธ์ ${n} จาก Forgotten Island ลองค้นหาตัวตนของคุณดู`,
  skip:'ข้าม',next:'อ่านต่อ',begin:'เริ่มการเดินทาง',go:'ไปต่อ'
 },
 en:{
  tagline:'Every choice leaves a trace.<br>Every memory reveals who you are.',
  thaiTitle:'The Island of Memories',
  start:'Begin the Journey',cont:'Continue your journey',
  soundHint:'♪ Tap or press anywhere to start the music',
  chooseTitle:'Choose who you are',chooseSub:'Choose the traveler who will stand in for you on this island.',
  woman:'The female traveler',man:'The male traveler',confirm:'Confirm and start',
  hint:'E / Tap to explore',explore:'Explore',objLabel:'NEXT OBJECTIVE',memUpdated:'MEMORY JOURNAL UPDATED',tooFar:'Move a little closer to explore this',closeMemory:'Close',
  paused:'Paused',resume:'Resume',saveExit:'Save and return to menu',restart:'Start over',
  journal:'Memory Journal',
  download:'Download result',share:'Share result ↗',credits:'View credits',again:'Play again',
  strongest:'YOUR STRONGEST TRAITS',
  saveTouch:'Press and hold the image, then choose “Save image”',saveMouse:'Right-click the image to save, or use the button below',
  saveFile:'Download image',close:'Close',creditBack:'Back to result',
  closing:'Some journeys end. Some memories stay with us.',
  volume:'Music',language:'Language',
  fullscreen:'Fullscreen',journalLabel:'Journal',pauseLabel:'Pause',
  objDefault:'Explore the island and find the memories',objStep1:'Step 1',
  toastSaved:'Memory saved',
  toastControls:'W A S D to move · drag mouse/finger to turn the camera · E to explore',
  err3d:'Could not start the 3D engine. Please check your internet connection (three.js must load) or enable hardware acceleration in your browser, then refresh this page.',
  complete:'Complete',chapterDone:'All memories of this chapter are found',
  stepOf:(a,b,c)=>`Step ${a} / ${b} · CHAPTER 0${c}`,
  arrived:'You are here. Press E, or click / tap Explore',
  distance:d=>`About ${d} m away`,
  hintNear:l=>`E / Tap to explore · ${l}`,
  copied:'Result link copied',noImage:'Result image not found',imageFail:'Could not load the image. Please try again',
  shareText:n=>`I got ${n} on Forgotten Island. Come and find out who you are.`,
  skip:'Skip',next:'Continue',begin:'Begin the journey',go:'Continue'
 }
};

/* ---------- English versions of the in-game content (keyed by scenario id) ---------- */
const SC_EN={
 beach_voice:{title:"A Voice from the Other Side",text:"A cry for help drifts from behind the rocks. You glimpse a shape moving in the distance. The waves are rising, and there is no one else around.",
  c:["Rush in to help at once","Stop and listen to be sure where the sound comes from","Shout a question first, then move closer","Look for another, safer way in"],
  m:["You answered the cry without knowing what waited behind the rocks.","You took time to understand what you heard before acting.","You tried to communicate before deciding.","You chose the path you thought was safer."]},
 washed_letter:{title:"The Water-Stained Letter",text:"Beside the glass bottle lies a letter. Parts of the ink have faded, but you can still read: “If you come back, don't forget I'm waiting right here.” There is no name.",
  c:["Read every line, even though the paper is torn","Keep the letter in case it becomes a clue","Put it back, as though it isn't yours","Tear away the parts you can't read"],
  m:["You tried to read every word of a letter without knowing whose it was.","You kept the letter without deciding what to do with it.","You chose not to disturb a message that might belong to someone.","You dealt with what troubled you in your own way."]},
 stranger:{title:"The Stranger by the Water",text:"A man stands with his back to the sea. He says, “You're later than I expected,” and asks whether you remember him.",
  c:["Tell him honestly that you don't, but you're willing to listen","Ask how he knows you","Pretend to remember, to see what he says next","Walk away, since you don't know who he is"],
  m:["You admitted you didn't remember him and gave him room to speak.","You wanted to know where his words came from before trusting them.","You tested his response without revealing everything you thought.","You chose not to attach yourself to someone you didn't yet know."]},
 forest_path:{title:"The Fork in the Forest",text:"The path splits in two. One way is lit by sunlight. The other is pitch dark, with the faint sound of a bell. You feel something waiting for you.",
  c:["Take the sunlit path","Follow the sound of the bell","Explore both paths before choosing","Mark the spot and turn back"],
  m:["You chose the path you could clearly see.","You chose to follow what you couldn't yet explain.","You refused to choose until you had seen every option.","You chose to step back and gather yourself first."]},
 broken_doll:{title:"The Doll with No Owner",text:"A small cloth doll sits beneath a tree. One arm is torn off, and the name tag on its chest has been scratched until it cannot be read.",
  c:["Mend the doll as best you can","Search for clues about who owned it","Keep the doll as a reminder","Leave it where it is"],
  m:["You spent a little time caring for something left behind.","You wondered who once loved this doll.","You chose to take this keepsake with you.","You felt some things belong where they are."]},
 locked_cabin:{title:"The Door Locked from Inside",text:"Inside the abandoned cabin, someone knocks three times from within, though the door is locked from the inside. You find a key lying on the floor.",
  c:["Unlock the door at once","Knock back three times","Look for a window or another way in","Leave the key and walk away"],
  m:["You opened the door to face whatever was inside.","You answered before opening the door.","You checked other options before risking the door.","You chose not to enter a place that unsettled you."]},
 mirror:{title:"The Mirror in the Abandoned House",text:"A large mirror reflects you, but your reflection smiles one beat slower than you do. On the frame are the words: “Do you truly remember?”",
  c:["Keep staring at your reflection","Press your hand to the glass to prove it","Cover the mirror with a nearby cloth","Smash the mirror"],
  m:["You did not look away from your reflection.","You wanted to verify what you saw for yourself.","You chose to stop an image that made you feel unsafe.","You destroyed what refused to reflect the truth."]},
 voice_recording:{title:"Your Voice",text:"An old tape player switches on by itself. The voice that comes out is yours: “If you're hearing this, it means you still choose to forget.”",
  c:["Listen to the whole tape, even though you're afraid","Stop the tape and search for other recordings","Destroy the tape player","Take the tape with you"],
  m:["You listened to your own voice until the end.","You wondered whether other recordings lay hidden.","You refused to hear that message any longer.","You kept that voice, though you weren't ready to listen."]},
 door_beneath:{title:"The Door Beneath the Floor",text:"Under the rug is a small door with three latches. A voice says, “Don't open it, if you still want to be who you are.”",
  c:["Open the latches one by one","Ask the voice why","Pull the rug back as if you never saw it","Pry the door open, ignoring the warning"],
  m:["You slowly opened a door that had been hidden away.","You wanted to understand the warning before acting.","You chose to keep this secret for now.","You would not let a warning stop your search."]},
 memory_child:{title:"The Child at the End of the Corridor",text:"A child stands at the end of the corridor. He asks, “If you'd chosen differently that day, would everything be different?” Those eyes feel familiar.",
  c:["Walk toward the child","Ask which day he means","Tell him the past cannot be changed","Apologize, even though you don't know what happened"],
  m:["You walked toward a child who seemed familiar.","You tried to understand the past through a question.","You accepted that what has happened cannot be undone.","You apologized for a feeling you couldn't yet explain."]},
 lighthouse_keeper:{title:"The Lighthouse Keeper",text:"The man from the beach stands before the lighthouse. He says, “You don't have to remember everything. But you must choose what to do with it.”",
  c:["Ask him to tell you the whole truth","Say you're ready to take responsibility for what happened","Say you don't want any more answers","Ask whether he ever tried to help you"],
  m:["You chose to hear the whole truth from the keeper of the lighthouse.","You accepted responsibility, even without knowing every detail.","You chose to set your own boundaries.","You tried to understand the intentions of the one before you."]},
 final_choice:{title:"What You'll Take With You",text:"The lighthouse beam falls on a box. Inside are a photograph of you with someone, an unsent letter, and a key bearing your name. What will you take from the island?",
  c:["The photograph — I want to remember who was once here","The letter — I want to know what was left unsaid","The key — I want to begin with something that is mine","Nothing — I don't want to hold on to the past"],
  m:["You chose to keep the picture of a relationship.","You chose to keep words that were never sent.","You chose what opens the way to the future.","You chose to walk away carrying nothing."]}
};

const END_EN={
 keeper:{sub:"Keeper of the Light on the Tower",desc:"You tend to notice what others need before your own needs. Many people can lean on you. But being a light for others sometimes makes you forget to ask yourself how tired you are. Caring for someone does not have to mean carrying everything alone.",quote:"Sometimes the one who guides everyone deserves to be guided too."},
 truth:{sub:"Seeker of Truth",desc:"You are rarely satisfied with surface explanations. You want to know what lies beneath, and you are willing to face uncomfortable truths to understand more. But chasing every answer can wear you out when some things have no clear answer.",quote:"Truth may not make everything easier, but it lets you choose with understanding."},
 voyager:{sub:"The Traveler Without an End",desc:"You value freedom and charting your own course. You dislike having others decide for you, and you are ready to begin again when a path no longer feels like you. Just be careful that always moving forward doesn't become a way to avoid what you still need to face.",quote:"Freedom is not having nowhere to return to. It is choosing when to return."},
 shadow:{sub:"Shadow Hidden in Reverie",desc:"You may keep certain feelings deeper than others can see. You observe your surroundings and guard how much of your inner self you reveal. Protecting your heart isn't wrong, but sometimes letting someone see who you truly are doesn't make you weak.",quote:"What is hidden does not disappear, and facing it may be where it begins."},
 guardian:{sub:"Guardian of Time's Resting Place",desc:"You treasure bonds, memories, and what once held meaning. You often try to preserve what matters, even after circumstances have changed. Remember that letting go sometimes doesn't mean you never loved or cared.",quote:"Protecting something may mean letting it travel on."},
 wanderer:{sub:"Wanderer of the Quiet",desc:"You like to observe and spend time with your own thoughts. You may not rush to respond to everything, but once you choose, there is usually a reason in your own way. Being quiet doesn't mean you feel nothing, and being alone doesn't have to mean being lonely.",quote:"Even if no one hears your voice, the path you chose still has meaning."},
 awakener:{sub:"A Story Yet to Be Defined",desc:"Your answers don't lean in a single direction. You adapt to circumstances and see many sides of the same story. Some might call this uncertainty, but sometimes it is the ability not to cling to an old image of yourself.",quote:"You don't have to be the same person in every chapter of your life."}
};

const SPOT_EN={
 washed_letter:{label:"Glass bottle and letter",step:"Walk along the beach to the glass bottle with a rolled letter beside it"},
 beach_voice:{label:"Glowing figure by the rocks",step:"Continue to the rocks by the water, where a glowing blue figure stands"},
 stranger:{label:"The stranger at the end of the beach",step:"Walk to the very end of the beach to meet the stranger"},
 forest_path:{label:"The bell in the red tree",step:"Head into the forest to the red-leafed tree with a bronze bell hanging beside the path"},
 broken_doll:{label:"The doll beneath the withered tree",step:"Follow the path to the golden withered tree and approach the doll sitting against its roots"},
 locked_cabin:{label:"The locked wooden cabin",step:"Continue to the front door of the wooden cabin beside the path"},
 mirror:{label:"The mirror in the abandoned house",step:"Walk to the end of the path, to the stone ruin and the large mirror"},
 voice_recording:{label:"The old radio",step:"On the wooden table before the stone archway sits an old radio"},
 door_beneath:{label:"The temple hall and rug",step:"Climb the stone steps into the ruins, where a large rug and a hidden door lie beneath the floor"},
 memory_child:{label:"The child at the end of the bridge",step:"Cross the wooden bridge to its end to find the boy"},
 lighthouse_keeper:{label:"The lighthouse keeper",step:"Cross the stone bridge to the man in the red flowered shirt beside the lighthouse"},
 final_choice:{label:"The treasure chest at the cliff's edge",step:"Continue to the far end of the cliff, to the treasure chest"}
};

/* ---------- story pages (text follows the narrative script) ---------- */
const IMG='story design/';
const STORY={
 opening:{img:IMG+'Opening Screen.jpeg',kicker:{th:'PROLOGUE',en:'PROLOGUE'},
  title:{th:'ที่ไหนสักแห่ง เหนือความทรงจำ',en:'Somewhere, Beyond Memory'},
  sub:{th:'ทุกสถานที่มีเรื่องราว และทุกความทรงจำมีทางกลับบ้าน',en:'Every place has a story. Every memory has a way home.'},
  paras:{th:[
   'คุณตื่นขึ้นมาบนเกาะที่ไม่คุ้นเคย โดยไม่รู้ว่าตัวเองมาถึงที่นี่ได้อย่างไร แต่ท่ามกลางความเงียบ กลับมีบางอย่างที่ทำให้รู้สึกเหมือนเคยอยู่ที่นี่มาก่อน'],
  en:[
   'You awaken on an unfamiliar island, with no memory of how you arrived. Yet, in the stillness, something feels as though you have been here before.']}},
 ch1:{img:IMG+'Chapter 1.jpeg',music:'chapter1',kicker:{th:'CHAPTER 01 · THE SHORE',en:'CHAPTER 01 · THE SHORE'},
  title:{th:'บางการเดินทางเริ่มต้นจากจุดหมาย บางการเดินทางเริ่มต้นจากความรู้สึก',en:'Some journeys begin with a destination. Others begin with a feeling.'},
  paras:{th:[
   'เสียงคลื่นที่ซัดเข้าฝั่งต้อนรับคุณสู่ชายหาดอันเงียบสงบ แสงแดดอ่อน ๆ และบรรยากาศรอบตัวชวนให้รู้สึกคุ้นเคย ราวกับที่นี่กำลังพาคุณกลับไปยังความทรงจำบางอย่าง'],
  en:[
   'The sound of waves welcomes you to a quiet shore. The gentle sunlight and familiar atmosphere seem to lead you toward a memory you cannot quite recall.']}},
 end1:{img:IMG+'Chapter 1.jpeg',kicker:{th:'END OF CHAPTER 01',en:'END OF CHAPTER 01'},
  quote:{th:'ทุกการเดินทางมีจุดเริ่มต้น และนี่เป็นเพียงก้าวแรกของคุณ',en:'Every journey begins somewhere. Yours has only just begun.'}},
 ch2:{img:IMG+'Chapter 2.jpeg',music:'chapter2',kicker:{th:'CHAPTER 02 · THE WHISPERS',en:'CHAPTER 02 · THE WHISPERS'},
  title:{th:'บางครั้ง สิ่งที่เราตามหาก็ซ่อนอยู่ในที่ที่เราคาดไม่ถึงที่สุด',en:'Sometimes, the things we seek are hidden in the places we least expect.'},
  paras:{th:[
   'เมื่อเดินลึกเข้าไปในป่า เสียงแผ่วเบาและภาพที่คุ้นตาก็ค่อย ๆ ปลุกความรู้สึกบางอย่างให้กลับมา หรือสิ่งที่คุณพบอาจเป็นเศษเสี้ยวความทรงจำที่รอให้คุณนึกถึงมันอีกครั้ง'],
  en:[
   'As you wander deeper into the forest, faint whispers and familiar sights stir something within you. Perhaps these are fragments of memories, waiting to be remembered once more.']}},
 end2:{img:IMG+'Chapter 2.jpeg',kicker:{th:'END OF CHAPTER 02',en:'END OF CHAPTER 02'},
  quote:{th:'เศษเสี้ยวความทรงจำเริ่มเชื่อมโยงกันทีละน้อย',en:'Little by little, the pieces begin to find their place.'}},
 ch3:{img:IMG+'Chapter 3.jpeg',music:'chapter3',kicker:{th:'CHAPTER 03 · THE TRUTH',en:'CHAPTER 03 · THE TRUTH'},
  title:{th:'บางสถานที่เก็บไว้มากกว่าประวัติศาสตร์ มันเก็บเศษเสี้ยวของตัวตนเรา',en:'Some places hold more than history. They hold pieces of who we are.'},
  paras:{th:[
   'หลังผืนป่าคือซากสถานที่เก่าแก่ที่ยังคงทิ้งร่องรอยของอดีตไว้ให้เห็น ยิ่งความทรงจำเชื่อมโยงกันมากขึ้น คุณก็ยิ่งรู้สึกว่าทุกสิ่งที่พบเจออาจกำลังนำคุณมาสู่ความจริงบางอย่าง'],
  en:[
   'Beyond the forest lie ancient ruins, still holding traces of the past. As your memories begin to connect, you sense that everything you have found may be leading you toward the truth.']}},
 end3:{img:IMG+'Chapter 3.jpeg',kicker:{th:'END OF CHAPTER 03',en:'END OF CHAPTER 03'},
  quote:{th:'อดีตค่อย ๆ ชัดเจนขึ้น เมื่อความทรงจำกลับมาทีละชิ้น',en:'The past is beginning to make sense. One memory at a time.'}},
 ch4:{img:IMG+'Chapter 4.jpeg',music:'chapter4',kicker:{th:'CHAPTER 04 · THE LAST CHOICE',en:'CHAPTER 04 · THE LAST CHOICE'},
  title:{th:'ทุกการเดินทางพาเราไปสู่ที่ใดที่หนึ่ง และทุกความทรงจำพาเราเข้าใกล้ขึ้น',en:'Every journey brings us somewhere. Every memory brings us closer.'},
  paras:{th:[
   'ณ ปลายเกาะ มีสถานที่แห่งหนึ่งตั้งอยู่ริมทะเล รอให้คุณเดินทางไปถึง หลังจากผ่านทั้งชายฝั่ง ผืนป่า และซากโบราณ พร้อมรวบรวมความทรงจำมาตลอดทาง ตอนนี้คุณเหลือเพียงก้าวสุดท้ายที่จะค้นพบว่าอะไรพาคุณมาที่นี่'],
  en:[
   'At the edge of the island, a place by the sea awaits your arrival. After crossing the shore, forest, and ancient ruins, gathering memories along the way, only one final step remains to discover what brought you here.']}},
 end4:{img:IMG+'Chapter 4.jpeg',kicker:{th:'END OF CHAPTER 04',en:'END OF CHAPTER 04'},
  quote:{th:'บางครั้ง คำตอบที่ตามหา อาจซ่อนอยู่ในเรื่องราวระหว่างทาง',en:'Sometimes, finding the answer means understanding the journey itself.'}},
 final:{img:IMG+'Final Transition.jpeg',kicker:{th:'FINAL TRANSITION',en:'FINAL TRANSITION'},
  title:{th:'การเดินทางจบลงที่นี่',en:'The Journey Ends Here'},
  sub:{th:'ทุกการตัดสินใจกลายเป็นส่วนหนึ่งของเรื่องราวของเรา',en:'Every choice becomes part of our story.'},
  paras:{th:[
   'คุณเดินทางไปทั่วเกาะ พบความทรงจำที่เคยหลงลืม และผ่านการตัดสินใจมากมาย จนได้รู้ว่าการเดินทางครั้งนี้ไม่ได้มีเพียงการตามหาสิ่งที่หายไป แต่ยังเป็นเรื่องของสิ่งที่คุณเลือกจดจำ และความหมายที่คุณมอบให้กับมัน'],
  en:[
   'You have journeyed across the island, rediscovered forgotten memories, and made countless choices. Along the way, you learned that this journey was not only about finding what was lost, but also about what you choose to remember and the meaning you give to it.']}},
 ending_open:{img:'@ending',kicker:{th:'YOUR STORY',en:'YOUR STORY'},
  paras:{th:[
   'ทุกความทรงจำ ทุกช่วงเวลา และทุกการตัดสินใจ ล้วนประกอบกันเป็นเรื่องราวที่พาคุณมาถึงวันนี้ และเรื่องราวนั้นก็คือเรื่องราวของคุณ'],
  en:[
   'Every memory, every moment, and every choice has shaped the journey that brought you here. And that story is yours.']}}
};

/* ---------- helpers ---------- */
function t(k,...a){const v=(UI[LANG][k]!==undefined?UI[LANG][k]:UI.th[k]);return typeof v==='function'?v(...a):v}
function pick(o){return o?(o[LANG]!==undefined?o[LANG]:o.th):''}

function apply(){
 document.documentElement.lang=LANG;
 document.documentElement.classList.toggle('lang-en',LANG==='en');
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
 document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=t(el.dataset.i18nHtml)});
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>{el.setAttribute('aria-label',t(el.dataset.i18nAria))});
 document.querySelectorAll('.lang-switch button').forEach(b=>b.classList.toggle('on',b.dataset.lang===LANG));
 document.title=LANG==='en'?'Forgotten Island - The Island of Memories':'Forgotten Island - เกาะแห่งความทรงจำ';
}
function setLang(l){
 if(l!=='en'&&l!=='th')return;
 LANG=l;try{localStorage.setItem(LANG_KEY,l)}catch(e){}
 apply();
 if(typeof window.onLangChange==='function')window.onLangChange(l);
}

window.I18N={
 t,pick,apply,setLang,
 get lang(){return LANG},
 story:key=>STORY[key],
 scenario(s){
  if(LANG==='en'&&SC_EN[s.id]){const e=SC_EN[s.id];return{title:e.title,text:e.text,choices:s.choices.map((c,i)=>({label:e.c[i],memory:e.m[i]}))}}
  return{title:s.title,text:s.text,choices:s.choices.map(c=>({label:c.label,memory:c.memory}))};
 },
 ending(e){
  if(LANG==='en'&&END_EN[e.id]){const x=END_EN[e.id];return{name:e.name,sub:'',desc:x.desc,quote:x.quote}}   /* English: only the main name, no translated sub-title */
  return{name:e.name,sub:e.thai,desc:e.desc,quote:e.quote};
 },
 spot(sp){
  if(LANG==='en'&&SPOT_EN[sp.id])return SPOT_EN[sp.id];
  return{label:sp.label,step:sp.step};
 },
 volume:{
  get(){try{const v=parseFloat(localStorage.getItem(VOL_KEY));return isFinite(v)?Math.min(1,Math.max(0,v)):0.4}catch(e){return 0.4}},
  set(v){try{localStorage.setItem(VOL_KEY,String(v))}catch(e){}}
 }
};
document.addEventListener('DOMContentLoaded',apply);
})();
