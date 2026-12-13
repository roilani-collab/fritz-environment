const dark='#203e49',teal='#167c83',ochre='#e0ad70', wood='#bd9679';
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const circ=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const path=(d,c,s='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
const label=(x,y,words,size=28,c=dark)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" direction="rtl" font-family="Arial" font-size="'+size+'" font-weight="bold" fill="'+c+'">'+words+'</text>';
const ease=v=>(v=Math.min(1,Math.max(0,v)),v*v*(3-2*v));
const lerp=(a,b,p)=>a+(b-a)*ease(p);
const pointer=(x,y)=>group(x,y,1,path('M0 0L5 38L15 28L24 45L31 41L22 25L35 24Z','#fff',dark,2.8));
function mug(x,y,s=1){
 return group(x,y,s,path('M64 9Q100 4 91 33Q84 47 64 44','none',teal,9)+path('M0 0H70V48Q69 65 52 67H17Q2 65 0 50Z','#29959b')+rect(9,10,8,38,'#63babb',4)+path('M2 1Q37 -7 68 1Q36 8 2 1','#e6f0eb'));
}
const plant=(x,y,s)=>group(x,y,s,path('M36 87V27M34 62Q1 66 0 26Q30 26 34 62M37 45Q44 10 75 10Q74 44 37 45','#679784','#679784',5)+path('M8 78H66L58 126H17Z','#d6a888'));
function hila(x,y,s,t,gesture=1){
 const angle=gesture*(Math.sin(t*2.3)*4-7);
 return group(x,y,s,window.hilaArt.replace('id="womanArm"','transform="rotate('+angle+' 27 121)"').replace('id="womanEyes"','opacity="'+(t%4.1<.13?.05:1)+'"'));
}
const shelf=(x,y,w)=>rect(x,y,w,15,wood,3)+rect(x+20,y+15,10,20,'#8a7971')+rect(x+w-30,y+15,10,20,'#8a7971');
function backdrop(kind){
 let body=rect(0,0,1200,495,kind==='break'?'#f1e9dd':'#e7efea')+rect(0,385,1200,110,'#cbd8d3')+rect(0,380,1200,6,'#adc1ba');
 if(kind==='warehouse'){
  for(let x=-50;x<1200;x+=310){
   for(const y of [145,268]){
    for(let k=0;k<3;k++)body+=rect(x+12+94*k,y-60,82,60,k%2?'#c5ac8c':'#dec2a0',3)+rect(x+45+94*k,y-60,15,18,'#eedbb9');
    body+=rect(x,y,300,10,'#718e91');
   }
   body+=rect(x,36,10,344,'#70868a')+rect(x,145,308,11,'#cb9471')+rect(x,268,308,11,'#cb9471')+rect(x+86,112,16,8,'#fbf4db');
  }
   body+=path('M0 445L460 383H552L37 461Z','#e5cf92')+rect(50,349,220,14,'#a68867')+rect(55,362,28,11,'#937658')+rect(225,362,28,11,'#937658')+rect(64,286,106,61,'#d2b997',2)+rect(174,295,82,52,'#c2a580',2)+rect(109,286,12,22,'#eee0bd');
 } else if(kind==='break'){
  body+=rect(65,52,315,170,'#fffaf2',7)+rect(75,62,295,150,'#bfd9dc')+rect(214,60,8,154,'#faf7ed')+shelf(538,184,375)+plant(1020,256,.98);
 } else {
  body+=rect(35,35,425,198,'#c7e1e0',7)+path('M40 195L244 40H330L80 228H40Z','#dbedeb')+rect(235,35,6,198,'#9bb9ba')+plant(1035,250,1.05);
 }
 return body;
}

const man="<ellipse cx=\"55\" cy=\"371\" rx=\"68\" ry=\"10\" fill=\"#bcc5be\"/>\n<path d=\"M11 206L58 205L48 355L18 355Z\" fill=\"#3e5165\"/>\n<path d=\"M57 206L103 205L104 354L74 354Z\" fill=\"#35485d\"/>\n<path d=\"M18 349L48 349L48 367L6 367Q0 356 18 349M74 349L104 349L122 359Q125 369 115 369H74Z\" fill=\"#283742\"/>\n<g>\n<path fill=\"#ae7353\" d=\"M44 89L69 91L70 108L77 113L56 135L36 111L43 107Z\"/>\n<path fill=\"#317b87\" d=\"M43 103L20 111Q4 116 3 134L10 216H101L105 145L92 113L70 104L56 123Z\"/>\n<g id=\"manArm\">\n<path fill=\"#286975\" d=\"M84 111Q103 114 111 135L122 160L151 142L163 161L124 187Q111 194 104 180L89 153Z\"/>\n<path fill=\"#36808c\" d=\"M85 111Q104 115 110 134L122 160Q131 153 152 141L163 159L123 183Q112 189 106 178L94 151Z\"/>\n<path fill=\"#c58d68\" d=\"M152 145L160 140Q163 138 165 131L168 122Q170 118 173 121Q175 123 173 131L173 135Q182 134 190 130L199 126Q204 125 203 129L199 133Q202 136 197 139Q197 142 192 144Q189 148 181 150L171 151Q166 152 161 156Z\"/>\n<path d=\"M199 133Q191 138 182 139M197 139Q190 143 184 143.5M192 144L185 147\" fill=\"none\" stroke=\"#a66c50\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n<path d=\"M145 145L153 139L165 158L157 164Z\" fill=\"#245f6b\"/>\n</g>\n<path fill=\"#dfe951\" d=\"M19 111L35 105L55 150L77 106L93 112Q89 140 101 155L102 215L9 215L9 156Q21 141 19 111Z\"/>\n<path d=\"M28 113L45 152V177M84 114L67 152V177\" stroke=\"#e8edd3\" stroke-width=\"7\" fill=\"none\"/>\n<path d=\"M10 178H101V185H10ZM10 194H102V201H10Z\" fill=\"#e1e8d2\"/>\n<path d=\"M55 149V215\" stroke=\"#929745\" stroke-width=\"2\"/>\n<path fill=\"#c9e4e0\" d=\"M43 100L56 122L46 131L34 105ZM70 101L56 122L65 131L78 106Z\"/>\n<path fill=\"#286975\" d=\"M19 112Q26 124 18 159L18 185L9 182L4 138Z\"/>\n<path fill=\"#36808c\" d=\"M19 111Q0 115 -6 134Q-10 150 -8 170L2 207L22 202L15 167Q14 155 19 137Q23 122 19 111Z\"/>\n<path fill=\"#c58d68\" d=\"M4 205L19 201Q20 207 25 211L30 219Q31 223 28 223L22 217L24 228Q24 232 21 232Q19 235 16 233Q12 234 11 230Q8 230 7 225L6 215Z\"/>\n<path d=\"M20 224L21 232M15 224L16 233M11 224L11 230\" stroke=\"#a66c50\" stroke-linecap=\"round\" fill=\"none\"/>\n<path d=\"M-1 199L22 193L24 202L2 208Z\" fill=\"#286975\"/>\n</g><ellipse cx=\"30\" cy=\"61\" rx=\"9\" ry=\"13\" fill=\"#be8662\"/>\n<path d=\"M30 38Q52 18 82 38L88 72Q83 103 62 103Q40 100 31 78Z\" fill=\"#c58d68\"/>\n<path d=\"M29 66L25 35Q28 11 59 12Q88 10 94 36L87 62L78 36Q56 42 39 32L36 62Z\" fill=\"#3b302e\"/>\n<path d=\"M31 78Q40 100 62 103Q83 103 88 72C84 82 77 89 65 91C54 92 40 87 31 78Z\" fill=\"#765343\"/>\n<path d=\"M46 52L54 51M70 50L78 51\" stroke=\"#4d3830\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<g id=\"manEyes\"><ellipse cx=\"50\" cy=\"61\" rx=\"2.8\" ry=\"3.8\" fill=\"#2a2d2d\"/><ellipse cx=\"75\" cy=\"60\" rx=\"2.8\" ry=\"3.8\" fill=\"#2a2d2d\"/></g>\n<path d=\"M64 61L67 74L61 75\" fill=\"none\" stroke=\"#a9684c\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n<path d=\"M52 82Q63 88 73 81\" fill=\"none\" stroke=\"#fff2e9\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n";
function drawScene(kind){
const hat=path('M22 36Q23 4 56 1Q85 -2 94 32L98 36Z','#f9c64e')+path('M51 4Q58 -2 66 3L70 27H54Z','#ffe287')+path('M20 35Q57 28 97 32L106 38Q62 36 24 43Z','#dfab39');
const hero=group(79,171,1.25,man+hat);
let bg=group(-290,95,1.25,backdrop(["cup","water","light"].includes(kind)?"break":"warehouse"));
if(kind==="gate"||kind==="stacks"){if(kind==="gate"){
 bg+=rect(662,124,621,436,'#53777a')+rect(676,136,607,416,'#b8e0de')+circ(1160,209,43,'#f6db98')+path('M677 411Q786 302 935 395T1280 357V546H677Z','#91b3a0')+rect(676,460,604,92,'#b5c4aa');
 for(const x of [774,939,1105]){
 bg+=rect(x,383,75,71,'#f4e5cf')+path('M'+(x-8)+' 385l46 -40l46 40Z','#ae7b67')+rect(x+13,398,15,19,'#789996')+rect(x+45,419,16,35,'#987e6c');}
 bg+=rect(676,498,604,35,'#849798')+path('M687 515h560','none','#ddd9bb',3);
 const tree=x=>rect(x,397,7,62,'#857762')+circ(x+4,386,25,'#699785')+circ(x-9,399,17,'#78a289');
 bg+=tree(894)+tree(1043)+rect(657,542,630,16,'#738e88');
}else{
 bg+=rect(502,471,733,20,'#ae8b69',4)+rect(533,491,22,136,'#6f827b')+rect(1185,491,22,136,'#6f827b');
 for(const [x,n] of [[908,6],[638,2]]){
 for(let i=0;i<n;i++){bg+=rect(x+(i%2)*3,452-i*15,157,16,'#357c81',4)+rect(x+10+(i%2)*3,455-i*15,143,9,'#faf3d9',2);}
 }
}
}
let prop='';
if(kind==='paper')prop=group(285,365,1.15,rect(10,0,82,114,'#e3d2b9',3)+rect(0,8,82,113,'#fffdf4',3)+[0,1,2,3].map(i=>rect(12,31+i*14,52-i*3,4,'#80a3a1')).join(''));
if(kind==='water')prop=group(266,335,1.17,path('M100 137V43Q100 0 65 0Q28 0 28 48','none','#597e85',12)+path('M28 54v38','none','#4db7c8',4)+path('M0 108H137Q129 139 94 140H41Q13 139 0 108','#91b2b1')+path('M104 45l22 -13','none',dark,8));
if(kind==='light')prop=group(276,210,1.2,path('M58 0V97','none','#577b77',4)+path('M10 128Q58 48 108 128Z','#58827f')+rect(16,128,86,6,'#fff4bd')+path('M41 146l-12 15M59 148v18M79 146l12 15','none','#e5bb6e',4));
if(kind==='cup')prop=mug(284,431,1.13);
if(kind==='recycle')prop=group(255,360,1.4,rect(0,18,101,99,'#76999a',6)+rect(-4,10,109,16,'#456e75',5)+rect(17,13,66,4,'#243e43',2)+rect(25,49,50,31,'#f5edd6',3)+path('M35 57h30m-30 8h23','none','#66888a',3));
if(kind==='books')prop=group(258,382,1.1,[0,1,2].map((i)=>rect(i*4,62-i*19,104,18,['#627a82','#d09965','#408e88'][i],3)+rect(10+i*4,65-i*19,88,8,'#eee7d1')).join(''));
if(kind==='printer')prop=group(252,366,1.1,rect(10,40,123,69,'#647f88',6)+rect(30,0,86,53,'#fffaf0',2)+rect(37,18,60,4,'#a7bab6')+rect(33,65,81,8,'#354b56')+rect(43,76,61,39,'#fcf9eb'));
if(kind==='measure')prop=group(240,329,1.12,rect(0,0,143,132,'#f7f2e4',6)+rect(27,39,34,74,'#9e7861')+rect(83,87,34,26,'#47918b')+label(44,32,'6',25)+label(99,78,'2',25));

return bg+group(96,-20,1,prop)+hero;}