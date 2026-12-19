const PLAYLIST_URL = "https://music.apple.com/in/playlist/cardcaptor-richa-birthday-playlist/pl.u-zPyLlJ5F8pjMDqq";
const backgrounds = {
  "Richa's home, evening":"Backgrounds/RichaHome.webp",
  "Hogwarts Great Hall":"Backgrounds/HogwartsGreatHall.webp",
  "Hogwarts corridor":"Backgrounds/HogwartsCorridor.webp",
  "Seoul cityscape, evening":"Backgrounds/Seoul.webp",
  "London street, daytime":"Backgrounds/London.webp",
  "Magical book with recovered Sonetto Cards":"Backgrounds/HogwartsGreatHall.webp"
};
const bgmMap={"Richa's home, evening":"BGM/RichaHomeBGM.mp3","Hogwarts Great Hall":"BGM/HogwartsBGM.mp3","Hogwarts corridor":"BGM/HogwartsBGM.mp3","Seoul cityscape, evening":"BGM/SeoulBGM.m4a","London street, daytime":"BGM/LondonBGM.mp3","Magical book with recovered Sonetto Cards":"BGM/HogwartsBGM.mp3"};
const spriteMap={"Hagrid":"Hagrid.webp","Sakura":"Sakura.webp","Anya":"Anya.webp","Kevin":"Minions.webp","Stuart":"Minions.webp","Bob":"Minions.webp","Minions":"Minions.webp","Gong Yoo":"GongYoo.webp","Mabel":"Mabel.webp","Doctor Strange":"DrStrange.webp"};
const $=id=>document.getElementById(id);
let story=[],songs=[],eventIndex=0,currentQuestion=0,uses={anya:3,kevin:3,bob:3},eliminated=[],currentOptions=[],answered=false,currentSong=null,questionQueue=[],correctIds=new Set(),challengeCorrect=[new Set(),new Set(),new Set(),new Set()],soundOn=true,questionTimer=null,activeChallenge=0,perQuestionUsed=new Set(),questionLocked=false,wrongAttempts=0,allowedAttempts=1,currentSceneKey="Hogwarts Great Hall",advanceBusy=false,attemptFinished=false,bookShown=false,advancePending=false;
const challengeInfo=[{name:"HOGWARTS",title:"Hagrid's cards",count:3,min:0},{name:"SEOUL",title:"Gong Yoo's cards",count:5,min:2},{name:"LONDON",title:"Mabel's cards",count:5,min:2},{name:"FINAL CHALLENGE",title:"Doctor Strange's cards",count:12,min:5}];
const stageRanges=[[0,3],[3,8],[8,13],[13,25]];
function init(){
 Promise.all([fetch("story.json").then(r=>r.json()),fetch("songs.json").then(r=>r.json())]).then(([a,b])=>{story=a;songs=b;});
 $("play-button").onclick=startGame;
 $("scene").addEventListener("click",e=>{if(e.target.closest("button"))return;advance()});
 $("advance-button").onclick=e=>{e.stopPropagation();advance()};
 document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!$("game-screen").classList.contains("hidden"))advance()});
 $("sound-toggle").onclick=e=>{e.stopPropagation();toggleSound()};
 document.querySelectorAll(".skill-button").forEach(b=>b.onclick=()=>useSkill(b.dataset.skill));
 $("restart-button").onclick=()=>location.reload();
 $("playlist-link").href=PLAYLIST_URL;
}
function show(id){["title-screen","game-screen","quiz-screen","ending-screen"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function startGame(){if(!story.length||!songs.length)return;show("game-screen");eventIndex=0;correctIds.clear();challengeCorrect.forEach(s=>s.clear());nextStoryEvent();}
function stopBgm(){const a=$("bgm");a.pause();a.currentTime=0;}
function setBgm(path){const a=$("bgm");if(!soundOn||!path)return;if(a.getAttribute("src")!==path){a.src=path;a.volume=.34;}a.play().catch(()=>{});}
function toggleSound(){soundOn=!soundOn;$("sound-toggle").textContent=soundOn?"♫":"♪";if(!soundOn){stopBgm();$("song-audio").pause()}else if(!$("quiz-screen").classList.contains("hidden")){if(currentSong&&!answered)$("song-audio").play().catch(()=>{})}else{setBgm(bgmMap[currentSceneKey]);}}
function transitionTo(key){
 const scene=$("scene"),fx=$("transition-fx"),old=currentSceneKey;
 currentSceneKey=key;
 const path=backgrounds[key]||backgrounds["Hogwarts Great Hall"];
 $("scene-bg").style.backgroundImage=`url("${path}")`;
 $("quiz-scene-bg").style.backgroundImage=`url("${path}")`;
 setBgm(bgmMap[key]);
 let type="soft";
 if(old==="Richa's home, evening"&&key==="Hogwarts Great Hall")type="apparate";
 else if((old==="Hogwarts corridor"||old==="Hogwarts Great Hall")&&(key==="Seoul cityscape, evening"||key==="London street, daytime"))type="sling";
 else if((old==="Seoul cityscape, evening"||old==="London street, daytime")&&(key==="Hogwarts Great Hall"||key==="Seoul cityscape, evening"||key==="London street, daytime"))type="sling";
 fx.className="transition-fx "+type+" active";
 scene.classList.add("scene-changing");
 setTimeout(()=>{fx.className="transition-fx";scene.classList.remove("scene-changing")},1250);
 renderSceneCast("");
}
function castForScene(){
 if(currentSceneKey==="Richa's home, evening")return ["Hagrid"];
 if(currentSceneKey==="Seoul cityscape, evening")return ["Anya","Minions","Gong Yoo"];
 if(currentSceneKey==="London street, daytime")return ["Anya","Minions","Mabel"];
 if(currentSceneKey==="Hogwarts corridor")return ["Anya","Minions","Hagrid"];
 if(currentSceneKey==="Hogwarts Great Hall"){
  // eventIndex is the next story event to play. Keep the cast aligned to
  // the actual finale beats, rather than the old, now-stale index ranges.
  if(eventIndex<35)return ["Hagrid","Sakura"];
  if(eventIndex<170)return ["Hagrid","Anya","Minions"];
  if(eventIndex<208)return ["Hagrid","Anya","Minions","Doctor Strange"];
  if(eventIndex<213)return ["Hagrid","Anya","Minions"];
  return ["Hagrid","Anya","Minions","Sakura"];
 }
 return ["Hagrid"];
}
function renderSceneCast(speaker){
 const host=$("scene-cast");host.innerHTML="";
 castForScene().forEach(name=>{
  const wrap=document.createElement("div");wrap.className="scene-character"+(speaker&&speaker!=="Narration"&&((speaker==="Kevin"||speaker==="Stuart"||speaker==="Bob")?name==="Minions":name===speaker)?" speaking":"");
  const img=document.createElement("img");img.src="Characters/"+spriteMap[name];img.alt=name;img.onerror=()=>wrap.remove();
  const label=document.createElement("span");label.textContent=name;wrap.append(img,label);host.append(wrap);
 });
 const book=$("book-prop");
 if(book)book.classList.toggle("hidden",!bookShown);
}
function nextStoryEvent(){
 if(eventIndex>=story.length){showEnding();return;}
 const e=story[eventIndex++];
 if(e.type==="quiz"){startChallenge(e.challenge??0);return;}
 if(e.type==="background"){transitionTo(e.value);nextStoryEvent();return;}
 $("letter-overlay").classList.toggle("hidden",e.type!=="letter");
 if(e.type==="letter"){$("speaker").textContent="HOGWARTS INVITATION";$("dialogue-text").textContent="";renderSceneCast("");return;}
 const who=e.type==="dialogue"?e.speaker:"Narration";
 if(!bookShown && /sonetto|book/i.test(e.text||"")){bookShown=true;}
 $("speaker").textContent=who;$("speaker").style.display="block";
 $("dialogue-text").textContent=e.text||"";
 renderSceneCast(who);
 const chapter=currentSceneKey.includes("Seoul")?"SEOUL":currentSceneKey.includes("London")?"LONDON": "HOGWARTS";
 $("chapter-label").textContent=chapter;$("card-progress").textContent=`${correctIds.size} / 25 CARDS`;
}
function advance(){if(advanceBusy||$("game-screen").classList.contains("hidden"))return;advanceBusy=true;if(!$("letter-overlay").classList.contains("hidden"))$("letter-overlay").classList.add("hidden");nextStoryEvent();setTimeout(()=>advanceBusy=false,120);}
function startChallenge(index){
 attemptFinished=false;advancePending=false;activeChallenge=index;const info=challengeInfo[index],range=stageRanges[index];questionQueue=songs.slice(range[0],range[1]);currentQuestion=0;uses={anya:3,kevin:3,bob:3};stopBgm();
 $("quiz-screen").classList.add("challenge-active");$("quiz-scene-bg").style.backgroundImage=`url("${backgrounds[currentSceneKey]||backgrounds["Hogwarts Great Hall"]}")`;
 renderQuizCast(index);renderSkillUses();show("quiz-screen");$("quiz-chapter").textContent=info.name;$("quiz-title").textContent=info.title;$("quiz-instruction").textContent="Listen carefully. Each clip plays for 20 seconds. Identify the song title or artist.";
 beginCountdown(showQuestion);
}
function renderQuizCast(i){
 let names=["Anya","Minions"];
 if(i===0)names.push("Hagrid");
 if(i===1)names.push("Gong Yoo");
 if(i===2)names.push("Mabel");
 if(i===3)names.push("Hagrid","Doctor Strange");
 const host=$("quiz-cast");host.innerHTML="";
 names.forEach(n=>{const w=document.createElement("div");w.className="quiz-cast-character";const img=document.createElement("img");img.src="Characters/"+spriteMap[n];img.alt=n;const label=document.createElement("span");label.textContent=n;w.append(img,label);host.append(w)});
}
function beginCountdown(done){const previous=$("quiz-screen").querySelector(".countdown");if(previous)previous.remove();const el=document.createElement("div");el.className="countdown";el.innerHTML='<div class="countdown-number">3</div>';$("quiz-screen").append(el);let n=3;const t=setInterval(()=>{n--;if(n===0){clearInterval(t);el.remove();done()}else el.firstElementChild.textContent=n},1000);}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
function showQuestion(){
 if(currentQuestion>=questionQueue.length){finishAttempt();return;}
 answered=false;questionLocked=false;wrongAttempts=0;allowedAttempts=1;eliminated=[];perQuestionUsed=new Set();currentSong=questionQueue[currentQuestion];
 const mode=Math.random()<.5?"song":"artist",correct=mode==="song"?currentSong.title:currentSong.artist,distractors=mode==="song"?currentSong.songDistractors:currentSong.artistDistractors;
 currentOptions=shuffle([correct,...distractors]);currentSong.mode=mode;currentSong.answer=correct;
 $("question-counter").textContent=`${currentQuestion+1} / ${questionQueue.length}`;$("question-type").textContent=mode==="song"?"NAME THE SONG":"NAME THE ARTIST";$("score-mini").textContent=`${correctIds.size} / 25 CORRECT`;$("feedback").textContent="";$("audio-status").textContent="Listen carefully — you have 20 seconds.";$("clip-timer").textContent="20 seconds remaining";
 renderOptions();renderSkillUses();playClip();
}
function renderOptions(){const host=$("options");host.innerHTML="";currentOptions.forEach((opt,i)=>{if(eliminated.includes(opt))return;const b=document.createElement("button");b.className="option-button";b.innerHTML=`<span class="letter">${"ABCD"[i]}</span>${escapeHtml(opt)}`;b.onclick=()=>chooseAnswer(opt,b);host.append(b)});}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function playClip(){
 const a=$("song-audio");a.pause();a.currentTime=0;clearInterval(questionTimer);
 let started=false;const start=()=>{if(started)return;started=true;const deadline=Date.now()+20000;const seek=()=>{a.currentTime=toSeconds(currentSong.start);if(soundOn)a.play().catch(()=>{$("audio-status").textContent="Audio could not start. Check the Songs folder and filenames."})};if(a.readyState>=1)seek();else a.addEventListener("loadedmetadata",seek,{once:true});
 questionTimer=setInterval(()=>{const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));$("clip-timer").textContent=`${left} seconds remaining`;if(left<=0){clearInterval(questionTimer);advanceQuestion()}},150);
 };
 a.src="Songs/"+currentSong.file;a.load();if(a.readyState>=1)start();else{a.addEventListener("loadedmetadata",start,{once:true});a.addEventListener("error",()=>{if(!started){$("audio-status").textContent="Audio file unavailable; moving on after 20 seconds.";start()}},{once:true});}
}
function toSeconds(t){const [m,s]=t.split(":").map(Number);return m*60+s;}
function chooseAnswer(opt,button){
 if(questionLocked||answered||advancePending)return;
 if(opt===currentSong.answer){answered=true;questionLocked=true;button.classList.add("correct");if(!correctIds.has(currentSong.id)){correctIds.add(currentSong.id);challengeCorrect[activeChallenge].add(currentSong.id)}$("feedback").textContent="Correct! The card responds to the melody. ✧";}
 else{
  button.classList.add("wrong");button.disabled=true;wrongAttempts++;
  if(allowedAttempts>1&&wrongAttempts<allowedAttempts){
   $("feedback").textContent="Bob's lucky guess gives you one more attempt!";
   $("audio-status").textContent="One more guess — choose again.";
   return;
  }
  questionLocked=true;$("feedback").textContent="Not quite — the next card is coming up.";
 }
 advancePending=true;clearInterval(questionTimer);const audio=$("song-audio");audio.pause();lockOptions();$("audio-status").textContent="Next card…";
 setTimeout(()=>{advancePending=false;advanceQuestion()},450);
}
function lockOptions(){document.querySelectorAll(".option-button").forEach(b=>b.disabled=true);}
function advanceQuestion(){
 if(attemptFinished)return;
 clearInterval(questionTimer);
 const audio=$("song-audio");audio.pause();try{audio.currentTime=0}catch(e){}
 currentQuestion++;
 if(currentQuestion>=questionQueue.length){finishAttempt();return;}
 showQuestion();
}
function renderSkillUses(){["anya","kevin","bob"].forEach(k=>{$(k+"-uses").textContent=`${uses[k]} uses`;const b=document.querySelector(`[data-skill="${k}"]`);b.disabled=uses[k]<=0||perQuestionUsed.has(k)||questionLocked;});}
function useSkill(skill){
 if(questionLocked||answered||uses[skill]<=0||perQuestionUsed.has(skill))return;
 perQuestionUsed.add(skill);uses[skill]--;
 if(skill==="anya"){const wrong=currentOptions.filter(x=>x!==currentSong.answer&&!eliminated.includes(x));if(wrong.length){eliminated.push(wrong[Math.floor(Math.random()*wrong.length)]);renderOptions();$("feedback").textContent="Anya read the card's mind and removed one incorrect answer!";}else $("feedback").textContent="Anya: “Anya already knows!”";}
 else if(skill==="kevin"){$("feedback").textContent=`Kevin's hint: ${currentSong.mode==="song"?`The artist is ${currentSong.artist}.`:`The song title starts with “${currentSong.title[0]}”.`}`;}
 else{allowedAttempts=2;$("feedback").textContent="Bob gives you one extra answer attempt on this question!";}
 renderSkillUses();
}
function finishAttempt(){
 if(attemptFinished)return;
 attemptFinished=true;advancePending=false;clearInterval(questionTimer);
 const audio=$("song-audio");audio.pause();try{audio.currentTime=0}catch(e){}
 const info=challengeInfo[activeChallenge],score=challengeCorrect[activeChallenge].size;
 const oldPanel=$("challenge-result");if(oldPanel)oldPanel.remove();
 const panel=document.createElement("div");panel.id="challenge-result";panel.className="challenge-result";
 if(score<info.min){
  $("question-card").classList.add("hidden");
  $("quiz-title").textContent="The cards need another try";
  $("quiz-instruction").textContent=`${score} unique cards collected. ${info.min} are required to clear this stage.`;
  $("quiz-footer").textContent="Your correct answers are saved. Skills remain spent on retries.";
  panel.innerHTML=`<h3>Not quite there yet!</h3><p>You need at least ${info.min} correct answers. Your previous correct answers still count.</p><button class="primary-button" id="retry-button">TRY AGAIN</button>`;
  document.querySelector(".quiz-wrap").append(panel);
  $("retry-button").onclick=()=>{attemptFinished=false;panel.remove();$("question-card").classList.remove("hidden");currentQuestion=0;beginCountdown(showQuestion)};
  return;
 }
 $("question-card").classList.add("hidden");
 $("quiz-title").textContent="Challenge complete!";
 $("quiz-instruction").textContent=`You recovered ${score} of ${info.count} cards. The adventure continues…`;
 $("quiz-footer").textContent=`Stage cleared — ${score} of ${info.count} cards collected.`;
 panel.innerHTML=`<h3>Stage cleared!</h3><p>${score} / ${info.count} cards recovered. Ready to continue the story?</p><button class="primary-button" id="continue-story-button">CONTINUE STORY&nbsp; ➜</button>`;
 document.querySelector(".quiz-wrap").append(panel);
 $("continue-story-button").onclick=()=>{
  panel.remove();$("question-card").classList.remove("hidden");
  $("quiz-screen").classList.remove("challenge-active");
  show("game-screen");$("card-progress").textContent=`${correctIds.size} / 25 CARDS`;
  // Continue Story is a user gesture, allowing the browser to resume scene music.
  setBgm(bgmMap[currentSceneKey]);
  nextStoryEvent();
 };
}
function showEnding(){
 stopBgm();show("ending-screen");const total=correctIds.size,percent=Math.round(total/25*100);
 $("final-score").innerHTML=`${total} <small>/ 25</small>`;$("completion-fill").style.width=percent+"%";$("completion-percent").textContent=`${percent}% COLLECTION COMPLETION`;
 $("score-hogwarts").textContent=`${challengeCorrect[0].size} / 3`;$("score-seoul").textContent=`${challengeCorrect[1].size} / 5`;$("score-london").textContent=`${challengeCorrect[2].size} / 5`;$("score-final").textContent=`${challengeCorrect[3].size} / 12`;
 $("final-rank").textContent=total>=23?"S":total>=19?"A":total>=14?"B":"C";$("playlist-link").href=PLAYLIST_URL;
}
function petals(){const holder=$("petals");setInterval(()=>{if(holder.childElementCount>35)return;const p=document.createElement("span");p.className="petal";p.textContent=Math.random()>.5?"✿":"❀";p.style.left=Math.random()*100+"vw";p.style.fontSize=(9+Math.random()*12)+"px";p.style.animationDuration=(7+Math.random()*8)+"s";p.style.setProperty("--drift",(Math.random()*180-90)+"px");holder.append(p);setTimeout(()=>p.remove(),16000)},450);}
init();petals();
