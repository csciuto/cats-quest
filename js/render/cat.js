// ── DRAW: CAT with ANIMATIONS ─────────────────────────────
function drawCat(){
  if(itemsFound.trashDive) return; // cat is inside barrel, rendered there instead
  if(itemsFound.inCloset) return;  // cat is inside the closet
  const x=Math.round(P.x),y=Math.round(P.y);
  const bc=E.lgray,dc=E.dgray;
  const d=P.dir;
  const a=anim.type;
  const af=anim.frame;

  // ── JUMP: vertical offset ──
  let yOff=0;
  if(a==="jump"){
    const t=af/anim.maxFrames;
    // jumpUp: quarter-sine (always rising, warp fires at peak)
    // jumpDown/generic: full sine arc (up then down)
    yOff = anim.jumpUp ? -Math.sin(t*Math.PI*0.5)*18 : -Math.sin(t*Math.PI)*14;
  }
  const dy=Math.round(yOff);

  // ── DRAWER SLEEP: cat curled in open dresser drawer ──
  if(a==="drawerSleep"){ drawDrawerSleepCat(x,y,af); return; }
  // ── ALERT: ears perked, pupils blown, pre-chase pose ──
  if(a==="alert"){ drawAlertCat(x,y,af); return; }
  // ── HISS: puffed up ──
  if(a==="hiss"){
    drawHissCat(x,y);return;
  }
  // ── SCRATCH: alternating paw strike ──
  if(a==="scratch"){
    drawScratchCat(x,y+dy,af);return;
  }
  // ── STRETCH ──
  if(a==="stretch"){
    drawStretchCat(x,y,af);return;
  }
  // ── SLEEP ──
  if(a==="sleep"){
    drawSleepCat(x,y);return;
  }
  // ── GROOM ──
  if(a==="groom"){
    drawGroomCat(x,y,af);return;
  }
  // ── EAT ──
  if(a==="eat"){
    drawEatCat(x,y,af);return;
  }
  // ── MEOW: open mouth ──
  if(a==="meow"){
    drawMeowCat(x,y+dy,af);return;
  }
  // ── DANCE: side shuffle ──
  if(a==="dance"){
    const sOff=Math.sin(af*0.4)*4;
    drawNormalCat(x+Math.round(sOff),y+dy,d,P.frame,P.moving);return;
  }
  // ── RUN: fast legs ──
  if(a==="run"){
    drawNormalCat(x,y+dy,d,Math.floor(af/2)%4,true);return;
  }
  // ── PURR: vibrate ──
  if(a==="purr"){
    const vib=(af%4<2)?1:0;
    drawNormalCat(x+vib,y+dy,d,0,false);
    // Purr lines
    X.fillStyle=E.white;
    const px=d==="right"?x+16:x-4;
    if(af%8<4){X.fillRect(px,y+4,2,1);X.fillRect(px+(d==="right"?2:-2),y+6,2,1);}
    return;
  }

  drawNormalCat(x,y+dy,d,P.frame,P.moving);
}

function drawNormalCat(x,y,d,f,moving){
  const bc=E.lgray,dc=E.dgray;
  const eo=d==="right"?0:2;
  // Ears
  X.fillStyle=bc;X.fillRect(x+1+eo,y,3,2);X.fillRect(x+2+eo,y-1,1,1);X.fillRect(x+8+eo,y,3,2);X.fillRect(x+9+eo,y-1,1,1);
  X.fillStyle=E.lmag;X.fillRect(x+2+eo,y,1,1);X.fillRect(x+9+eo,y,1,1);
  // Head
  X.fillStyle=bc;X.fillRect(x+eo,y+2,12,7);X.fillRect(x+1+eo,y+1,10,1);
  // Eyes
  X.fillStyle=E.yellow;
  if(d==="right"){X.fillRect(x+5,y+4,2,2);X.fillRect(x+9,y+4,2,2);X.fillStyle=E.black;X.fillRect(x+6,y+4,1,2);X.fillRect(x+10,y+4,1,2);}
  else{X.fillRect(x+3,y+4,2,2);X.fillRect(x+7,y+4,2,2);X.fillStyle=E.black;X.fillRect(x+3,y+4,1,2);X.fillRect(x+7,y+4,1,2);}
  // Nose
  X.fillStyle=E.lmag;X.fillRect(x+6+(d==="right"?0:-1),y+6,2,1);
  // Whiskers
  X.fillStyle=E.white;if(d==="right"){X.fillRect(x+11,y+5,3,1);X.fillRect(x+11,y+7,3,1);}else{X.fillRect(x-2,y+5,3,1);X.fillRect(x-2,y+7,3,1);}
  // Body
  X.fillStyle=bc;X.fillRect(x+2,y+9,10,6);X.fillStyle=dc;X.fillRect(x+4,y+10,1,4);X.fillRect(x+7,y+10,1,4);X.fillRect(x+10,y+10,1,4);
  // Legs
  X.fillStyle=bc;const ly=y+15;
  if(moving){const lo=[[0,2,0,-1],[1,0,-1,1],[0,-1,0,2],[-1,1,1,0]][f%4]||[0,0,0,0];X.fillRect(x+2,ly+lo[0],2,3-lo[0]);X.fillRect(x+5,ly+lo[1],2,3-lo[1]);X.fillRect(x+8,ly+lo[2],2,3-lo[2]);X.fillRect(x+11,ly+lo[3],2,3-lo[3]);}
  else{X.fillRect(x+2,ly,2,3);X.fillRect(x+5,ly,2,3);X.fillRect(x+8,ly,2,3);X.fillRect(x+11,ly,2,3);}
  // Paws
  X.fillStyle=E.white;X.fillRect(x+2,y+17,2,1);X.fillRect(x+5,y+17,2,1);X.fillRect(x+8,y+17,2,1);X.fillRect(x+11,y+17,2,1);
  // Tail
  X.fillStyle=bc;const tw=Math.sin(Date.now()/300)*1.5;
  if(d==="right"){X.fillRect(x-1,y+10,2,2);X.fillRect(x-3,y+8+tw,2,3);X.fillRect(x-4,y+6+tw,2,3);}
  else{X.fillRect(x+13,y+10,2,2);X.fillRect(x+15,y+8+tw,2,3);X.fillRect(x+16,y+6+tw,2,3);}
  // Shadow
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawDrawerSleepCat(x,y,af){
  // Cat curled up inside open drawer — only head + body visible above drawer rim
  const bc=E.lgray;
  // Curled body filling drawer width
  X.fillStyle=bc;
  X.fillRect(x+2,y+4,16,10); // body blob
  X.fillRect(x+4,y+3,12,2);
  X.fillRect(x+2,y+14,12,2);
  // Head tucked left
  X.fillRect(x,y+6,5,6);
  // Ears flat/tucked
  X.fillRect(x,y+5,2,2);X.fillRect(x+3,y+5,2,2);
  X.fillStyle=E.lmag;X.fillRect(x+1,y+5,1,1);X.fillRect(x+4,y+5,1,1);
  // Closed eyes
  X.fillStyle=E.black;X.fillRect(x+1,y+8,1,1);
  // Tail curled around
  X.fillStyle=bc;
  X.fillRect(x+16,y+10,3,2);X.fillRect(x+18,y+8,2,3);X.fillRect(x+17,y+6,2,3);
  // Sock on face (every other second)
  if(Math.floor(Date.now()/1000)%2===0){
    X.fillStyle=E.yellow;X.fillRect(x+1,y+9,3,3);X.fillStyle="#884400";X.fillRect(x+2,y+9,1,3);
  }
  // ZZZs
  const zf=Math.floor(Date.now()/600)%3;
  if(zf>=0)dT("Z",x+6,y-4,E.white);
  if(zf>=1)dT("Z",x+12,y-9,E.lgray);
  if(zf>=2)dT("Z",x+18,y-14,E.dgray);
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+16,20,1);
}

function drawAlertCat(x,y,af){
  const bc=E.lgray,dc=E.dgray,d=P.dir,eo=d==="right"?0:2;
  const coil=af>14?1:0;
  // Extra-tall perked ears
  X.fillStyle=bc;
  X.fillRect(x+1+eo,y-1-coil,3,3); X.fillRect(x+2+eo,y-3-coil,1,3);
  X.fillRect(x+8+eo,y-1-coil,3,3); X.fillRect(x+9+eo,y-3-coil,1,3);
  X.fillStyle=E.lmag; X.fillRect(x+2+eo,y-1-coil,1,2); X.fillRect(x+9+eo,y-1-coil,1,2);
  // Head
  X.fillStyle=bc; X.fillRect(x+eo,y+2,12,7); X.fillRect(x+1+eo,y+1,10,1);
  // Wide blown pupils
  X.fillStyle=E.yellow;
  if(d==="right"){X.fillRect(x+4,y+3,3,3);X.fillRect(x+9,y+3,3,3);
    X.fillStyle=E.black;X.fillRect(x+5,y+3,2,3);X.fillRect(x+10,y+3,2,3);}
  else{X.fillRect(x+3,y+3,3,3);X.fillRect(x+7,y+3,3,3);
    X.fillStyle=E.black;X.fillRect(x+3,y+3,2,3);X.fillRect(x+7,y+3,2,3);}
  X.fillStyle=E.lmag; X.fillRect(x+6+(d==="right"?0:-1),y+6,2,1);
  X.fillStyle=E.white;
  if(d==="right"){X.fillRect(x+11,y+5,3,1);X.fillRect(x+11,y+7,3,1);}
  else{X.fillRect(x-2,y+5,3,1);X.fillRect(x-2,y+7,3,1);}
  // Body
  X.fillStyle=bc; X.fillRect(x+2,y+9,10,6);
  X.fillStyle=dc; X.fillRect(x+4,y+10,1,4);X.fillRect(x+7,y+10,1,4);X.fillRect(x+10,y+10,1,4);
  // Legs slightly crouched
  X.fillStyle=bc;
  X.fillRect(x+2,y+15,2,2); X.fillRect(x+5,y+15,2,2);
  X.fillRect(x+8,y+15,2,2); X.fillRect(x+11,y+15,2,2);
  X.fillStyle=E.white;
  X.fillRect(x+2,y+16,2,1); X.fillRect(x+5,y+16,2,1);
  X.fillRect(x+8,y+16,2,1); X.fillRect(x+11,y+16,2,1);
  // Tail stiff, low
  X.fillStyle=bc;
  if(d==="right"){X.fillRect(x-1,y+12,2,2);X.fillRect(x-3,y+13,2,3);X.fillRect(x-4,y+15,2,2);}
  else{X.fillRect(x+13,y+12,2,2);X.fillRect(x+15,y+13,2,3);X.fillRect(x+16,y+15,2,2);}
  X.fillStyle="rgba(0,0,0,0.15)"; X.fillRect(x,y+17,14,1);
}

function drawHissCat(x,y){
  const bc=E.lgray,lc="#BBBBBB",dc=E.dgray; // puffed body = slightly lighter gray, NOT white
  // Ears flat/splayed
  X.fillStyle=bc;
  X.fillRect(x,y-1,3,2);X.fillRect(x+11,y-1,3,2);
  X.fillStyle=E.lmag;X.fillRect(x+1,y-1,1,1);X.fillRect(x+12,y-1,1,1);
  // Head
  X.fillStyle=bc;X.fillRect(x+1,y+1,12,7);
  // Wide eyes
  X.fillStyle=E.yellow;X.fillRect(x+4,y+3,2,3);X.fillRect(x+9,y+3,2,3);
  X.fillStyle=E.black;X.fillRect(x+5,y+3,1,3);X.fillRect(x+10,y+3,1,3);
  // Open mouth - hissing
  X.fillStyle=E.lred;X.fillRect(x+6,y+6,3,2);
  X.fillStyle=E.white;X.fillRect(x+6,y+6,1,1);X.fillRect(x+8,y+6,1,1); // fangs
  // Puffy body (wider, light gray not white)
  X.fillStyle=lc;X.fillRect(x,y+8,14,8);
  X.fillStyle=bc;X.fillRect(x+1,y+9,12,6);
  // Arched back spikes (dark gray)
  X.fillStyle=dc;for(let i=0;i<5;i++)X.fillRect(x+2+i*2,y+7,2,2);
  // Stiff legs
  X.fillStyle=bc;X.fillRect(x+1,y+15,2,4);X.fillRect(x+5,y+15,2,4);X.fillRect(x+8,y+15,2,4);X.fillRect(x+11,y+15,2,4);
  // Puffed tail (straight up, dark gray)
  X.fillStyle=dc;X.fillRect(x-2,y+8,3,2);X.fillRect(x-3,y+4,3,5);X.fillRect(x-4,y+1,3,4);
  X.fillStyle=bc;X.fillRect(x-2,y+3,1,8); // tail inner
  // Shadow
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawScratchCat(x,y,af){
  const bc=E.lgray;
  const d=P.dir;
  const eo=d==="right"?0:2;
  // Body normal-ish but front paw extended and alternating
  X.fillStyle=bc;X.fillRect(x+1+eo,y,3,2);X.fillRect(x+2+eo,y-1,1,1);X.fillRect(x+8+eo,y,3,2);X.fillRect(x+9+eo,y-1,1,1);
  X.fillStyle=E.lmag;X.fillRect(x+2+eo,y,1,1);X.fillRect(x+9+eo,y,1,1);
  X.fillStyle=bc;X.fillRect(x+eo,y+2,12,7);X.fillRect(x+1+eo,y+1,10,1);
  // Focused eyes (narrow)
  X.fillStyle=E.yellow;
  X.fillRect(x+4+eo,y+4,2,1);X.fillRect(x+8+eo,y+4,2,1);
  X.fillStyle=E.black;X.fillRect(x+5+eo,y+4,1,1);X.fillRect(x+9+eo,y+4,1,1);
  X.fillStyle=E.lmag;X.fillRect(x+6+(d==="right"?0:-1),y+6,2,1);
  // Body
  X.fillStyle=bc;X.fillRect(x+2,y+9,10,6);
  // Legs - front paw scratching
  const phase=Math.floor(af/6)%2;
  X.fillStyle=bc;
  if(d==="right"){
    // Front right paw extended with claw marks
    X.fillRect(x+11,y+14+phase,2,4-phase);
    X.fillRect(x+8,y+15-phase,2,3+phase);
    // Claw sparks!
    X.fillStyle=E.yellow;
    if(phase===0){X.fillRect(x+14,y+16,1,1);X.fillRect(x+15,y+14,1,1);}
    else{X.fillRect(x+14,y+15,1,1);X.fillRect(x+13,y+17,1,1);}
  } else {
    X.fillRect(x+1,y+14+phase,2,4-phase);
    X.fillRect(x+4,y+15-phase,2,3+phase);
    X.fillStyle=E.yellow;
    if(phase===0){X.fillRect(x-1,y+16,1,1);X.fillRect(x-2,y+14,1,1);}
    else{X.fillRect(x-1,y+15,1,1);X.fillRect(x,y+17,1,1);}
  }
  // Back legs stable
  X.fillStyle=bc;X.fillRect(x+2,y+15,2,3);X.fillRect(x+5,y+15,2,3);
  if(d==="right"){X.fillRect(x+2,y+15,2,3);X.fillRect(x+5,y+15,2,3);}
  else{X.fillRect(x+8,y+15,2,3);X.fillRect(x+11,y+15,2,3);}
  // Paws
  X.fillStyle=E.white;X.fillRect(x+2,y+17,2,1);X.fillRect(x+5,y+17,2,1);X.fillRect(x+8,y+17,2,1);X.fillRect(x+11,y+17,2,1);
  // Tail excited
  const tw=Math.sin(af*0.5)*3;
  X.fillStyle=bc;
  if(d==="right"){X.fillRect(x-1,y+10,2,2);X.fillRect(x-3,y+7+tw,2,4);}
  else{X.fillRect(x+13,y+10,2,2);X.fillRect(x+15,y+7+tw,2,4);}
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawStretchCat(x,y,af){
  const bc=E.lgray;
  const t=af/60; // 0 to 1
  // Phase 1: front down, butt up. Phase 2: extend fully. Phase 3: back to normal
  const phase = t < 0.4 ? 0 : t < 0.75 ? 1 : 2;
  if(phase===0||phase===1){
    // Front half low, rear high
    const dip = phase===0 ? Math.min(af*0.3,4) : 4;
    // Head low
    X.fillStyle=bc;
    X.fillRect(x-2,y+6+dip,12,5); // head low and forward
    // Ears
    X.fillRect(x-1,y+4+dip,3,2);X.fillRect(x+6,y+4+dip,3,2);
    X.fillStyle=E.lmag;X.fillRect(x,y+4+dip,1,1);X.fillRect(x+7,y+4+dip,1,1);
    // Closed eyes (bliss)
    X.fillStyle=E.black;X.fillRect(x+2,y+8+dip,2,1);X.fillRect(x+6,y+8+dip,2,1);
    // Front paws extended forward
    X.fillStyle=bc;X.fillRect(x-4,y+15,6,2);X.fillRect(x-5,y+16,2,2);
    X.fillStyle=E.white;X.fillRect(x-5,y+17,2,1);
    // Body arched up
    X.fillStyle=bc;
    X.fillRect(x+4,y+4,10,8);
    // Rear end UP
    X.fillRect(x+8,y+2,6,6);
    // Back legs straight
    X.fillRect(x+10,y+8,2,10);X.fillRect(x+13,y+8,2,10);
    X.fillStyle=E.white;X.fillRect(x+10,y+17,2,1);X.fillRect(x+13,y+17,2,1);
    // Tail straight up!
    X.fillStyle=bc;X.fillRect(x+14,y+2,2,2);X.fillRect(x+15,y-1,2,4);
  } else {
    // Returning to normal
    drawNormalCat(x,y,P.dir,0,false);
  }
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawSleepCat(x,y){
  const bc=E.lgray;
  // Curled up ball
  X.fillStyle=bc;
  X.fillRect(x+1,y+8,12,8); // body ball
  X.fillRect(x+3,y+7,8,1);
  X.fillRect(x+2,y+16,10,2);
  // Head tucked
  X.fillRect(x,y+10,4,5);
  // Ears
  X.fillRect(x,y+9,2,2);X.fillRect(x+3,y+9,2,2);
  X.fillStyle=E.lmag;X.fillRect(x+1,y+9,1,1);X.fillRect(x+4,y+9,1,1);
  // Closed eyes
  X.fillStyle=E.black;X.fillRect(x+1,y+12,1,1);
  // Tail wrapped around
  X.fillStyle=bc;X.fillRect(x+12,y+14,3,2);X.fillRect(x+14,y+12,2,3);
  // Z's floating
  const zf=Math.floor(Date.now()/500)%3;
  X.fillStyle=E.white;
  dC("Z",x+6,y+3-zf,E.white);
  if(zf>0)dC("Z",x+10,y+1-zf,E.lgray);
  // Shadow
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawGroomCat(x,y,af){
  const bc=E.lgray;
  const phase=Math.floor(af/10)%3;
  // Sitting, licking paw
  X.fillStyle=bc;
  // Ears
  X.fillRect(x+2,y,3,2);X.fillRect(x+2,y-1,1,1);X.fillRect(x+8,y,3,2);X.fillRect(x+9,y-1,1,1);
  X.fillStyle=E.lmag;X.fillRect(x+3,y,1,1);X.fillRect(x+9,y,1,1);
  // Head
  X.fillStyle=bc;X.fillRect(x+1,y+2,12,7);
  // Closed eyes
  X.fillStyle=E.black;X.fillRect(x+4,y+4,2,1);X.fillRect(x+8,y+4,2,1);
  // Tongue out toward paw
  X.fillStyle=E.lred;X.fillRect(x+6,y+7,2,1);
  // Body
  X.fillStyle=bc;X.fillRect(x+2,y+9,10,6);
  // Paw raised to face
  const pawY = y + 6 + (phase===1?-1:0);
  X.fillStyle=bc;X.fillRect(x+12,pawY,3,3);
  X.fillStyle=E.white;X.fillRect(x+13,pawY+2,2,1);
  // Other legs
  X.fillStyle=bc;X.fillRect(x+2,y+15,2,3);X.fillRect(x+5,y+15,2,3);X.fillRect(x+8,y+15,2,3);
  X.fillStyle=E.white;X.fillRect(x+2,y+17,2,1);X.fillRect(x+5,y+17,2,1);X.fillRect(x+8,y+17,2,1);
  // Tail
  const tw=Math.sin(Date.now()/500)*1;
  X.fillStyle=bc;X.fillRect(x-1,y+12,2,2);X.fillRect(x-3,y+10+tw,2,3);
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawEatCat(x,y,af){
  const bc=E.lgray;
  const bob=Math.floor(af/4)%2;
  // Head bobbing down
  X.fillStyle=bc;
  X.fillRect(x+2,y+1-bob,3,2);X.fillRect(x+8,y+1-bob,3,2);
  X.fillStyle=E.lmag;X.fillRect(x+3,y+1-bob,1,1);X.fillRect(x+9,y+1-bob,1,1);
  X.fillStyle=bc;X.fillRect(x+1,y+3-bob,12,7);
  // Happy closed eyes
  X.fillStyle=E.black;X.fillRect(x+4,y+5-bob,2,1);X.fillRect(x+8,y+5-bob,2,1);
  // Mouth
  X.fillStyle=E.lmag;X.fillRect(x+6,y+8-bob,2,1);
  // Body
  X.fillStyle=bc;X.fillRect(x+2,y+9,10,6);
  // Legs
  X.fillRect(x+2,y+15,2,3);X.fillRect(x+5,y+15,2,3);X.fillRect(x+8,y+15,2,3);X.fillRect(x+11,y+15,2,3);
  X.fillStyle=E.white;X.fillRect(x+2,y+17,2,1);X.fillRect(x+5,y+17,2,1);X.fillRect(x+8,y+17,2,1);X.fillRect(x+11,y+17,2,1);
  // Tail happy wag
  const tw=Math.sin(af*0.4)*2;
  X.fillStyle=bc;X.fillRect(x-1,y+10,2,2);X.fillRect(x-3,y+8+tw,2,3);
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}

function drawMeowCat(x,y,af){
  const bc=E.lgray,d=P.dir;
  const eo=d==="right"?0:2;
  const mouthOpen=Math.floor(af/6)%2;
  // Ears
  X.fillStyle=bc;X.fillRect(x+1+eo,y,3,2);X.fillRect(x+2+eo,y-1,1,1);X.fillRect(x+8+eo,y,3,2);X.fillRect(x+9+eo,y-1,1,1);
  X.fillStyle=E.lmag;X.fillRect(x+2+eo,y,1,1);X.fillRect(x+9+eo,y,1,1);
  // Head
  X.fillStyle=bc;X.fillRect(x+eo,y+2,12,7);X.fillRect(x+1+eo,y+1,10,1);
  // Eyes (wide)
  X.fillStyle=E.yellow;
  if(d==="right"){X.fillRect(x+5,y+4,2,2);X.fillRect(x+9,y+4,2,2);X.fillStyle=E.black;X.fillRect(x+6,y+4,1,2);X.fillRect(x+10,y+4,1,2);}
  else{X.fillRect(x+3,y+4,2,2);X.fillRect(x+7,y+4,2,2);X.fillStyle=E.black;X.fillRect(x+3,y+4,1,2);X.fillRect(x+7,y+4,1,2);}
  // MOUTH - open for meow!
  if(mouthOpen){
    X.fillStyle=E.lred;X.fillRect(x+5+(d==="right"?1:0),y+7,3,2);
    X.fillStyle=E.white;X.fillRect(x+5+(d==="right"?1:0),y+7,1,1); // tooth
  } else {
    X.fillStyle=E.lmag;X.fillRect(x+6+(d==="right"?0:-1),y+7,2,1);
  }
  // Sound waves!
  X.fillStyle=E.yellow;
  const wx=d==="right"?x+14:x-4;
  if(af%6<3){X.fillRect(wx,y+4,1,1);X.fillRect(wx+1,y+3,1,1);X.fillRect(wx+1,y+5,1,1);}
  // Body + legs normal
  X.fillStyle=bc;X.fillRect(x+2,y+9,10,6);
  X.fillStyle=E.dgray;X.fillRect(x+4,y+10,1,4);X.fillRect(x+7,y+10,1,4);X.fillRect(x+10,y+10,1,4);
  X.fillStyle=bc;X.fillRect(x+2,y+15,2,3);X.fillRect(x+5,y+15,2,3);X.fillRect(x+8,y+15,2,3);X.fillRect(x+11,y+15,2,3);
  X.fillStyle=E.white;X.fillRect(x+2,y+17,2,1);X.fillRect(x+5,y+17,2,1);X.fillRect(x+8,y+17,2,1);X.fillRect(x+11,y+17,2,1);
  const tw=Math.sin(Date.now()/300)*1.5;
  X.fillStyle=bc;
  if(d==="right"){X.fillRect(x-1,y+10,2,2);X.fillRect(x-3,y+8+tw,2,3);X.fillRect(x-4,y+6+tw,2,3);}
  else{X.fillRect(x+13,y+10,2,2);X.fillRect(x+15,y+8+tw,2,3);X.fillRect(x+16,y+6+tw,2,3);}
  X.fillStyle="rgba(0,0,0,0.15)";X.fillRect(x,y+18,14,1);
}
