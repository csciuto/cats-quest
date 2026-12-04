// ── DRAW: UI OVERLAYS ──────────────────────────────────────
let _urlHitBox=null; // {x,y,w,h,url} — set each frame when a URL line is visible
function drawMBox(){
  if(!msgBox)return;
  _urlHitBox=null;
  const ls=msgBox.lines,lh=10,pad=8,bw=260;
  const bh=ls.length*lh+pad*2+6;
  const bx=(GW-bw)/2,by=16;
  X.fillStyle="rgba(0,0,0,0.5)";X.fillRect(bx+3,by+3,bw,bh);
  X.fillStyle=E.blue;X.fillRect(bx,by,bw,bh);
  X.fillStyle=E.white;X.fillRect(bx,by,bw,1);X.fillRect(bx,by+bh-1,bw,1);X.fillRect(bx,by,1,bh);X.fillRect(bx+bw-1,by,1,bh);
  X.fillStyle=E.lcyan;X.fillRect(bx+2,by+2,bw-4,1);X.fillRect(bx+2,by+bh-3,bw-4,1);X.fillRect(bx+2,by+2,1,bh-4);X.fillRect(bx+bw-3,by+2,1,bh-4);
  for(let i=0;i<ls.length;i++){
    const line=ls[i];
    if(line.startsWith("http")){
      // Render URL in small native font, cyan + underline
      X.save();
      X.font="7px monospace";X.fillStyle=E.lcyan;X.textAlign="center";
      const ty=by+pad+2+i*lh+6;
      X.fillText(line,bx+bw/2,ty);
      const tw=X.measureText(line).width;
      const lx=Math.round(bx+bw/2-tw/2);
      X.fillStyle=E.lcyan;X.fillRect(lx,ty+1,Math.ceil(tw),1);
      X.restore();
      // Store hit box in canvas logical coords
      _urlHitBox={x:lx,y:ty-8,w:Math.ceil(tw),h:10,url:line};
    } else {
      const tw=tW(line);dT(line,bx+(bw-tw)/2,by+pad+2+i*lh,E.white);
    }
  }
  const h="ENTER";dT(h,bx+bw-tW(h)-6,by+bh-8,E.dgray);
}
function drawParser(){
  if(!parserText)return;
  const bw=GW-20,bh=16,bx=10,by=GH-24;
  X.fillStyle=E.black;X.fillRect(bx-1,by-1,bw+2,bh+2);X.fillStyle=E.blue;X.fillRect(bx,by,bw,bh);
  X.fillStyle=E.white;X.fillRect(bx,by,bw,1);X.fillRect(bx,by+bh,bw,1);X.fillRect(bx,by,1,bh);X.fillRect(bx+bw-1,by,1,bh);
  const cur=(Math.floor(Date.now()/400)%2)?"_":" ";
  dT("> "+parserText+cur,bx+4,by+4,E.lgreen);
}
function drawInv(){
  if(uiState!=="inventory")return;
  const bw=180,bh=90,bx=(GW-bw)/2,by=45;
  X.fillStyle="rgba(0,0,0,0.6)";X.fillRect(0,0,GW,GH);
  X.fillStyle=E.black;X.fillRect(bx,by,bw,bh);
  X.fillStyle=E.yellow;X.fillRect(bx,by,bw,1);X.fillRect(bx,by+bh,bw,1);X.fillRect(bx,by,1,bh);X.fillRect(bx+bw-1,by,1,bh);
  X.fillStyle=E.brown;X.fillRect(bx+2,by+2,bw-4,1);X.fillRect(bx+2,by+bh-2,bw-4,1);X.fillRect(bx+2,by+2,1,bh-4);X.fillRect(bx+bw-3,by+2,1,bh-4);
  const ti="INVENTORY";dT(ti,bx+(bw-tW(ti))/2,by+6,E.yellow);
  if(!inventory.length)dT("You carry nothing.",bx+12,by+22,E.lgray);
  else for(let i=0;i<inventory.length;i++)dT("* "+inventory[i],bx+12,by+22+i*10,E.white);
  dT("ESC/ENTER TO CLOSE",bx+(bw-tW("ESC/ENTER TO CLOSE"))/2,by+bh-12,E.dgray);
}
function drawTopBar(){
  X.fillStyle=E.blue;X.fillRect(0,0,GW,TOP);
  dT("CAT'S QUEST",4,3,E.white);
  const rn={dining:"THE DINING ROOM",kitchen:"THE KITCHEN",bedroom:"THE BEDROOM"}[currentRoom]||"";dT(rn,(GW-tW(rn))/2,3,E.lcyan);
  const sc="SCORE:"+score;dT(sc,GW-tW(sc)-4,3,E.yellow);
}
