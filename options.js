export const marks={
 stripe:['疾風','M3 18h4l8-12h-4z M9 18h4l8-12h-4z'],
 star:['星光','M12 2l2.9 6 6.6 1-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6L2.5 9l6.6-1z'],
 bolt:['閃電','M13 2L4 14h7l-1 8 10-13h-8z'],
 mountain:['山徑','M2 20l7-11 3 4 4-8 6 15zm14-9l-2 4 4-1z'],
 orbit:['行星','M15.7 4.1a7.3 7.3 0 0 0-10 8.1C2.5 15.3 1.2 18 2.4 19c2 1.8 8.3-.9 13.4-4.7s8.2-8.5 6.4-10c-.9-.8-2.6-.5-4.9.5zm2.8 2c1.3-.6 2.2-.7 2.5-.4.7.8-2.1 4.2-6.9 7.7-4.7 3.4-9.3 5.4-10 4.4-.3-.4.4-1.7 2-3.4A7.3 7.3 0 0 0 19 8.5z'],
 fish:['小鯨','M3 8c1 7 9 8 12 2l1-3c2 0 2 1 3 2l3-2v4c0 5-4 9-10 9C5 20 1 14 3 8zm6 4a1 1 0 1 0 0 .1z'],
 leaf:['森林','M21 3C9 2 3 7 4 14c0 1 .5 2 1 3l-2 3 1 1 4-4c5 2 12-2 13-14zM7 15l9-7 1 1-9 8z'],
 flag:['方格旗','M5 3h2v18H5zm3 1h13l-1 5 1 5H8v-3h3V8H8zm6 0v4h4V4zm0 7v3h4v-3z'],
};
export const bells={
 brass:{name:'經典黃銅',shape:'dome',color:'#cf9b4c',mark:'stripe',profile:[[20,0],[21,3],[20,8],[16,14],[10,17],[2,18],[0,18]]},
 silver:{name:'霧銀圓蓋',shape:'cap',color:'#b4c2cf',mark:'orbit',profile:[[21,0],[22,3],[22,8],[20,11],[18,12],[0,12]]},
 cherry:{name:'櫻桃蘑菇',shape:'mushroom',color:'#d75760',mark:'star',profile:[[17,0],[19,3],[24,6],[23,10],[20,15],[14,19],[0,20]]},
 mint:{name:'薄荷飛碟',shape:'ufo',color:'#72bca9',mark:'leaf',profile:[[17,0],[19,2],[25,6],[23,10],[16,13],[8,14],[0,14]]},
 blue:{name:'海藍運動',shape:'rib',color:'#4476aa',mark:'fish',profile:[[18,0],[20,2],[19,6],[21,8],[19,11],[20,14],[16,17],[0,18]]},
 purple:{name:'星紫高帽',shape:'spire',color:'#9568b8',mark:'bolt',profile:[[18,0],[19,2],[18,8],[15,14],[11,19],[7,23],[0,25]]},
 night:{name:'黑曜六角',shape:'hex',color:'#41444e',mark:'flag',profile:[[18,0],[20,3],[20,12],[17,15],[0,15]]},
 sun:{name:'杏黃雙環',shape:'ring',color:'#e7a547',mark:'mountain',profile:[[19,0],[22,2],[21,5],[23,8],[20,12],[19,16],[12,19],[0,19]]}
};
export const decalOptions=['none',...Object.keys(marks),'custom'];
export const bellOptions=['none',...Object.keys(bells)];
export const svgMark=(key,color='currentColor')=>marks[key]?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+color+'" fill-rule="evenodd"><path d="'+marks[key][1]+'"/></svg>':'';
export function svgBell(key){
 const b=bells[key];
 if(!b)return '<svg aria-hidden="true" viewBox="0 0 72 52"><path d="M25 32a11 11 0 1 1 18 5M22 40l29-26" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"/></svg>';
 const pt=b.profile.map(([r,y])=>[36+r,40-y]).concat([...b.profile].reverse().map(([r,y])=>[36-r,40-y]));
 return '<svg aria-hidden="true" viewBox="0 0 72 52"><path d="M17 42h39m-19 0v5m18-10 10-6" stroke="#433d39" stroke-width="3" stroke-linecap="round"/><polygon points="'+pt.map(p=>p.join(',')).join(' ')+'" fill="'+b.color+'" stroke="#332721" stroke-opacity=".30"/><path d="'+marks[b.mark][1]+'" transform="translate(30 24) scale(.50)" fill="#fff9ed" fill-rule="evenodd"/></svg>';
}
