export const models = {
 trek: {
  brand:'Trek', name:'Precaliber 16 Freewheel', note:'低跨鋁合金車架、座墊提把與全長鏈罩。', ref:'https://www.trekbikes.com/us/en_US/bikes/kids-bikes/kids-hybrid-bikes/precaliber/f/F427-1/precaliber-16%2522-freewheel/79630/',
  wb:713, reach:269, stack:358, ht:80, sta:70, hta:70, st:205, cs:307, drop:35, rake:20, axleY:218.5, bbHeight:183.5, rim:167, width:54, bar:510, rise:88, crank:89, spokes:28, seat:133, brake:true,
  style:{top:[0,3,-23,-8], down:[27,15], forkBlade:16,guard:1, forkPaint:true, saddleHandle:true,pad:false,spider:false}, defaults:{frame:'#d45243',grip:'#353035',saddle:'#393237',pedal:'#3b3b40',decal:'stripe',training:true,bell:"none"}
 },
 specialized: {
  brand:'Specialized', name:'Riprock Coaster 16',note:'粗胎、BMX 高把與後倒踩煞車花鼓。',ref:'https://www.specialized.com/us/en/riprock-coaster-16/p/200228',
  wb:707, reach:272, stack:358, ht:80, sta:71, hta:70, st:210, cs:310, drop:27, rake:5, axleY:215, bbHeight:188, rim:166, width:58.4, bar:520, rise:115, crank:89, spokes:28, seat:135,brake:false,
  style:{top:[-20,0,-8,-12],down:[23,15],forkBlade:19,guard:2, forkPaint:false,saddleHandle:false,pad:false,spider:true}, defaults:{frame:'#a6ae5f',grip:'#3d3832',saddle:'#393237',pedal:'#3b3b40',decal:'stripe',training:true,bell:"none"}
 },
 giant: {
  brand:'Giant',name:'Animator F/W 16',note:'前後 V 煞、龍頭護墊與中空鏈罩。',ref:'https://static.giant-bicycles.com/pdf/giant-animator-f-w-16-zh-tw-3337.pdf#page=1',
  wb:738, reach:276, stack:328, ht:100, sta:72, hta:71, st:208, cs:310, drop:30, rake:35, axleY:206, bbHeight:188, rim:164,width:57,bar:525,rise:77,crank:89,spokes:20,seat:138,brake:true,
  style:{top:[-16,0,-19,-10],down:[25,17],forkBlade:17,guard:3, forkPaint:false,saddleHandle:false,pad:true,spider:false}, defaults:{frame:'#417aa4',grip:'#353035',saddle:'#393237',pedal:'#3b3b40',decal:'stripe',training:true,bell:"brass"}
 }
};
export const colors = {
 frame:[['朱紅','#d45243'],['苔綠','#a6ae5f'],['湖藍','#417aa4'],['奶油白','#ede3cb'],['莓果紫','#9b70ba'],['橘黃','#df8640']],
 grip:[['炭黑','#353035'],['海鹽藍','#4c8fa6'],['藕紫','#a27ab9'],['蜜桃','#e09a78'],['薄荷','#74a99b']],
 saddle:[['墨黑','#393237'],['可可','#865943'],['暖白','#efe4ce'],['莓紫','#9b70ba'],['深藍','#3f5c79']],
 pedal:[['岩黑','#3b3b40'],['天空藍','#4c8fa6'],['紫羅蘭','#a27ab9'],['日落橘','#e08e57'],['薄荷','#74a99b']]
};
export const fields={frame:'車架',grip:'手把套',saddle:'坐墊',pedal:'踏板'};

