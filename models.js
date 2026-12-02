export const models = {
 trek: {
  brand:'Trek', name:'Precaliber 16', note:'低跨鋁合金車架、弧形前叉與全長鏈罩。', ref:'https://www.trekbikes.com/us/en_US/bikes/kids-bikes/kids-hybrid-bikes/precaliber/f/F427-1/precaliber-16/28292/',
  wb:713, reach:269, stack:358, ht:80, sta:70, hta:70, st:205, cs:307, drop:35, rake:20, rim:152.5, width:54, bar:510, rise:88, crank:89, spokes:28, seat:133, brake:false,
  style:{top:[-15,22,-45,10], forkBlade:16,guard:1, forkPaint:true}, defaults:{frame:'#d45243',grip:'#353035',saddle:'#393237',pedal:'#3b3b40',decal:'stripe',training:true,bell:false}
 },
 specialized: {
  brand:'Specialized', name:'Riprock Coaster 16',note:'粗胎、BMX 高把與後倒踩煞車花鼓。',ref:'https://www.specialized.com/us/en/riprock-coaster-16/p/200228',
  wb:707, reach:272, stack:358, ht:80, sta:71, hta:70, st:210, cs:310, drop:27, rake:5, rim:152.5, width:58.4, bar:520, rise:115, crank:89, spokes:28, seat:135,brake:false,
  style:{top:[-3,32,-31,0],forkBlade:19,guard:2, forkPaint:false}, defaults:{frame:'#a6ae5f',grip:'#3d3832',saddle:'#393237',pedal:'#3b3b40',decal:'stripe',training:true,bell:false}
 },
 giant: {
  brand:'Giant',name:'Animator F/W 16',note:'較長軸距、前後 V 煞與低跨上管。',ref:'https://static.giant-bicycles.com/pdf/giant-animator-f-w-16-zh-tw-3337.pdf#page=1',
  wb:738, reach:276, stack:328, ht:100, sta:72, hta:71, st:208, cs:310, drop:30, rake:35, rim:152.5,width:57,bar:525,rise:77,crank:89,spokes:20,seat:138,brake:true,
  style:{top:[-23,6,-35,-4],forkBlade:17,guard:3, forkPaint:false}, defaults:{frame:'#417aa4',grip:'#353035',saddle:'#393237',pedal:'#3b3b40',decal:'stripe',training:true,bell:true}
 }
};
export const colors = {
 frame:[['朱紅','#d45243'],['苔綠','#a6ae5f'],['湖藍','#417aa4'],['奶油白','#ede3cb'],['莓果紫','#9b70ba'],['橘黃','#df8640']],
 grip:[['炭黑','#353035'],['海鹽藍','#4c8fa6'],['藕紫','#a27ab9'],['蜜桃','#e09a78'],['薄荷','#74a99b']],
 saddle:[['墨黑','#393237'],['可可','#865943'],['暖白','#efe4ce'],['莓紫','#9b70ba'],['深藍','#3f5c79']],
 pedal:[['岩黑','#3b3b40'],['天空藍','#4c8fa6'],['紫羅蘭','#a27ab9'],['日落橘','#e08e57'],['薄荷','#74a99b']]
};
export const fields={frame:'車架',grip:'手把套',saddle:'坐墊',pedal:'踏板'};
export const decals=['stripe','star','bolt','custom','none'];
