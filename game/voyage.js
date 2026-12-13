// name, energy, damage, guard, tide gained, special
const fleet=[
 ['Red Fold',1,7],['Wax Seal',1,0,6],['Sea Ink',1,3,0,2],
 ['Mooring',1,0,4,1],['Sun Print',2,10,0,0,'surge'],['Paper Run',0,0,0,1,'draw'],
 ['Split Ray',2,15],['Dry Dock',2,0,14],['Flood Type',1,0,0,4],
 ['Keel Press',1,4,5],['Gold Foil',0,3,0,0,'surge'],['Tailwind',0,0,0,0,'energy'],
 ['Hot Stamp',1,6,0,0,'burn'],['Book Cover',1,0,8,0,'draw'],['Blue Curl',0,0,2,2],
 ['Iron Font',2,5,9,0,'ram'],['High Noon',2,7,0,0,'double'],['Mail Kite',1,5,0,1,'draw'],
 ['Ember Post',2,9,0,0,'burn'],['Shellac',1,0,5,0,'ram'],['Rip Curl',2,8,0,3],
 ['Sea Weight',1,0,0,0,'double'],['Spark Fold',0,4],['Flying Mail',1,8,0,0,'energy']
]
const foes=[
 ['Bristlefin',30,[7,9,5]],['Wingwake',35,[5,12,7]],['Bell Buoy',41,[10,6,13]],
 ['Reef Rasp',46,[8,14,9]],['Hook Choir',57,[12,8,16]],['Plum Vortex',63,[9,17,12]],
 ['King Carbon',100,[12,18,9,21]]
]
const rooms=[[0,1],[2,3],['Port',4],[4,5],['Port',5],[6]]
const charms=['Coral • +3 opening guard','Pearl • +2 opening tide','Sun • +1 opening energy']
const main=document.querySelector('main')
const shuffle=a=>{
 const b=a.slice()
 for(let i=b.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[b[i],b[j]]=[b[j],b[i]]
 }
 return b
}
let deck,hp,route,phase,enemy,life,guard,energy,tide,burn,turn,hand,pile,spent,loot,relics,log,book
function reset(){
 deck=[0,0,0,1,1,1,2,3,4,5]
 hp=48;route=[];relics=[];book=false
 chart()
}
function chart(){
 phase='map'
 draw()
}
function sail(lane){
 const room=rooms[route.length][lane]
 route.push(lane)
 if(room==='Port'){
  phase='port'
 }else{
  enemy=room;life=foes[enemy][1]
  turn=1;guard=relics.includes(0)?3:0;tide=relics.includes(1)?2:0
  energy=relics.includes(2)?4:3
  burn=0;pile=shuffle(deck);spent=[];hand=[]
  deal(5);phase='fight';log='Pick a card to play'
 }
 draw()
}
function deal(n){
 while(n-- && hand.length<7){
  if(!pile.length){pile=shuffle(spent);spent=[]}
  if(!pile.length)return
  hand.push(pile.pop())
 }
}
function intent(){
 let hits=foes[enemy][2]
 return hits[(turn-1)%hits.length]+Math.max(0,turn-5)*2
}
function stats(id){
 const [name,cost,d=0,g=0,t=0,fx='']=fleet[id%100]
 const up=id>=100
 return {name:name+(up?' +':''),cost,d:d+(up&&d?3:0),g:g+(up&&g?3:0),t:t+(up&&!d&&!g?2:0),fx}
}
function play(i){
 const id=hand[i],{name,cost,d,g,t,fx}=stats(id)
 if(cost>energy)return
 hand.splice(i,1);energy-=cost;guard+=g;tide+=t
 let hit=d
 if(fx==='ram')hit+=guard
 if(fx==='burn')burn+=3
 if(fx==='draw')deal(1)
 if(fx==='energy')energy++
 if(['surge','double'].includes(fx)){
  hit+=tide*(fx==='double'?3:2);tide=0
 }
 life-=hit;spent.push(id)
 log=name+'  /  '+(hit?hit+' hit  ':'')+(g?g+' guard  ':'')+(t?t+' tide':'')
 if(life<=0)clearRoom()
}
function endTurn(){
 life-=burn
 if(life<=0)return clearRoom()
 let hurt=Math.max(0,intent()-guard)
 hp=Math.max(0,hp-hurt)
 if(!hp){phase='lost';return}
 log=hurt?hurt+' hull lost':'Fully guarded'
 spent.push(...hand);hand=[];turn++;energy=3;guard=0;deal(5)
}
function clearRoom(){
 if(enemy===6){phase='won';return}
 hp=Math.min(48,hp+4)
 loot=shuffle(fleet.map((_,i)=>i).slice(6)).slice(0,3)
 phase='loot'
}
function choose(i){
 if(phase==='loot'){
  if(i<3)deck.push(loot[i])
  phase=enemy>=4?'relic':'map'
 }else if(phase==='relic'){
  relics.push(i);phase='map'
 }else if(phase==='port'){
  if(!i){hp=Math.min(48,hp+16);phase='map'}
  else phase=i===1?'upgrade':'remove'
 }else{
  if(phase==='upgrade')deck[i]+=100
  else deck.splice(i,1)
  phase='map'
 }
}
const effects={surge:'Spend Tide ×2 as hit',double:'Spend Tide ×3 as hit',ram:'Hit for total Guard',burn:'+3 burn each turn',draw:'Draw 1',energy:'+1 energy'}
function card(id,i,action){
 const {name,cost,d,g,t,fx}=stats(id)
 const c=['#ff895e','#8bd4bd','#74c6dc','#a7c8b7','#ffc844','#f4ab84'][id%100%6]
 return `<button class="card" style="--color:${c}" onclick="${action}" ${!action||action.startsWith('play')&&cost>energy?'disabled':''}>
 <b>${cost}</b><small>${i+1}</small>${stamp(id%100,c)}<strong>${name}</strong>
 <span>${[d&&d+' hit',g&&g+' guard',t&&'+'+t+' Tide'].filter(Boolean).join(' · ')}<br>${effects[fx]||''}</span></button>`
}
const option=(s,a)=>`<button onclick="${a}">${s}</button>`
function map(){
 let lines='',nodes=''
 const y=(r,k)=>r===5?174:95+k*158
 rooms.forEach((row,r)=>row.forEach((room,k)=>{
  const x=77+r*161,h=y(r,k),done=route[r]===k,active=r===route.length
  if(r)rooms[r-1].forEach((_,j)=>{
   let used=done&&route[r-1]===j
   lines+=`<line x1="${x-161}" y1="${y(r-1,j)}" x2="${x}" y2="${h}" stroke="${used?red:'#75a9a3'}" stroke-width="${used?6:3}" stroke-dasharray="${used?'none':'7 6'}"/>`
  })
  const port=room==='Port'
  nodes+=`<button class="node ${done?'done':''}" style="left:${x}px;top:${h}px" onclick="sail(${k})" ${active?'':'disabled'}>
  ${port?stamp(3,gold):svg('-190 -200 380 300',leviathan(room))}
  ${done?'✓ ':active?k+1+' · ':''}${port?'Port':foes[room][0]}<small>${port?'Repair / Edit':room===6?'BOSS':room>=4?'ELITE':'DUEL'}</small></button>`
 }))
 return '<div class="map">'+svg('0 0 960 350',lines)+nodes+'</div>'
}
function sidebar(){
 return '<aside><h2>Sea chart</h2>'+rooms.map((row,r)=>`<div class="leg ${r===(phase==='map'?route.length:route.length-1)?'now':''}"><small>0${r+1}</small>${row.map((v,j)=>`<b class="${route[r]===j?'taken':''}">${v==='Port'?'Port':v===6?'Crown':v>=4?'Elite':'Duel'}</b>`).join('')}</div>`).join('')+'<hr><h3>Charms</h3>'+(relics.map(i=>charms[i]).join('<br>')||'Win an elite duel')+'</aside>'
}
function battle(){
 return `<div class="stage">${sea(enemy)}
 <section>Paper courier<br><em>${guard} Guard</em></section>
 <section class="foe">${foes[enemy][0]} · ${life} HP<br><em>Next hit ${intent()}${burn?' · Burn '+burn:''}</em></section>
 <footer>Turn ${turn}　 /　 ${log}</footer></div>
 <div class="bar"><b>ϟ Energy　${energy} / ${Math.max(energy,turn===1&&relics.includes(2)?4:3)}</b><span>≈ Tide　${tide}</span> Draw　${pile.length}　 ·　 Discard　${spent.length}
 ${option('End turn　↵','endTurn();draw()')}</div>
 <div class="hand">${hand.map((id,i)=>card(id,i,'play('+i+');draw()')).join('')}</div>`
}
function screen(){
 if(phase==='fight')return battle()
 if(phase==='map')return '<h1>Plot your passage</h1>Choose a highlighted stop. Cross either lane between islands.'+map()+'Elite duels earn charms　 /　 Reach King Carbon with your hull intact.'
 if(phase==='loot')return '<h1>Fresh off the press</h1>Hull restored by up to 4 · Keep one print for your deck<div class="hand prize">'+loot.map((id,i)=>card(id,i,'choose('+i+');draw()')).join('')+'</div>'+option('Skip　4','choose(3);draw()')
 if(phase==='port'||phase==='relic'){
  let port=phase==='port'
  return '<h1>'+(port?'Bindery Bay':'Claim a charm')+'</h1>'+stamp(port?3:4,gold)+'<div class="choices">'+(port?['Repair 16 hull','Upgrade a card','Remove a card']:charms).map((s,i)=>!port&&relics.includes(i)?'':option(s,'choose('+i+');draw()')).join('')+'</div>'
 }
 if(['upgrade','remove'].includes(phase))return inventory(true)
 return '<h1>'+(phase==='won'?'The mail arrives!':'Lost at sea')+'</h1>Stop '+route.length+' / 6　 ·　 '+deck.length+' prints　 ·　 '+relics.length+' charms'+sea(enemy)+option('New voyage　↵','reset()')
}
function inventory(edit){
 return '<h2>'+(edit?phase+' one print':'Your prints')+'</h2><div class="grid">'+deck.map((id,i)=>card(id,i,edit&&(phase==='remove'||id<100)?'choose('+i+');draw()':'')).join('')+'</div>'+option('Back　Esc',edit?"phase='port';draw()":"book=false;draw()")
}
function draw(){
 main.innerHTML=`<header><i>Paperwake</i> THE FOLDED SEA <b>♥ Hull　${hp} / 48</b>${option('Deck　'+deck.length+'　[D]','book=!book;draw()')}</header>
 <article>${book?inventory(false):screen()}</article>${sidebar()}
 <div class="help">1–7　Choose　 /　 Tab + Space　Select　 /　 D　Deck　　　 Guard resets each turn. Tide stays until spent.</div>`
}
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 const k=e.key.toLowerCase()
 if(k==='d'){book=!book;draw()}
 else if(k==='escape'){book=false;if(['upgrade','remove'].includes(phase))phase='port';draw()}
 else if(k==='enter'&&document.activeElement.tagName!=='BUTTON'){
  if(book)return
  if(phase==='fight'){endTurn();draw()}
  else if(['lost','won'].includes(phase))reset()
 }else if(/^[1-7]$/.test(k)&&!book){
  main.querySelectorAll('article .card,article .node:enabled,article .choices button,article .prize+button')[Number(k)-1]?.click()
 }
})
function fit(){main.style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1280,innerHeight/800)+')'}
window.onresize=fit
fit();reset()
