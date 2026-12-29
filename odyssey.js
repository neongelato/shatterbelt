'use strict';
// SHATTERBELT 4 — the campaign: five worlds, ten levels each. All level names, briefs and radio lines are here. {P} is the pilot's name.
(()=>{
const WORLDS=[
{id:'w1',name:'THE SHALLOWS',tag:'Where the belt begins',bg:1,tint:null,foes:{drone:6,swarm:1},boss:{type:'harvester',guard:'HARVESTER GUARD',hp:30,shield:9,size:24},perk:'shield',perkText:'Shields +1 on every ship',
 story:'Every road out of the belt is shut. A beacon is calling from its edge, on a frequency nobody has used for twenty years.',
 levels:[
 ['FIRST LIGHT','patrol',22,'Loose rock all the way to the first marker. The beacon is somewhere past it.',[[1.5,'MARA','Lantern to {P}. I’m Mara. If you can hear me, you’re already doing better than the last radio.'],[13,'MARA','See the glow inside the rocks? That’s Asteria’s core. Still warm.']]],
 ['THE COLLECTORS','intercept',5,'Drones used to gather stone for the cities. Now they gather ships.',[[1.5,'MARA','Drones. They built our houses once.'],['gate','MARA','They weren’t shooting to kill, {P}. They were herding you.']]],
 ['QUARRY','quarry',3,'This was a marble quarry. The rocks still split along the old cuts. Line up with the glowing cracks.',[[1.5,'MARA','Aim for the cracks. My grandfather cut stone here. He said rock wants to break.'],['half','MARA','He’d have liked you.']]],
 ['BLACK BOX','salvage',3,'Three flight recorders from the evacuation are still out there, still blinking.',[[1.5,'MARA','Three recorders. Bring them home, I’ll do the listening.'],['gate','MARA','It’s just people. Asking if anyone else can hear them.']]],
 ['THE GUARD','boss',1,'Something bigger is keeping the drones in line.',[[3.6,'MARA','That’s no drone. Go for the glowing middle.'],['dead','MARA','And that was the small one.']]],
 ['THE NARROWS','rush',24,'The lane closes behind you here. Do not slow down.',[[1.5,'MARA','It’s going to feel fast. That’s because it is.'],[14,'BEACON','HOLD ON.']]],
 ['HORNETS','intercept',9,'Small ones, in groups. They come in a line, so take the line.',[[1.5,'MARA','They fly in formation. Someone taught them that.'],['half','MARA','Did you hear that voice earlier? Tell me you heard it.']]],
 ['HOLLOW MOON','moon',7,'There was one moon over Asteria. This is not it. The machines built it out of rubble, and the only way is through.',[[1.5,'MARA','That moon wasn’t there last year.'],['tunnel','MARA','There are streets in here. They put the streets back.'],['out','MARA','They’re not building weapons, {P}. They’re rebuilding us.']]],
 ['LAST MARKER','patrol',28,'One more field and you are at the edge. The Harvester lives there.',[[1.5,'MARA','Lots of loose gear in this one. Pick up everything that shines.'],[15,'MARA','When we get out of here I’m going to stand on something that doesn’t hum.']]],
 ['THE HARVESTER','boss',1,'It carried the stone for nine cities. It has never been told to stop.',[[3.6,'MARA','I had a toy of that thing. It had a little door.'],['rage','BEACON','LET NOTHING GO.'],['dead','MARA','Look behind it. {P}, that’s… that’s a street.']]]
 ]},
{id:'w2',name:'CRIMSON REACH',tag:'The forge of the machines',bg:2,foes:{drone:4,swarm:2,lancer:3},boss:{type:'dreadnought',guard:'DREADNOUGHT GUARD',hp:38,shield:11,size:27},perk:'cannon',perkText:'Guns +1 on every ship',
 story:'The machines mend themselves in the heat of the red star. The Dreadnought stands at the door, and hundreds of our ships are welded into its hull.',
 levels:[
 ['RED DAWN','patrol',26,'The rock runs hot this close to the star.',[[1.5,'MARA','You’ll want sunglasses.'],[13,'MARA','Everything they lose, they bring here and fix. Everything but us.']]],
 ['LANCERS','intercept',6,'New ones, with long guns. They light you up before they fire. Move when the line turns white.',[[1.5,'MARA','A thin red line means it has seen you. Don’t be there when it goes white.'],['half','MARA','Good. That’s it. Keep moving.']]],
 ['SLAG FIELD','quarry',4,'Cooling slag, full of cracks.',[[1.5,'MARA','These broke once already. Break them again.'],['gate','MARA','I used to be afraid of loud noises. Funny, isn’t it?']]],
 ['FURNACE RUN','rush',26,'Straight down the throat of the forge.',[[1.5,'MARA','No clever ideas. Just go.'],[15,'MARA','Forty thousand people are listening to this. No pressure.']]],
 ['THE GUARD','boss',1,'It holds the only lane to the Dreadnought.',[[3.6,'MARA','Two beams at once now. Find the gap between them.'],['dead','MARA','Someone in the canteen just dropped a whole tray. They’re cheering.']]],
 ['LIFE PODS','salvage',4,'Four pods from the last convoy. The lights are on.',[[1.5,'MARA','Those are pods. {P}, those are pods with the lights on.'],['half','MARA','There’s a man in this one, asleep. He’s holding a cat.'],['gate','MARA','Both alive. The cat is furious.']]],
 ['CROSSFIRE','intercept',10,'They have stopped collecting. They are defending something.',[[1.5,'MARA','Lots of them. Take the shiny things, you’ll need them.'],['half','BEACON','DO NOT LET GO.']]],
 ['ASH MOON','moon',8,'Another moon, built from burnt ships.',[[1.5,'MARA','Not another one.'],['tunnel','MARA','Those walls are hulls.'],['out','MARA','I counted sixty names on the way through. I wrote them all down.']]],
 ['THE GATEHOUSE','patrol',32,'Everything the forge has left, all at once.',[[1.5,'MARA','Last stretch. It knows you’re coming.'],[17,'MARA','My mother ran these machines, you know. She’d talk to them. I thought all mothers did that.']]],
 ['THE DREADNOUGHT','boss',1,'It guarded the evacuation. Then the order came, and it turned round and shut the road.',[[3.6,'MARA','Look at the plates. Those are ships, {P}. Ours.'],['rage','MARA','Careful where they fall. There may be people in there.'],['dead','MARA','I’ve got voices. Hundreds. They’re all talking at once.']]]
 ]},
{id:'w3',name:'THE DROWNED SEA',tag:'Two oceans, frozen in orbit',bg:4,foes:{drone:4,swarm:2,lancer:2,heavy:2},boss:{type:'leviathan',guard:'LEVIATHAN GUARD',hp:46,shield:13,size:29},perk:'drive',perkText:'Engines +1 on every ship',
 story:'Asteria had two seas. Both are here, in pieces, turning in the light. The Leviathan has carried them for twenty years, looking for a planet to put them back on.',
 levels:[
 ['ICE','patrol',28,'The sea came off the planet in one piece and froze before it could fall.',[[1.5,'MARA','That’s the sea. All of it. I learned to swim in that.'],[14,'MARA','It was never this blue.']]],
 ['WHITE WATER','rush',28,'Fast ice. It scatters wide when it breaks.',[[1.5,'MARA','Ice throws its pieces further. Use that.'],[15,'MARA','I haven’t laughed in this chair for a long time.']]],
 ['HEAVY WEATHER','intercept',6,'The big ones carry cargo. Break them open.',[[1.5,'MARA','Slow, thick and full of good things. Like my uncle.'],['gate','MARA','I’m recording all this. Someone should.']]],
 ['MESSAGES IN BOTTLES','salvage',4,'Memory cores from the control room where the machines got their orders.',[[1.5,'MARA','Four cores. These are from my mother’s desk.'],['half','MARA','I know her handwriting. She labelled everything.'],['gate','MARA','There’s a recording from the last day. I can’t… I’ll do it later.']]],
 ['THE GUARD','boss',1,'It moves like something that lives in water.',[[3.6,'MARA','When it lights up half the sky, be in the other half.'],['dead','MARA','Breathe, {P}. That was me telling myself.']]],
 ['REEF','quarry',4,'Coral, turned to stone, turned to a weapon in your hands.',[[1.5,'MARA','That’s a coral reef. Was. Sorry, fish.'],['half','MARA','Five days of air, by the way. We’re fine. I’m just mentioning it.']]],
 ['UNDERTOW','storm',28,'Something heavy is passing below. It pulls.',[[1.5,'MARA','Feel that? That’s the black hole. We’re close enough now.'],[14,'MARA','Steer against it. It isn’t angry with you.']]],
 ['DEEP MOON','moon',9,'Ice outside, dark inside.',[[1.5,'MARA','It’s made of ice, this one.'],['tunnel','MARA','There’s a swimming pool in here. With the diving board and everything.'],['out','MARA','They remember it better than I do.']]],
 ['SCHOOL OF KNIVES','intercept',13,'All kinds, all at once.',[[1.5,'MARA','Here they come. All of them, I think.'],['half','BEACON','HOLD ON. DO NOT LET GO.'],['gate','MARA','I know that voice, {P}. I’ve known it all my life.']]],
 ['THE LEVIATHAN','boss',1,'It carries the seas of a world that is not there.',[[3.6,'MARA','My mother painted the bow. There, the yellow stripe. That’s her.'],['rage','MARA','It thinks you’re a piece of Asteria. I suppose we both are.'],['dead','MARA','Let it rest. It carried all that water, all that way.']]]
 ]},
{id:'w4',name:'EVENT HORIZON',tag:'Where it all went',bg:3,foes:{drone:3,swarm:3,lancer:3,heavy:2},boss:{type:'warden',guard:'WARDEN GUARD',hp:54,shield:15,size:30},perk:'shield',perkText:'Shields +1 on every ship',
 story:'This is what broke Asteria. It never meant to. The Warden circles it and turns back everything that comes near, because that was the last thing it was asked to do.',
 levels:[
 ['THE EDGE','storm',26,'Everything leans one way here.',[[1.5,'MARA','There it is. All my life I’ve wanted to shout at that thing.'],[13,'MARA','Now I’m here I can’t think of anything to say.']]],
 ['FALLING STARS','patrol',30,'Rock on its way in. You are going the other way.',[[1.5,'MARA','Clocks run slow down there. For you it’s a minute. I’ll have finished my tea.'],[15,'MARA','I finished my tea.']]],
 ['LONG KNIVES','intercept',8,'Lancers, more of them, and patient.',[[1.5,'MARA','They wait until you stop. So don’t.'],['half','MARA','I listened to a bit of the recording. Just the start. She’s humming.']]],
 ['GLASS QUARRY','quarry',5,'Pressure turned the rock to glass. It breaks beautifully.',[[1.5,'MARA','Oh, that’s pretty.'],['half','MARA','My mother would say: pretty, and sharp.']]],
 ['THE GUARD','boss',1,'It crosses its beams. Go diagonal.',[[3.6,'MARA','Up and sideways, both at once.'],['dead','MARA','Three days of air. We’ve turned the music off to save power. It’s very quiet here.']]],
 ['SLINGSHOT','rush',30,'Use the pull. Let it throw you.',[[1.5,'MARA','Don’t fight it this time. Lean in.'],[16,'BEACON','MARA.'],[20,'MARA','…It said my name.']]],
 ['LOST CONVOY','salvage',5,'Five transponders, circling for twenty years. For them it has been an afternoon.',[[1.5,'MARA','Five ships went this way and never called back.'],['half','MARA','They’re alive. For them it’s still the same day. They’re asking what’s for dinner.'],['gate','MARA','I didn’t know how to tell them. So I told them what’s for dinner.']]],
 ['GRAVE MOON','moon',10,'The last moon the machines built. The most careful one.',[[1.5,'MARA','Wait. I know those windows.'],['tunnel','MARA','That’s our building. Forty-first floor. {P}, that’s my room.'],['out','MARA','The lamp was on.']]],
 ['NO WAY BACK','intercept',16,'The Warden has called them all in.',[[1.5,'MARA','Everything it’s got. Give it everything we’ve got.'],['half','MARA','I’m going to listen to the rest tonight. The whole thing.']]],
 ['THE WARDEN','boss',1,'It turns back everything that comes near the edge.',[[3.6,'MARA','It’s not keeping us in. It’s keeping us from falling.'],['rage','MARA','It’s been saving people all this time.'],['dead','MARA','Thank you. I don’t know if they can hear that. Thank you.']]]
 ]},
{id:'w5',name:'THE HEART',tag:'What is left of Asteria',bg:5,foes:{drone:2,swarm:3,lancer:3,heavy:3},boss:{type:'eclipse',guard:'ECLIPSE GUARD',hp:64,shield:18,size:32},perk:'cannon',perkText:'Guns +1 on every ship',
 story:'Asteria’s core still burns. Around it, holding every stone in place, is the Eclipse. It has been calling for someone to come. It cannot let go by itself.',
 levels:[
 ['CORE LIGHT','patrol',30,'The light is not a star. It is the inside of a planet.',[[1.5,'MARA','That’s home. That’s all that’s left of it.'],[15,'MARA','I thought I’d be sad. It’s beautiful.']]],
 ['OLD FRIENDS','intercept',12,'Every kind you have met.',[[1.5,'MARA','You know all of these by now.'],['half','MARA','Two days of air. I’m sleeping at the desk.']]],
 ['HEARTSTONE','quarry',5,'The oldest rock on Asteria. It breaks clean.',[[1.5,'MARA','Keep a piece for me.'],['half','MARA','Not a big one.']]],
 ['BLOODSTREAM','rush',32,'The fastest lane in the belt runs right through the core.',[[1.5,'MARA','I’m not going to talk during this one.'],[18,'MARA','All right, I lied. You’re doing wonderfully.']]],
 ['THE GUARD','boss',1,'It fights like something that wants to lose.',[[3.6,'BEACON','PLEASE.'],['dead','MARA','It said please.']]],
 ['LAST LETTERS','salvage',5,'Five recorders. They all have the same thing on them.',[[1.5,'MARA','These are from the night we left.'],['half','MARA','Everyone was saying goodbye. The machines heard all of it.'],['gate','MARA','They thought it was an instruction.']]],
 ['THE WEIGHT','storm',32,'A planet’s worth of gravity, and nowhere to put it.',[[1.5,'MARA','It’s been holding this up for twenty years.'],[17,'ECLIPSE','I AM TIRED.']]],
 ['HOME','moon',11,'Not a moon this time. A city, put back together from memory.',[[1.5,'MARA','Don’t break it more than you have to.'],['tunnel','MARA','The bakery. The school. The bus stop.'],['out','MARA','Goodbye, house.']]],
 ['EVERYTHING','intercept',20,'One gate behind it. Nothing else left to hold it.',[[1.5,'MARA','The Lantern’s engines are warm. We’re right behind you.'],['half','MARA','Forty thousand people just started singing. Can you hear them?']]],
 ['THE ECLIPSE','boss',1,'It called you here. It will have to fight you. It is sorry.',[[3.6,'ECLIPSE','PILOT. I CALLED YOU. I CANNOT STOP MYSELF. FORGIVE ME.'],['rage','MARA','It’s all right. It’s me. It’s Mara. You did so well.'],['dead','MARA','You can let go now.']]]
 ]}
];
const XY=[[9,80],[27,68],[46,82],[66,70],[88,80],[84,49],[63,42],[41,52],[17,42],[48,17]];
const TYPE={patrol:'PATROL',intercept:'INTERCEPTION',quarry:'QUARRY',salvage:'RECOVERY',rush:'SPEED RUN',moon:'ESCAPE',storm:'GRAVITY STORM',boss:'GUARD'};
const GOAL={patrol:n=>'Survive '+n+' seconds, then fly through the gate.',intercept:n=>'Destroy '+n+' drones, then fly through the gate.',quarry:n=>'Land '+n+' crack shots, then fly through the gate.',salvage:n=>'Recover '+n+' golden cores, then fly through the gate.',rush:n=>'Stay alive at full speed for '+n+' seconds.',moon:n=>'Break the seal, fly through '+n+' gaps and get out.',storm:n=>'Survive the gravity storm for '+n+' seconds.'};
// how long the levels are: seconds, drones, cracks or gaps are multiplied by these. Salvage keeps its number and spreads it over SPAN seconds.
const LONGER={patrol:2.6,rush:2.1,storm:2.2,intercept:2.9,quarry:3.6,moon:2.6,salvage:1,boss:1},SPAN=62;
const chapters=[];
WORLDS.forEach((w,wi)=>w.levels.forEach(([title,mode,goal0,brief,radio0],i)=>{const goal=Math.round(goal0*LONGER[mode]),radio=radio0.map(([w,...m],k)=>[k&&typeof w==='number'?w*LONGER[mode]:w,...m]);const last=i===9,b=w.boss,name=last?title.replace(/^THE /,''):b.guard;
 chapters.push({id:w.id+'-'+(i+1),w:wi,n:i+1,code:(wi+1)+'-'+(i+1),title,short:String(i+1),type:last?'CAPITAL SHIP':TYPE[mode],mode:mode==='boss'?'duel':mode,goal,bg:w.bg,x:XY[i][0],y:XY[i][1],lvl:1+(wi*10+i)/49*2.9,reward:60+wi*30+i*8+(last?200:0),brief,radio,foes:w.foes,span:mode==='salvage'?SPAN+wi*3:['patrol','rush','storm'].includes(mode)?goal:0,
  objective:mode==='boss'?'Defeat the '+name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())+', then fly through the gate.':GOAL[mode](goal),
  look:{flip:(i*7+wi)%2===1,zoom:1.06+((i*5)%7)*.075,px:((i*3)%5)*.05-.1,dark:.16+((i*4)%5)*.045},
  boss:mode==='boss'?{type:b.type,name,size:last?b.size:b.size*.70,hp:last?b.hp:b.hp*.46,shield:last?b.shield:b.shield*.5,tier:wi,last}:null})}));
window.NebulaOdyssey={worlds:WORLDS,chapters,
 bosses:{
 harvester:{name:'HARVESTER',art:'leviathan',hp:30,shield:9,color:'#9dff8a',size:24,attacks:['circle','volley','vertical']},
 dreadnought:{name:'DREADNOUGHT',art:'dreadnought',hp:34,shield:9,color:'#ff8d67',size:26,attacks:['circle','twin','volley']},
 leviathan:{name:'LEVIATHAN',art:'leviathan',hp:38,shield:11,color:'#74e5ef',size:28,attacks:['vertical','half','volley','twin']},
 warden:{name:'WARDEN',art:'dreadnought',hp:42,shield:12,color:'#9fc4ff',size:29,attacks:['cross','volley','half','circle']},
 eclipse:{name:'ECLIPSE',art:'eclipse',hp:46,shield:14,color:'#c396ff',size:29,attacks:['vertical','cross','volley','half','horizontal','twin']}
 },
 medals:[
 {id:'first',icon:'◇',name:'FIRST FLIGHT',detail:'Complete your first sortie.',check:c=>c.flights>=1},
 {id:'salvage',icon:'◈',name:'ENERGY HUNTER',detail:'Recover 6 salvage cores.',check:c=>c.cores>=6},
 {id:'combo',icon:'✦',name:'ACE COMBO',detail:'Reach a 5× combo.',check:c=>c.bestCombo>=5},
 {id:'fleet',icon:'⚡',name:'EXPERIMENTAL',detail:'Unlock the Eclipse interceptor.',check:c=>c.bosses>=1},
 {id:'engineer',icon:'⬡',name:'FULLY LOADED',detail:'Reach weapon level 5 in a flight.',check:c=>c.bestWeapon>=5},
 ...WORLDS.map((w,i)=>({id:w.id,icon:'✹',name:w.name,detail:'Clear world '+(i+1)+'.',check:c=>!!c.chapters[w.id+'-10']})),
 {id:'odyssey',icon:'★',name:'GALACTIC LEGEND',detail:'Clear all 50 levels.',check:c=>Object.keys(c.chapters).length>=50}
 ]
};
})();
