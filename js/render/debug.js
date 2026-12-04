// ── DEBUG MODE ─────────────────────────────────────────────
let debugMode = false;
function drawDebug(){
  // Walkable strip — EXACT same values as the ny clamp in updateP
  const nyMin=125, nyMax=FLOOR+30, catH=18;
  X.fillStyle="rgba(0,255,0,0.12)";
  X.fillRect(0, nyMin, GW, nyMax-nyMin+catH); // full cat extent at max depth
  X.fillStyle="rgba(0,255,0,0.8)";
  X.fillRect(0, nyMin,       GW, 1); // top: cat can't go above this
  X.fillRect(0, nyMax,       GW, 1); // bottom: cat top-left max y
  X.fillRect(0, nyMax+catH,  GW, 1); // cat feet at max depth

  // Collision boxes (orange outline + fill)
  for(const b of colliders[currentRoom]){
    X.fillStyle="rgba(255,100,0,0.2)";
    X.fillRect(b.x, b.y, b.w, b.h);
    X.strokeStyle="rgba(255,165,0,1)";
    X.lineWidth=1;
    X.strokeRect(b.x+0.5, b.y+0.5, b.w, b.h);
  }

  // Cat bounding box (red)
  X.strokeStyle="rgba(255,50,50,1)";
  X.lineWidth=1;
  X.strokeRect(P.x+0.5, P.y+0.5, 14, 18);

  // HUD: cat coords
  X.fillStyle="rgba(0,0,0,0.75)";X.fillRect(2,GH-34,130,11);
  X.fillStyle="#fff";X.font="9px monospace";
  X.fillText("x:"+Math.round(P.x)+" y:"+Math.round(P.y)+" (FLOOR-y:"+(FLOOR-Math.round(P.y))+")",4,GH-25);

  // Grid lines every 20px with coordinate labels
  X.font="6px monospace";
  for(let gx=0;gx<=GW;gx+=20){
    X.fillStyle="rgba(255,255,255,0.15)";
    X.fillRect(gx,TOP,1,GH-TOP);
    X.fillStyle="rgba(255,255,0,0.7)";
    X.fillText(gx, gx+1, TOP+8);
  }
  for(let gy=0;gy<=GH;gy+=20){
    X.fillStyle="rgba(255,255,255,0.15)";
    X.fillRect(0,gy,GW,1);
    X.fillStyle="rgba(255,255,0,0.7)";
    X.fillText(gy, 2, gy-1);
  }

  // Legend
  X.fillStyle="rgba(0,0,0,0.75)";X.fillRect(GW-74,GH-34,72,11);
  X.fillStyle="#ffaa00";X.fillText("D = debug off",GW-72,GH-25);
}

// ── DOOR DEBUG OVERLAY ─────────────────────────────────────
// Extends 5px beyond frame on all sides.
// Frame is world x=110,y=37,w=50,h=FLOOR-37. Box origin = world (105,32).
function drawDoorDebug(){
  const OX=105, OY=32;
  const BW=60, BH=(FLOOR+5)-OY;
  // Semi-transparent backdrop
  X.fillStyle="rgba(0,0,0,0.55)";X.fillRect(OX,OY,BW,BH);
  // 5px grid — dim lines
  X.lineWidth=1;
  for(let lx=0;lx<=BW;lx+=5){
    X.strokeStyle=lx%10===0?"rgba(0,255,255,0.35)":"rgba(0,255,255,0.12)";
    X.beginPath();X.moveTo(OX+lx+0.5,OY);X.lineTo(OX+lx+0.5,OY+BH);X.stroke();
  }
  for(let ly=0;ly<=BH;ly+=5){
    X.strokeStyle=ly%10===0?"rgba(0,255,255,0.35)":"rgba(0,255,255,0.12)";
    X.beginPath();X.moveTo(OX,OY+ly+0.5);X.lineTo(OX+BW,OY+ly+0.5);X.stroke();
  }
  // Labels every 10px — same font as existing debug grid
  X.font="6px monospace";
  for(let lx=0;lx<=BW;lx+=10){
    X.fillStyle="rgba(255,255,0,0.85)";
    X.fillText(String(lx),OX+lx+1,OY+8);
  }
  for(let ly=0;ly<=BH;ly+=10){
    X.fillStyle="rgba(255,255,0,0.85)";
    X.fillText(String(ly),OX+1,OY+ly+7);
  }
  // Frame outline in yellow — local (5,5), w=50, h=BH-10
  X.strokeStyle="#FFFF00";X.lineWidth=1;
  X.strokeRect(OX+5+0.5,OY+5+0.5,50,BH-10);
  // Box border
  X.strokeStyle="#00FFFF";X.lineWidth=1;X.strokeRect(OX+0.5,OY+0.5,BW-1,BH-1);
}
