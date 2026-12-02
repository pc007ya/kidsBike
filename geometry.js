const rad=a=>a*Math.PI/180;
export function referencePoints(d){
 // Measured manufacturer wheelbase/angles are maintained. Geo dimensions
 // that conflict with the catalogue image stay explicit visual estimates.
 const rear=[-d.wb/2,d.axleY],front=[d.wb/2,d.axleY];
 const drop=d.axleY-d.bbHeight;
 const bb=[rear[0]+Math.sqrt(d.cs*d.cs-drop*drop),d.bbHeight];
 const sj=[bb[0]-Math.cos(rad(d.sta))*d.st,bb[1]+Math.sin(rad(d.sta))*d.st];
 const ay=Math.sin(rad(d.hta)),ax=-Math.cos(rad(d.hta)), y=bb[1]+d.stack;
 const dx=(d.rake-(-ax)*(front[1]-y))/ay;
 const hu=[front[0]-dx,y],hl=[hu[0]-ax*d.ht,hu[1]-ay*d.ht];
 const crown=[hl[0]-ax*16,hl[1]-ay*16];
 return {rear,front,bb,sj,hu,hl,crown,headAxis:[ax,ay]};
}
