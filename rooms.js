function environment(screen){
 const original=drawScene(screen.art);
 const closedSmile='<path d="M52 82Q63 88 73 81" fill="none" stroke="#fff2e9" stroke-width="3" stroke-linecap="round"/>';
 const mouth='<path id="mouth" d="'+mouthShape(0)+'" fill="#693e33" stroke="#693e33" stroke-width="1.2" stroke-linejoin="round"/>';
 const hero=original.slice(original.lastIndexOf('<g transform="translate(79 171)')).replace(closedSmile,mouth);
 const meeting=['books','printer','paper','light'].includes(screen.art);
 if(!meeting&&screen.art!=='recycle'&&screen.art!=='cup'&&screen.art!=='water')return original.slice(0,original.lastIndexOf('<g transform="translate(79 171)'))+hero;
 let room=backdrop(meeting?'office':'break');
 let scene=rect(0,0,1280,720,'#e3ece6')+group(0,40,1.3,room);
 const table=rect(315,494,598,18,'#b28b6d',5)+rect(340,512,14,114,'#687c79')+rect(856,512,14,114,'#687c79');
 if(meeting){
  scene+=rect(537,221,292,145,'#829b96',6)+rect(545,229,276,129,'#edf2e7',4);
  for(const x of [505,690,820])scene+=rect(x,441,77,95,'#839e99',10)+rect(x+32,535,10,65,'#697d79');
  scene+=table;
  if(screen.art==='printer'){
   scene+=group(296,301,1.05,rect(0,0,201,145,dark,9)+rect(8,9,185,125,'#edf2ee',3)+rect(63,18,77,100,'white',3)+rect(71,42,59,6,teal)+rect(71,57,59,4,'#9cb5af')+rect(71,71,45,4,'#9cb5af')+rect(88,145,23,27,'#7a918e')+rect(52,170,95,8,'#627a78'));
  }else if(screen.art==='light'){scene+=path('M402 30v110m-58 42q58 -90 116 0Z','#71918b','#71918b',5)+rect(350,181,101,6,'#ffe4a2',3)}
  else{for(let i=0;i<3;i++)scene+=rect(349+i*4,484-i*12,110,13,['#588e89','#be9367','#476f79'][i],3)+rect(359+i*4,488-i*12,95,4,'#f4efdb');}
 }else if(screen.art==='recycle'){
  scene=rect(0,0,1280,720,'#dae8df')+rect(0,530,1280,190,'#b7c6bb');
  for(const x of [287,398])scene+=rect(x,405,96,118,'#829e99',8)+rect(x-4,395,104,17,'#506e70',4)+rect(x+21,438,54,28,'#f8f2db',2)+rect(x+30,448,35,4,'#829e99');
 }else{
  scene+=table;
  if(screen.art==='cup')scene+=mug(337,427,.97)+path('M444 486l22 -38','none','#718784',5)+circ(469,442,7,'#718784');
  else scene+=path('M455 491V391Q455 350 412 350Q376 350 376 395','none','#67888e',12)+path('M376 401v59','none','#65b9c5',4)+path('M312 482h205q-18 37 -107 38q-75 0 -98 -38','#85abaa');
 }
 return scene+hero;
}

