import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Original all-caps architectural grotesk. Coordinates use a 1000 UPM grid.
// Each glyph is [width, outer contour, ...counter contours].
const glyphs = {
  A:[620,'0,0 244,700 376,700 620,0 496,0 441,166 179,166 124,0','215,268 405,268 310,555'],
  B:[600,'0,0 0,700 459,700 582,577 582,431 525,363 600,286 600,123 477,0','112,401 424,401 470,447 470,543 424,589 112,589','112,111 442,111 488,157 488,246 442,292 112,292'],
  C:[610,'0,128 0,572 128,700 492,700 610,582 610,488 498,488 498,536 445,588 175,588 112,525 112,175 175,112 445,112 498,164 498,212 610,212 610,118 492,0 128,0'],
  D:[630,'0,0 0,700 487,700 630,557 630,143 487,0','112,112 440,112 518,190 518,510 440,588 112,588'],
  E:[540,'0,0 0,700 540,700 540,588 112,588 112,406 488,406 488,296 112,296 112,112 540,112 540,0'],
  F:[540,'0,0 0,700 540,700 540,588 112,588 112,400 488,400 488,290 112,290 112,0'],
  G:[650,'0,128 0,572 128,700 520,700 650,570 650,490 538,490 538,524 474,588 175,588 112,525 112,175 175,112 475,112 538,175 538,285 365,285 365,391 650,391 650,128 522,0 128,0'],
  H:[630,'0,0 0,700 112,700 112,410 518,410 518,700 630,700 630,0 518,0 518,298 112,298 112,0'],
  I:[112,'0,0 0,700 112,700 112,0'],
  J:[490,'0,0 0,112 312,112 378,178 378,700 490,700 490,132 358,0'],
  K:[610,'0,0 0,700 112,700 112,395 456,700 610,700 272,376 620,0 467,0 112,319 112,0'],
  L:[520,'0,0 0,700 112,700 112,112 520,112 520,0'],
  M:[790,'0,0 0,700 115,700 395,275 675,700 790,700 790,0 678,0 678,498 434,132 356,132 112,498 112,0'],
  N:[645,'0,0 0,700 112,700 533,187 533,700 645,700 645,0 533,0 112,513 112,0'],
  O:[660,'0,135 0,565 135,700 525,700 660,565 660,135 525,0 135,0','112,181 181,112 479,112 548,181 548,519 479,588 181,588 112,519'],
  P:[595,'0,0 0,700 462,700 595,567 595,375 462,242 112,242 112,0','112,354 416,354 483,421 483,521 416,588 112,588'],
  Q:[660,'0,135 0,565 135,700 525,700 660,565 660,135 598,73 660,0 533,0 518,18 500,0 135,0','112,181 181,112 426,112 324,232 459,232 522,158 548,181 548,519 479,588 181,588 112,519'],
  R:[620,'0,0 0,700 472,700 600,572 600,400 472,272 620,0 490,0 342,272 112,272 112,0','112,384 426,384 488,446 488,526 426,588 112,588'],
  S:[610,'0,124 0,201 112,201 112,170 170,112 440,112 498,170 498,242 440,300 124,300 0,424 0,576 124,700 486,700 610,576 610,499 498,499 498,530 440,588 170,588 112,530 112,470 170,412 486,412 610,288 610,124 486,0 124,0'],
  T:[600,'0,588 0,700 600,700 600,588 356,588 356,0 244,0 244,588'],
  U:[630,'0,133 0,700 112,700 112,179 179,112 451,112 518,179 518,700 630,700 630,133 497,0 133,0'],
  V:[650,'0,700 120,700 325,152 530,700 650,700 387,0 263,0'],
  W:[870,'0,700 118,700 242,180 380,700 490,700 628,180 752,700 870,700 704,0 570,0 435,505 300,0 166,0'],
  X:[625,'0,0 241,360 12,700 149,700 312,449 476,700 613,700 384,360 625,0 488,0 312,270 137,0'],
  Y:[620,'0,700 135,700 310,420 485,700 620,700 366,306 366,0 254,0 254,306'],
  Z:[580,'0,0 0,94 415,588 0,588 0,700 580,700 580,606 165,112 580,112 580,0'],
  0:[620,'0,130 0,570 130,700 490,700 620,570 620,130 490,0 130,0','112,176 176,112 444,112 508,176 508,524 444,588 176,588 112,524'],
  1:[310,'0,510 0,630 198,700 310,700 310,0 198,0 198,572'],
  2:[595,'0,0 0,264 124,388 423,388 483,448 483,528 423,588 172,588 112,528 112,482 0,482 0,574 126,700 469,700 595,574 595,402 469,276 170,276 112,218 112,112 595,112 595,0'],
  3:[595,'0,124 0,202 112,202 112,170 170,112 425,112 483,170 483,242 425,300 216,300 216,412 425,412 483,470 483,530 425,588 170,588 112,530 112,498 0,498 0,576 124,700 471,700 595,576 595,424 533,356 595,288 595,124 471,0 124,0'],
  4:[620,'0,245 0,350 349,700 472,700 472,357 620,357 620,245 472,245 472,0 360,0 360,245','142,357 360,357 360,575'],
  5:[595,'0,124 0,202 112,202 112,170 170,112 425,112 483,170 483,288 425,346 0,346 0,700 595,700 595,588 112,588 112,458 471,458 595,334 595,124 471,0 124,0'],
  6:[610,'0,130 0,570 130,700 610,700 610,588 176,588 112,524 112,425 480,425 610,295 610,130 480,0 130,0','112,176 176,112 434,112 498,176 498,249 434,313 112,313'],
  7:[570,'0,588 0,700 570,700 570,610 226,0 98,0 429,588'],
  8:[620,'0,126 0,288 64,352 0,416 0,574 126,700 494,700 620,574 620,416 556,352 620,288 620,126 494,0 126,0','112,172 172,112 448,112 508,172 508,242 448,302 172,302 112,242','112,462 172,402 448,402 508,462 508,528 448,588 172,588 112,528'],
  9:[610,'0,0 0,112 434,112 498,176 498,275 130,275 0,405 0,570 130,700 480,700 610,570 610,130 480,0','112,451 176,387 498,387 498,524 434,588 176,588 112,524'],
  '.':[120,'0,0 0,120 120,120 120,0'],
  ',':[140,'0,-112 28,0 0,0 0,120 140,120 140,0 76,-112'],
  ':':[120,'0,0 0,120 120,120 120,0','0,380 0,500 120,500 120,380'],
  '-':[290,'0,284 0,396 290,396 290,284'],
  '/':[420,'0,-20 308,720 420,720 112,-20'],
  '&':[680,'0,125 0,310 104,414 50,480 50,574 176,700 419,700 545,574 545,480 348,314 490,164 568,272 680,272 680,225 566,82 644,0 493,0 480,14 455,0 125,0','112,173 173,112 364,112 230,258 180,310 112,242','162,528 162,512 245,418 433,530 433,528 373,588 222,588'],
  '!':[120,'0,220 0,700 120,700 120,220','0,0 0,120 120,120 120,0'],
  '?':[560,'0,490 0,574 126,700 434,700 560,574 560,420 344,250 344,210 232,210 232,304 448,475 448,528 388,588 172,588 112,528 112,490','228,0 228,120 348,120 348,0'],
};
const parse = s => s.split(' ').map(p => p.split(',').map(Number));
const signedArea = p => p.reduce((a,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return a+x*v-u*y},0);
const disconnected=new Set([':', '!', '?']);
const outline = (key, spec) => ({width:spec[0]+100, contours:spec.slice(1).map((s,i)=>{
  const p=parse(s).map(([x,y])=>[x+50,y]);const hole=i>0&&!disconnected.has(key);
  return (signedArea(p)>0)===hole?p:p.reverse();
})});
const glyphList=[{width:600,contours:[[[50,0],[50,700],[550,700],[550,0]],[[162,112],[438,112],[438,588],[162,588]]]}, {width:330,contours:[]}];
const codes=new Map([[32,1]]);
for(const [key,spec] of Object.entries(glyphs)){
  const id=glyphList.length; glyphList.push(outline(key,spec));codes.set(key.charCodeAt(0),id);
  if(/^[A-Z]$/.test(key)) codes.set(key.toLowerCase().charCodeAt(0),id);
}
const buf=n=>Buffer.alloc(n);
const u16=(b,o,v)=>b.writeUInt16BE(v,o);
const i16=(b,o,v)=>b.writeInt16BE(v,o);
const u32=(b,o,v)=>b.writeUInt32BE(v>>>0,o);
const pad=b=>Buffer.concat([b,buf((4-b.length%4)%4)]);
const bounds=g=>{const p=g.contours.flat();return p.length?[Math.min(...p.map(x=>x[0])),Math.min(...p.map(x=>x[1])),Math.max(...p.map(x=>x[0])),Math.max(...p.map(x=>x[1]))]:[0,0,0,0]};
function encodeGlyph(g){
  if(!g.contours.length)return buf(0);
  const points=g.contours.flat(), n=points.length, c=g.contours.length, b=buf(12+2*c+5*n);
  i16(b,0,c);bounds(g).forEach((v,i)=>i16(b,2+i*2,v));let count=0;
  g.contours.forEach((p,i)=>{count+=p.length;u16(b,10+i*2,count-1)});
  let offset=12+2*c;b.fill(1,offset,offset+n);offset+=n;
  let x=0,y=0;for(let i=0;i<n;i++){i16(b,offset+2*i,points[i][0]-x);x=points[i][0]}
  offset+=2*n;for(let i=0;i<n;i++){i16(b,offset+2*i,points[i][1]-y);y=points[i][1]}
  return pad(b);
}
const glyfs=glyphList.map(encodeGlyph); const loca=buf((glyphList.length+1)*4);let off=0;glyfs.forEach((b,i)=>{u32(loca,i*4,off);off+=b.length});u32(loca,glyfs.length*4,off);
const head=buf(54);u32(head,0,0x10000);u32(head,4,0x10000);u32(head,12,0x5f0f3cf5);u16(head,16,3);u16(head,18,1000);i16(head,36,0);i16(head,38,-112);i16(head,40,920);i16(head,42,720);u16(head,46,8);i16(head,48,2);i16(head,50,1);
const hhea=buf(36);u32(hhea,0,0x10000);i16(hhea,4,820);i16(hhea,6,-180);i16(hhea,8,100);u16(hhea,10,970);i16(hhea,12,0);i16(hhea,14,0);i16(hhea,16,920);i16(hhea,18,1);u16(hhea,34,glyphList.length);
const maxp=buf(32);u32(maxp,0,0x10000);u16(maxp,4,glyphList.length);u16(maxp,6,Math.max(...glyphList.map(g=>g.contours.flat().length)));u16(maxp,8,Math.max(...glyphList.map(g=>g.contours.length)));u16(maxp,14,1);
const hmtx=buf(glyphList.length*4);glyphList.forEach((g,i)=>{u16(hmtx,i*4,g.width);i16(hmtx,i*4+2,bounds(g)[0])});
const mapping=[...codes].sort((a,b)=>a[0]-b[0]);mapping.push([0xffff,0]);const seg=mapping.length,pow=2**Math.floor(Math.log2(seg));const sub=buf(16+8*seg);u16(sub,0,4);u16(sub,2,sub.length);u16(sub,6,seg*2);u16(sub,8,pow*2);u16(sub,10,Math.log2(pow));u16(sub,12,seg*2-pow*2);mapping.forEach(([code,id],i)=>{u16(sub,14+i*2,code);u16(sub,16+2*seg+i*2,code);u16(sub,16+4*seg+i*2,(id-code)&0xffff)});
const cmap=buf(12);u16(cmap,2,1);u16(cmap,4,3);u16(cmap,6,1);u32(cmap,8,12);
const nameEntries=[[0,'Original display glyphs for Korwyn.'],[1,'Korwyn Court Display'],[2,'Regular'],[3,'Korwyn Court Display 1.0'],[4,'Korwyn Court Display'],[5,'Version 1.0'],[6,'KorwynCourtDisplay-Regular']];
const names=nameEntries.map(([id,s])=>[id,Buffer.from(s,'utf16le').swap16()]);const name=buf(6+12*names.length);u16(name,2,names.length);u16(name,4,name.length);off=0;names.forEach(([id,b],i)=>{const j=6+i*12;u16(name,j,3);u16(name,j+2,1);u16(name,j+4,0x409);u16(name,j+6,id);u16(name,j+8,b.length);u16(name,j+10,off);off+=b.length});
const os=buf(78);i16(os,2,590);u16(os,4,400);u16(os,6,5);u16(os,8,0);i16(os,26,50);i16(os,28,300);os.write('KRWN',58,'ascii');u16(os,62,0x40);u16(os,64,32);u16(os,66,122);i16(os,68,820);i16(os,70,-180);i16(os,72,100);u16(os,74,820);u16(os,76,180);
const post=buf(32);u32(post,0,0x30000);i16(post,8,-100);i16(post,10,50);
const tables={ 'OS/2':os,cmap:Buffer.concat([cmap,sub]),glyf:Buffer.concat(glyfs),head,hhea,hmtx,loca,maxp,name:Buffer.concat([name,...names.map(x=>x[1])]),post };
function checksum(b){const p=pad(b);let sum=0;for(let i=0;i<p.length;i+=4)sum=(sum+p.readUInt32BE(i))>>>0;return sum;}
const tags=Object.keys(tables).sort(),count=tags.length,power=2**Math.floor(Math.log2(count));const directory=buf(12+16*count);u32(directory,0,0x10000);u16(directory,4,count);u16(directory,6,power*16);u16(directory,8,Math.log2(power));u16(directory,10,count*16-power*16);off=directory.length;let headOffset=0;
for(let i=0;i<count;i++){const tag=tags[i],b=tables[tag],p=12+16*i;directory.write(tag,p,'ascii');u32(directory,p+4,checksum(b));u32(directory,p+8,off);u32(directory,p+12,b.length);if(tag==='head')headOffset=off;off+=pad(b).length}
const font=Buffer.concat([directory,...tags.map(t=>pad(tables[t]))]);u32(font,headOffset+8,(0xb1b0afba-checksum(font))>>>0);
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');const target=resolve(root,'public/fonts/korwyn-court-display.ttf');mkdirSync(dirname(target),{recursive:true});writeFileSync(target,font);console.log('Built Korwyn Court Display:',glyphList.length,'glyphs;',codes.size,'mapped characters');
