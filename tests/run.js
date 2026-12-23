// Life Questlog regression tests.
// Run all:      node tests/run.js
// Run some:     node tests/run.js freeze projects
// Needs Playwright with Chromium (npm i --no-save playwright && npx playwright install chromium).
// Each test drives the real app in a phone-sized browser and prints what it saw.
// A test passes when it exits cleanly, prints no page errors, and its output matches every expected line below.
const { spawnSync } = require('child_process');
const path = require('path');

const EXPECT = {
  'smoke':          [/errors \[\]/, /errors2 \[\]/],
  'boss-flow':      [/mythic \{"equipped"/, /errors \[\]/],
  'habit-skills':   [/quest skills: body\+mind/, /edit form checked: body\+mind/, /errors \[\]/],
  'shop':           [/after sell/, /after fight/, /^\[\]$/m],
  'battle':         [/BATTLE object/, /^\[\]$/m],
  'dungeon':        [/next fight: Next fight · level \d+ \| Fight .+ \| <?\d+% win chance \| fired line true \| on screen true \| loud buttons 1/, /folded away: 5 beaten, 9 trophies/, /one tap: arena true fight true/, /result: Victory \| loud buttons 1/, /back at the tower: true/, /modal true \[\]/],
  'boss-chest':     [/loot modal .*inv after 1/, /^\[\]$/m],
  'paperdoll':      [/cells 9/, /errors \[\]/],
  'freeze':         [/after freeze: q off \| Gym/, /menu btn while frozen: Unfreeze/, /Gym:0:0/, /errors \[\]/],
  'status-updates': [/card\? true/, /closed: steps 1 claim button false/, /"st":"wait"/, /errors \[\]/],
  'projects':       [/"status":"done"/, /errors \[\]/],
  'notepad-steps':  [/t1:true:false t2:true:true/, /errors \[\]/],
  'level-curve':    [/first ten quick: true \| never drops: true \| total to 99: 59999/, /carried: level 37 bar (49|50) body 20 \| again: true/, /reload keeps xp: true/, /habit still pays: 1\d/, /limit: 300 55 10 10 1 \| big wins: 500 275 \| undo and redo: \w+/, /tick and undo is even: true/, /ten Epic habits: 377/, /online copy: true true true true/, /claim and reopen: body 0 mind 0/, /errors \[\]/],
  'level-up':       [/You reached level/, /gone/, /errors \[\]/],
  'forms-naming':   [/glb requests: 0/, /habit form: label= Habit name submit= Add habit more open= false/, /after kind=weekly: label= Goal name/,
                     /quests tab: Quests daily habits here= false/, /plan form: kind= main label= Quest name submit= Add quest/, /saved: \{"kind":"daily","tmin":5/, /edit: more open= true/, /floor lines: 1/, /errors: \[\]/],
  'streaks':        [/freezes after rollover: 0 freeze day: (\S+) expected \1/, /Gym after tick: \{"streak":6/, /Walk after tick: \{"streak":5/,
                     /Read after undo: \{"streak":5/, /Walk without freeze: \{"streak":1/, /Run second pass in 7 days: \{"streak":1/,
                     /Journal row: .*9-day streak.*Missed yesterday\. Do it today to keep your streak\./, /earned: 1 progress: 0/,
                     /anchor row: After morning coffee → Meditate/, /buttons: Edit\|It's automatic\|Freeze\|Delete/, /mastered: Meditate:\d+ still a habit: false xp gained: true/,
                     /new habit can be mastered: false/, /analytics: true/, /brought back: After morning coffee\|0 mastered left: 0/,
                     /form anchor: After brushing my teeth/, /anchor hidden for quests: true/, /errors \[\]/],
  'streak':         [/next day: 5 days in a row/, /rolls from 4 to 5: true/, /closes by itself: true \| once a day: true/, /one missed day: One missed day is fine\. Two becomes a habit\./, /streak after one miss: 6 \| kept: true/, /second miss in a week: 1 \| A new streak starts today\./,
                     /opened but idle: One missed day is fine/, /level-up waits: true \| then shows: true/, /new player: none/, /notifications: Don.t let your 5-day streak end; One missed day is fine\. Two becomes a habit\.; Your companion saved you a spot; A new week, a fresh start/, /errors \[\]/],
  'early-rewards':  [/new player: 0 chests 0 gift level 1/, /level-up shows gift: You reached level 2 \+20 gold/, /banner: Starter chest · day 1 of 7 ready/, /first boss in the Dungeon.*\| rare: true/, /nothing over the open chest: true/, /second tick, same day: 1 0/,
                     /seven days: 7 d2,d3,d4,d5,d6,d7/, /day 7 legendary: true \| twice: no/, /level gifts: \+540 gold and a chest \| 540 \| l5,l10 \| again: nothing/, /comeback banner: Welcome back!/, /tick again adds: 0 \| banner gone: true/,
                     /not again this week: true \| yesterday done, no bonus: true/, /existing player: 3 0 10/, /closed chests tell nothing: true/, /gold ranges: start true level true day true week true month true minor true major true echo true/, /errors \[\]/],
  'bounty':         [/new save: number type "" \| line none/, /after the first tick: true/, /old save: 0 true \| broken: \["","",\["2026-12-20"\],0,\[\]\] \| kept: true/,
                     /picks: again,first,journal,n,skill \| same every time: true \| problems: none/, /nothing due: none task journal/, /not the same kind twice: true/, /line: Bounty: Tick any 2 things before 12:00 0\/2/, /one done: .* 1\/2/, /list stays put: true/,
                     /two done: Bounty: done, chest waiting \| toast Bounty done! \| done chests 1/, /undo: open chests 0 \| line .* 1\/2/, /redo after noon: done chests 1/, /slider: true \| tells nothing: true/, /opened: BOUNTY CHEST \+\d+ GOLD \+1 HEALTH POTION Nice \| gold up: true/i,
                     /farm: 0 nothing \| line Bounty: done\. A new one tomorrow/, /missed: missed chests 0 \| says nothing: true \| line none/, /first: Bounty: Finish Walk for 20 minutes after lunch first \| missed chests 0 \| done chests 1 \| missed chests 0 \| done chests 1/, /one line, nothing cut off: true/,
                     /skill: Bounty: Clear all your Body habits 0\/2 \| open chests 0 \| done chests 1/, /frozen target: swapped/, /chest survives midnight: 2026-12-22 \| today still has its own: true/, /bounty gold random: true/,
                     /fired: 0 9 true 6 15 \| hero page plain: true/, /better odds: true \| real fight: 15 true/, /arena: Fired up: \+9% attack from 3 things done today/, /after midnight: Psst: every habit you tick adds \+3% attack/,
                     /tip: REMATCH PLAN This one is weak to \w+, and .* trains exactly that\. It also fires you up: \+3% attack today\. Take me there Close/i, /takes you there: home true .* on screen: true/, /folded habit: true/, /no weak habit: \w+ true/,
                     /all done: .*you did everything you planned today/, /guide: true \| cached offline: true/, /errors \[\]/],
  'unlocks':        [/dungeon at level 1: true first boss win chance over 85%: true/, /hero shop button: false forge locked: true/, /more has no shop row: true/,
                     /shop blocked: true toast: The Shop opens at level 5/, /toast: New: the Shop is open!/, /dungeon open: true/,
                     /shop open: true/, /shop back goes to: hero$/m, /forge still locked: true/, /forge open: true/, /errors \[\]/],
  'onboarding':     [/first screen is question 1: true \| name step gone: true \| nav hidden: true/, /q1: .*QUESTION 1 OF 3 · PICK ONE OR MORE WHAT BRINGS YOU/i,
                     /next disabled with nothing picked: true/, /disabled next does nothing: true/, /after one pick, next disabled: false/, /after unpicking, next disabled: true/,
                     /multi-pick q1: goal,feel/, /q2 options: 5 next disabled: true/, /q3 next disabled: true/,
                     /1 area plan: 5 habits, all ticked: true \| About 60 min a day/, /start visible without scrolling: true/, /start button: Start \| form fields: 0/, /achievement popup before first tick: held/, /achievement popup after first tick: shown/, /untick one: \[ \] .*\| total now: About \d+ min a day/,
                     /state: \{"onb":1,"tourDone":1,"tickHint":1,"ans":\{"goal":\["goal","feel"\],"area":\["body"\],"time":\["am","pm"\]\},"q":\["daily:[^"]+","daily:[^"]+","daily:[^"]+","daily:[^"]+"\]\}/,
                     /home: true \| tour shown: \(no tour\)/, /hint: ring on first checkbox: true \| checkbox on screen: true \| tip on screen: true \| Your first quest/,
                     /after first tick: hint gone tickHint 0 done 1/, /after reload: questions false hint gone tour \(no tour\)/,
                     /scaling: habits for 1 pick: 5 \| 2 picks: [56] \| 3\+ picks: 6 \| minutes (5[5-9]|6[0-5])-(5[5-9]|6[0-5]) \(target 60\)/,
                     /settings has replay: true/, /3 area plan: 6 habits, all ticked: true \| About 60 min a day \| minutes (5[5-9]|6[0-5])$/m, /start visible on 6-habit loadout: true \| big goal tag: Career/, /areas covered: body,career,mind,spirit/,
                     /replay keeps progress: done 1/, /replay starts: 1 of 12 This is you/, /tour hole around hero card: true tip inside screen: true/, /tour steps: 12 \|/,
                     /tour done: 1 overlay gone: \(no tour\)/, /home shows all 6 starter habits: 6 of 6 \| fold button: false/, /existing player: questions shown: false \| home: true \| hint: none/, /existing player tour: 1 of 12/, /skipped: \(no tour\) 1/, /errors \[\]/],
  'accounts':       [/gate: Life Questlog CREATE YOUR ACCOUNT/, /short password: Choose a password of at least 6 characters\./, /after sign up: QUESTION 1 OF 3/,
                     /saved online: true compressed: true content: \{"name":"Sam","onb":1/, /after tick online: 1/, /reopen uploads: 0 still signed in: true/,
                     /offline status: Offline\./, /back online: 2 \| status: Saved online/, /wrong password: Wrong email or password\./,
                     /phone 2 got progress: \{"name":"Sam","done":2,"quests":5,"onb":1\} questions shown: false/, /phone 1 sees change: Samuel/,
                     /existing phone uploaded: \{"name":"Dean","totalCompleted":80\} questions shown: false/, /choice: true/, /kept account: Samuel/,
                     /signed out: .*WELCOME BACK.* local cleared: true/, /back in: \{"name":"Samuel","done":2/, /deleted: true \| screen: .*CREATE YOUR ACCOUNT/,
                     /reset: we sent a link to set a new password/, /errors \[\]/],
  'hero-share-icons': [/start: .* \| stage3d home3d mood0/, /one done: 1 of 2 done\. Keep going! \| stage3d home3d mood2/, /all done: All done today! I'm proud of you\. \| stage3d home3d mood4 proud/,
                     /card level 1080x1350:true/, /card streak 1080x1350:true/, /card year 1080x1350:true/, /download: questlog-level-\d{4}-\d\d-\d\d\.png/,
                     /kinds: sword,hammer,bow sneaker watch/, /weapon tile icon matches item: true \| storage row icon: true/, /errors \[\]/],
  'hero3d': [/viewer live on home: true/, /all slots: boots=sneaker\/legendary chest=hoodie\/common helm=hood\/ultra legs=greaves\/uncommon trinket=amulet\/mythic weapon=hammer\/rare \| names: true \| mythic: Eye of the Quiet Feed/,
             /unequip: true/, /equipped with the button on Hero: bow \| live: true/, /every model builds: true/, /arena picture: true/, /home again: true/, /no 3D: flat hero: true/, /missing icons: sprites\/sword\.png \| true/, /errors \[\]/],
  'native': [/web edges: 0px \/ menu 10px/, /app edges: page top 32px \/ menu 34px \/ menu gap to screen bottom 34px/, /bar icons: \[true\]/,
             /style arcade: first content at 46px/, /dark theme icons: \[false\]/,
             /fresh app, snapshots: 0/, /settings groups: Look, Reminders, Account and backup, Help/, /web reminder card: .*Daily reminder Reminders work in the Android app/i, /web snapshots: 1/, /restore list: true/, /restored: Hero xp=/, /web banner: false/,
             /widget update: true \["name","lv","streak","done","total","next","day"\]/, /fresh app, documents writes: 0/,
             /banner: New version ready Tap to download version 999.* \| https:\/\/github\.com\/bodeankapp\/Questlog\/releases\/latest\/download\/LifeQuestlog\.apk/,
             /app reminder form: true/, /permission asked: true \| scheduled ids: (101,)?102,103,104,105,106,107,108 \| today: (true|skipped)/, /settings says: .*On, at \d\d:\d\d\./,
             /after all done ids: 102,103,104,105,106,107,108/, /documents backup: 1 DOCUMENTS true true/, /widget now: (\d)\/\1 next=0/, /turned off, last call: cancel 8/,
             /app ready reported: true/, /content update: https:\/\/github\.com\/bodeankapp\/Questlog\/releases\/download\/apk-latest\/web\.zip as 1\.999\.20261221080000 checksum abababab \| then next: true \| banner: false/, /downloads after second check: 1/,
             /android 10 documents writes: 0/, /errors \[\]/],
  'companion-bubble': [/on open: (Good morning! One small habit\?|Start with the easiest one\.|Still time for one small win today\.)/, /stage bubble gone: true/,
             /placement: fixed, above the menu, centered, has companion: true/, /switch while showing: .+ \| new shows: 0/, /toast and box: toast sits above the box/,
             /after 3 seconds: none/, /switching tabs: none \| new shows: 0/, /first of two: 1 of 2 done\. Keep going!$/m, /tapped: none/, /untick and tick again: none/,
             /all done, on another tab: All done today! I'm proud of you\./, /reopen soon after: none/, /reopen 5 hours later: All done today! I'm proud of you\./, /errors \[\]/],
  'level-up-close': [/before closing: 27$/m, /while closing on its own: \["27 \(closing\)"\]/, /tapped away early: \["10 \(closing\)"\]/, /after: gone/, /errors \[\]/],
  'achievements': [/sections: In progress \+ Earned/, /apprentice before: Apprentice Tick off 10 habits, goals or quests in total\. 0 \/ 10/, /apprentice after one: .* 1 \/ 10/,
             /first blood: earned/, /focus: .* 0 \/ 1 hours/, /closest first: true/, /old words left: none/, /duplicate names: none/, /chests recounted: 3/, /errors \[\]/],
  'intros': [/home: none/, /quests first time: Quests: the long game/, /after got it: none/, /quests again: none/, /projects: Projects/, /dungeon, open from the start: Welcome to the Dungeon/, /hero: Your hero/,
             /guide: Home screen \| Where things are \| XP and difficulty \| Streaks \| Reminders \| Quests: the long game/, /styles: classic,arcade/, /seen after reload: \{"plan":1,"projects":1,"dungeon":1,"hero":1\}/, /after reload, quests: none/,
             /android notice: Reminders are on \| asked: true \| reminder on: true \| scheduled: true/, /android second start: none \| asked again: 0/, /errors \[\]/],
  'collection': [/start: chick Lv 1 bonus \+3% XP/, /after one habit: pet xp 10 from the habit/, /unlock card: ACHIEVEMENT UNLOCKED/, /level up: Lv 5 \| Level 5! My bonus is now \+3\.6% XP\./,
             /bonus at 1\/10\/20\/30: \+3% XP \| \+4\.4% XP \| \+5\.9% XP \| \+7\.5% XP/, /fight share at 1\/30: 6% \/ 25%/, /fight: Ember Chick joins \| strikes logged: \d+ \| frames with pet damage: (\d+)\/\1/,
             /win chance with\/without pet: true/, /backgrounds: Night Sky\*, Moonlit Forest\*, Mountain Dawn,/, /stage background: forest \| painted: true/,
             /achievement reward line: Unlocks the Moonlit Forest background/, /errors \[\]/],
  'companion-detail': [/counters after one fight: 1 fights, dmg matches frames: true/, /cards tappable: 12\/12/, /chick: Ember Chick \| art true \| tag With you \| bio true/,
             /level ok: true 5 \/ 30 \| xp ok: true 40 \/ 87 XP to level 6 \| bar ok: true/, /rows ok: true \| set button on active: false/,
             /fox: Ashtail Fox \| tag Resting at camp \| set button true \| bios differ true/, /after set: fox \| tag With you \| button gone true/,
             /locked: \?\?\? .*HOW TO UNLOCK Earn 70 achievements/, /all bios unique: true/, /errors \[\]/],
  'home-quests':    [/nav: Dungeon,Quests,Home,Hero,More/, /dentist done: true/, /picked day shows birthday: true/, /gym listed: true/,
                     /pgoto -> tab: monthly/, /QUESTS: title: Quests chips: Main\|Side\|Projects\|Log/, /closed quest: Finish the course 0 of 2 steps.* Pick a course \| claim false/, /after a tick: Finish the course 1 of 2 steps Do week 1 \| claim false/, /all ticked: Finish the course 2 of 2 steps Claim \+[\d.]+ XP \| claim true/,
                     /habit from quests -> tab: home listed: true/,
                     /project created & shown: true/, /More has Projects: false/, /go projects -> plan Projects/, /ev-new from hero -> home form: true/, /errors \[\]/],
  'adventure-log':  [/more row: Journal Write · Adventure log · Quotes/, /menu: Adventure log/, /header: Journal · tab Adventure log/, /rows: December 2026 4 done · 1 journal \[open\] \| November 3 done \| September 2 done · 1 journal \| 2025 3 done · 1 journal$/m,
                     /built only for open months: \{ open: 4, closed: 0 \}/, /december days: 4 journal line: true/, /empty october hidden: true/, /november entries: Pay rent,Finish the shed/,
                     /after closing december: December 2026 4 done · 1 journal \| November 3 done \[open\] .* december body gone: true/,
                     /after re-render: December 2026 4 done · 1 journal \| November 3 done \[open\] \| September/, /2025 months: December 2 done \| June 1 done · 1 journal \| any 2025 month open: 0/,
                     /june 2025: entries \+ journal/, /copy text: Adventure log: November 2026/, /guide: true old name left: false/, /errors \[\]/],
  'journal-draft':  [/after render: Half a new note \| focus j-text caret 4/, /after commit: Half a new note$/m, /banner: 1 \| text Half a new note about the timer/,
                     /after mark done: Half a new note about the timer \| tags work/, /inline: jedit \| main box Half a new note about the timer \| edit box Morning run felt heavy\. \| tags run \| focus je-text/,
                     /edit after render: Morning run felt heavy, but I finished it\. \| main Half a new note/,
                     /saved: \[\{"id":"j1","text":"Morning run felt heavy, but I finished it\.","mood":4,"tags":\["run","proud"\]\}\] \| edit box gone \(none\)/,
                     /after cancel: Morning run felt heavy, but I finished it\.$/m, /new entry: \[.*"Half a new note about the timer"\] \| box now ""/, /errors \[\]/],
  'lore':           [/before any tick: .* \| seen -/, /moment first: First one done\. Nice start!/, /tip: NEW LORE CARD! Every tick is a vote .* \| waited for the box and the achievement card: true/,
                     /box: above the menu, inside screen: true/, /still up after 4 s: true/, /after 6 s: none/, /tick again: none \| seen tick$/m, /second moment same day: none \| seen tick$/m,
                     /next day: NEW LORE CARD! Smart move\. Tiny beats heroic.* \| seen tick,tiny/, /tapped: none/, /open moments: back,miss/, /streak moments: tick,s7/,
                     /lore section: Habit lore ?2\/14 found/, /found cards: Every rep is a vote \| Tiny beats heroic/, /locked cards: 12 all \?\?\? true \| first hint: /,
                     /card sheet: Every rep is a vote \| .*Atomic Habits, 2018\) \| Lore card found/, /saved: seen tick,tiny \| texts ok: true/, /errors \[\]/],
  'menu':           [/rows: journal,focus,ach,guide,settings,feedback \| groups: 2/, /routes: journal=Journal › Write \| weeklog=Journal › Adventure log \| quotes=Journal › Quotes \| focus=Focus mode \| ach=Trophies › Achievements \| coll=Trophies › Collection \| stats=Trophies › Stats \| guide=Guide \| settings=Settings \| feedback=Send feedback \| shop=Shop \| suggest=Quest ideas/,
                     /back from tab: more -/, /shop back: hero -/, /ideas back: plan/, /focus back: home -/, /nav then back: more -/, /guide map: 4 lines/, /errors \[\]/],
  'feedback':       [/send disabled true/, /after re-render: The dungeon button is hard to find\. \| 35 \/ 2000 \| mood 4 \| area dungeon \| send disabled false/, /offline: toast Saved!.*A real human reads every one\. \| queued 1 \| page more \| requests 0/,
                     /next start: requests 1 \| queue left 0/, /request: POST \/rest\/v1\/feedback \| prefer return=minimal \| apikey true \| auth header none/,
                     /body: \{"user_id":null,"mood":4,"area":"dungeon","message":"The dungeon button is hard to find\.","app_version":"\d+","ui_style":"arcade","platform":"web"\}/,
                     /box holds: 2000/, /signed in: toast Sent! A real human reads every one\. \| queue 0 \| auth Bearer tok \| body \{"user_id":"11111111/, /empty send: requests 1 \| disabled true/, /errors \[\]/],
  'save-durability': [/reloads: 36 lost: 0$/m, /gold kept: true/, /backup key: Dean:3/, /corrupt main: restored Dean:3:300 \| saved Dean:3:300 \| broken copy kept: true \| toast: true/,
                     /missing main: restored Dean:3:300/, /blank over progress: saved Dean:3:300/, /broken quest: opens Dean:3:300/, /after wipe: Hero \| old hero in backup: false/, /errors \[\]/],
  'timer-alarm':    [/stable: true \| clear of reminders: true/, /start: ⏰ Read 10 pages: time's up! \| channel ql-timer \| idle true \| at end: true \| sound ql_alarm\.wav \| exact checked: true \| channel looked up: true \| dialogs 0/,
                     /pause: cancelled true \| pending 0/, /resume: rescheduled at new end: true \| pending 1/, /reset: cancelled true \| pending 0/, /edit: pending 1 -> 0/, /done early: pending 1 -> 0/, /deleted: pending 1 -> 0/,
                     /foreground end: scheduled 1 pending 1 -> in last seconds 0 \| at end: pending 0 \| app alarm: true \| banner: true \| schedules after hand-back: 0/,
                     /background end: app alarm: false \| notification still up: true \| banner: true/, /after opening: pending 0/,
                     /startup: pending looked up: true \| stale cancelled: true \| stale gone: true \| other notification kept: true \| running rescheduled at end: true/,
                     /rang while closed: banner true \| app alarm: false \| its notification cleared: true/, /exact off: asked 1 time\(s\) \| settings opened: 1 \| rescheduled after granting: true/,
                     /web: timer running true \| native plugin false/, /errors \[\]/],
  'gcal':           [/gate: sign-up screen with Continue with Google/, /authorize: provider google \| scopes https:\/\/www\.googleapis\.com\/auth\/calendar\.events\.readonly \| access_type offline \| prompt consent \| pkce s256/,
                     /signed out connect: user dean@gmail\.com \| pkce exchanged 1 \| url clean true/, /local kept: \{"name":"Dean","done":80,.* uploaded: \{"name":"Dean","totalCompleted":80\} \| choice asked: false/,
                     /token to function: g-refresh-\d+ \| kept in the browser: false/, /^events: Dentist 09:00 \| \[G\] Team standup 10:00–10:30 \| \[G\] Dinner with Mia 19:00–21:00$/m,
                     /events card button: Connect Google Calendar \| events before: Dentist 09:00$/m, /link call: GET \/auth\/v1\/user\/identities\/authorize auth=true skip=true \| same account: u2 \| google linked: email\+google \| choice asked: false/,
                     /pulled: connect, events .* \| window true/, /google card: menu false check gc-tick location true \| in save: 0/, /week strip marks tomorrow: true/, /month view, trip day: Trip to Lisbon/,
                     /tick: copy g:standup@\S+ done=true sh=\d \| xp gained true \| shown once: 1/, /after refresh shown once: 1/, /untick: copies 0 \| xp back true \| still shown: true/,
                     /server error: events Dentist 09:00 \| \[G\] Team standup/, /offline: settings says Google Calendar Connected as sam\.cal@gmail\.com · Disconnect Offline or unreachable/, /offline: events Dentist 09:00 \| \[G\] Team standup/,
                     /reconnect: home Google Calendar needs you to sign in again\. Reconnect \| events kept true/, /reconnect: settings Google Calendar Google sign-in expired\. Reconnect Disconnect/,
                     /reconnected via: GET \/auth\/v1\/authorize \| status ok \| account u2/, /settings row: Google Calendar Connected as sam\.cal@gmail\.com · Disconnect/,
                     /disconnect: server token gone \| cache null \| row Google Calendar Not connected/, /after disconnect events: Dentist 09:00 \| \[G\] Dinner with Mia 19:00–21:00 \| connect button back: true/, /after reload events: Dentist 09:00 \| \[G\] Dinner with Mia 19:00–21:00$/m,
                     /implicit: pkce none \| user kim@gmail\.com \| url clean true \| connected ok \| progress kept 80 \| events 3/,
                     /native open: system browser true \| redirect_to app\.lifequestlog:\/\/auth-callback \| still in app http:/, /deep link back: app\.lifequestlog:\/\/auth-callback\?code=… \| browser closed true \| connected ok \| events 3/,
                     /old APK: Install the newest version of the app first/, /errors \[\]/]
};
const FAIL = /PAGEERR|TypeError|ReferenceError|TimeoutError|SyntaxError|errors2? \[\s*['"{]/;

const only = process.argv.slice(2);
const names = Object.keys(EXPECT).filter(n => !only.length || only.includes(n));
let failed = 0;
for (const n of names) {
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [path.join(__dirname, n + '.test.js')], { encoding: 'utf8', timeout: 240000 });
  const out = (r.stdout || '') + (r.stderr || '');
  const missing = EXPECT[n].filter(re => !re.test(out));
  const bad = r.status !== 0 || FAIL.test(out) || missing.length;
  console.log((bad ? 'FAIL ' : 'ok   ') + n.padEnd(15) + ((Date.now() - t0) / 1000).toFixed(1) + 's');
  if (bad) {
    failed++;
    if (r.status !== 0) console.log('  exit code ' + r.status + (r.error ? ' (' + r.error.message + ')' : ''));
    missing.forEach(re => console.log('  missing: ' + re));
    console.log(out.split('\n').slice(-25).map(l => '  | ' + l.slice(0, 220)).join('\n'));
  }
}
console.log(failed ? '\n' + failed + ' of ' + names.length + ' failed' : '\nall ' + names.length + ' passed');
process.exit(failed ? 1 : 0);
