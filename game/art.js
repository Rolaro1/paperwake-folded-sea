// Cut-paper scenery. All coordinates are local to the 960 x 380 stage.
const ink='#153944', ivory='#fff7dc', red='#e94e32', gold='#ffbe44'
const path=(d,c=ink)=>`<path d="${d}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const group=(t,s)=>`<g transform="${t}">${s}</g>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=(box,s)=>`<svg viewBox="${box}" aria-hidden="true">${s}</svg>`
function skiff(){
 return path('M-120 0L120 -15 62 35 -77 30Z',ivory)+
 path('M-120 0L30 12 -77 30Z','#eead72')+path('M120 -15L30 12 62 35Z',red)+
 path('M-77 30L26 -28 62 35Z',ivory)+path('M26 -28L19 33 62 35Z','#f5ce93')+
 path('M-24 0V-159H-19V0')+path('M-21 -155L-98 -135 -75 -151 -100 -163Z',red)+
 path('M-15 -146L90 -28 -15 -14Z',red)+path('M-15 -146L20 -52 90 -28Z','#ff7844')+
 path('M-30 -114L-99 -14 -30 -9Z',ivory)+path('M-30 -114L-54 -28 -99 -14Z','#ffd48c')+
 dot(8,-54,13,ivory)+dot(13,-58,10,red)
}
function leviathan(i){
 const c=['#e86442','#45699b','#a84954','#358e76','#ca4231','#844675','#243458'][i]
 const shell= i===6 ? path('M-106 -58L-140 -156 -66 -119 -29 -195 13 -121 99 -161 73 -46Z',gold)+
 path('M-106 -58L-140 -156 -45 -94 -29 -195 3 -94 99 -161 73 -46Z',red):
 i%3===0 ? repeat(5,j=>path(`M${j*32-104} -40l20 -${65+j%2*31} 26 70Z`,gold)):
 i%3===1 ? path('M-88 -50L-124 -135 -23 -76 107 -135 60 -26Z',c):
 path('M-81 -54Q-176 -142 -99 -140Q-54 -132 -58 -62M22 -60Q67 -164 112 -130Q141 -97 57 -49',c)
 const arms=repeat(4,j=>group('translate('+(j*49-85)+' 0)',path('M-20 0Q-25 75 -68 32Q-53 96 15 41L38 0Z',j%2?ink:c)))
 return shell+arms+path('M-122 3Q-119 -113 -23 -102Q80 -100 88 -2L51 38 -79 31Z',c)+
 path('M-23 -102Q80 -100 88 -2L51 38 5 21 29 -53Z',ink)+
 repeat(3,j=>dot(48+j*6,-38+j*17,4,gold))+
 [-80,-12].map(x=>dot(x,-40,27,ink)+dot(x,-40,21,ivory)+dot(x-7,-38,12,ink)+dot(x-10,-44,4,ivory)).join('')+
 path('M-114 -84L-46 -62 -24 -84 22 -86 -46 -40Z',ink)+
 path('M-91 -4L-9 -7Q-53 48 -91 -4')+repeat(4,j=>path(`M${-84+j*17} -5l7 13 8 -14Z`,ivory))+
 (i>=4?repeat(2,j=>group('scale('+(j?1:-1)+' 1)',path('M69 20Q171 2 145 -58L119 -44 134 -102 175 -62 155 -62Q195 30 76 64Z',c)+dot(154,-22,7,gold)+dot(143,-2,6,gold))):'')
}
function sea(i){
 const boss=i===6
 const rock=path('M0 262V112L48 140 72 222 127 241 142 262Z','#468b88')+path('M0 262L48 140 32 230 124 262Z','#24616b')
 return svg('0 0 960 380',`<rect width="960" height="380" fill="${boss?'#ffb289':'#a6ded6'}"/>`+
 dot(475,173,112,boss?red:'#ffcd59')+dot(475,173,94,boss?'#ff7947':'#ffda75')+
 repeat(7,j=>group(`translate(${j*157-50} ${110+j*47%103}) scale(${.65+j%3*.22})`,path('M0 0Q11 -17 35 -12Q68 -64 98 -15Q126 -17 147 0Z',ivory)))+
 repeat(6,j=>group(`translate(${375+j*37} ${107+j*j*7%72}) scale(${.5+j%3*.22})`,path('M-17 -8Q-4 -7 0 -1Q7 -9 20 -10Q8 -6 0 5Z')))+
 rock+group('translate(960 0) scale(-1 1)',rock)+
 repeat(5,j=>group(`translate(0 ${254+j*27})`,path('M-80 0'+repeat(15,k=>'q18 -19 36 0t36 0')+'v145H-80Z',['#72c5ba','#319f9d','#197e88','#166574','#124755'][j])+
 repeat(18,k=>path(`M${(k*139+j*51)%960} ${10+k%5*2}l${k%4*11+7} -2 -6 4Z`,'#a1e6d4'))))+
 group('translate(218 270)',skiff())+group(`translate(742 255) scale(${boss?1.03:.89})`,leviathan(i))+
 [215,722].map(x=>group('translate('+x+' 303)',path('M-159 0L-100 -5 -129 -32 -75 -10 -88 -24 -40 -4 59 -3 119 -32 98 -8 153 0 56 7Z',ivory)+dot(-141,-26,5,ivory)+dot(121,-15,4,ivory))).join(''))
}
const emblems=[
 'M5 62L53 7 43 43 80 30 28 92 38 55Z',
 'M6 20L45 6 84 20Q87 68 45 91Q4 68 6 20M45 23V72Q64 60 68 31Z',
 'M2 75Q38 -16 88 35Q45 20 56 59L69 48Q75 82 30 81L44 63Z',
 'M42 5H52V65L79 44 70 43 88 33V58L83 52 47 90 9 51 4 59V33L24 43 14 44 42 65V33H23V24H42Z',
 'M43 4L55 34 88 44 55 55 43 89 32 55 1 44 32 34Z',
 'M7 75L34 16 44 63 50 4 86 64Z M8 79H87L74 90H19Z'
]
function stamp(id,c){
 return svg('0 0 150 100',dot(75,50,46,c)+repeat(12,j=>group('rotate('+j*30+' 75 50)',path('M73 1L75 11 77 1Z',ivory)))+group('translate(42 15) scale(.74)',path(emblems[id%6],ink))+dot(120,24,6,gold)+dot(25,73,5,c))
}
