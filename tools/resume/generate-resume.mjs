import {resume} from './resume-data.mjs';
import {writeFileSync} from 'node:fs';
import {resolve as requirePath} from 'node:path';
function buildResume(r){
 const W=612,H=792,L=42,R=570,C=R-L;
 const regular=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
 const bold=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
 const ink='0.10 0.15 0.20', muted='0.30 0.35 0.39', teal='0.05 0.37 0.40';
 const esc=s=>s.replace(/([\\()])/g,'\\$1');
 const width=(s,size,b=false)=>[...s].reduce((sum,ch)=>sum+((b?bold:regular)[ch.charCodeAt(0)-32]??556),0)*size/1000;
 const lines=(s,size,max,b=false)=>{const a=[];let line='';for(const w of s.split(/\s+/)){const q=line?line+' '+w:w;if(line&&width(q,size,b)>max){a.push(line);line=w;}else line=q;}if(line)a.push(line);return a;};
 let ops=[],links=[],y=0;const pages=[];
 const txt=(s,x,yy,size=10.5,b=false,color=ink)=>{if(/[^\x20-\x7e]/.test(s))throw Error('non-ASCII text '+s);ops.push(`${color} rg BT /F${b?2:1} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${yy.toFixed(2)} Tm (${esc(s)}) Tj ET`);};
 const rule=(yy,color='0.78 0.82 0.83')=>ops.push(`${color} RG 0.55 w ${L} ${yy.toFixed(2)} m ${R} ${yy.toFixed(2)} l S`);
 const link=(s,x,yy,url,size=9.2,b=false)=>{txt(s,x,yy,size,b,teal);links.push({x,yy,w:width(s,size,b),url,size});};
 const para=(s,{x=L,size=10.5,max=C,lead=14,b=false,color=ink}={})=>{for(const line of lines(s,size,max,b)){txt(line,x,y,size,b,color);y-=lead;}};
 const bullet=s=>{txt('-',L,y,10.3,true,teal);para(s,{x:L+12,size:10.3,max:C-12,lead:13.1});y-=2.3;};
 const heading=s=>{y-=6;txt(s.toUpperCase(),L,y,11.1,true,teal);rule(y-5.5);y-=21;};
 const footer=n=>{rule(34);txt('STEFAN SALADINO  |  RESUME',L,20,8,false,muted);const p=`${n} / 2`;txt(p,R-width(p,8),20,8,false,muted);if(y<47)throw Error('page overflow '+n+' '+y);pages.push({content:ops.join('\n')+'\n',links});ops=[];links=[];};
 ops.push('0.05 0.37 0.40 rg 0 786 612 6 re f');txt(r.name,L,744,30,true);txt(r.title,L,721,13,true,teal);txt(r.contact,L,704,9.6,false,muted);let x=L;for(const [label,url] of r.links){link(label,x,688,url,9.1);x+=width(label,9.1)+15;}rule(676);y=659;para(r.profile,{size:11,lead:14.6});y-=3;
 heading('Professional experience');for(const e of r.experience){txt(e.role,L,y,11.7,true);const d=width(e.dates,9.8);txt(e.dates,R-d,y,9.8,false,muted);y-=15;txt(e.org,L,y,10.3,false,muted);y-=15;for(const b of e.bullets)bullet(b);y-=3;}
 heading('Technical skills');for(const [label,value] of r.skills){const text=label+': ';const start=L+width(text,10.1,true);txt(text,L,y,10.1,true);const a=lines(value,10.1,R-start);txt(a[0],start,y,10.1);y-=12.7;for(const line of a.slice(1)){txt(line,L,y,10.1);y-=12.7;}y-=3;}
 footer(1);
 ops.push('0.05 0.37 0.40 rg 0 786 612 6 re f');txt(r.name,L,749,20,true);txt('SELECTED PROJECTS & EDUCATION',L,728,11.1,true,teal);rule(720);y=700;
 for(const p of r.projects){link(p.name,L,y,p.url,12,true);y-=14;txt(p.stack,L,y,9.6,false,muted);y-=14;for(const b of p.bullets)bullet(b);y-=8;}
 heading('Education & leadership');for(const [name,dates] of r.education){txt(name,L,y,10.5,true);y-=14;txt(dates,L,y,9.8,false,muted);y-=20;}
 footer(2);
 const objs=[null,'<< /Type /Catalog /Pages 2 0 R >>',null,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];const add=s=>(objs.push(s),objs.length-1);const kids=[];
 for(const page of pages){const content=add(`<< /Length ${page.content.length} >>\nstream\n${page.content}endstream`);const ann=page.links.map(a=>add(`<< /Type /Annot /Subtype /Link /Rect [${a.x.toFixed(2)} ${(a.yy-2).toFixed(2)} ${(a.x+a.w).toFixed(2)} ${(a.yy+a.size).toFixed(2)}] /Border [0 0 0] /A << /S /URI /URI (${esc(a.url)}) >> >>`));kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${content} 0 R /Annots [${ann.map(i=>i+' 0 R').join(' ')}] >>`));}
 objs[2]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(i=>i+' 0 R').join(' ')}] >>`;
 const info=add('<< /Title (Stefan Saladino - Software Development Resume) /Author (Stefan Saladino) /Subject (Full-stack software and creative web engineering) >>');let pdf='%PDF-1.4\n',offsets=[0];for(let i=1;i<objs.length;i++){offsets.push(pdf.length);pdf+=`${i} 0 obj\n${objs[i]}\nendobj\n`;}const xref=pdf.length;pdf+=`xref\n0 ${objs.length}\n0000000000 65535 f \n`;for(let i=1;i<objs.length;i++)pdf+=`${String(offsets[i]).padStart(10,'0')} 00000 n \n`;pdf+=`trailer\n<< /Size ${objs.length} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;return pdf;
}
// Historical renderer; this is not the source of the approved modern PDF.
const output = process.argv[2];
if (!output || requirePath(output) === requirePath('public/Stefan_Saladino_Resume_2026.pdf')) {
 throw Error('Legacy generator: supply an explicit non-production output path. The approved modern PDF is maintained separately.');
}
writeFileSync(output,buildResume(resume),'ascii');
