// ── DRAW: DOG ─────────────────────────────────────────────
function drawSleepingDog(x,y){
  const bc="#AA6622",lc="#CC8833",dc="#884400";
  // Body - loaf shape
  X.fillStyle=bc;X.fillRect(x,y+2,42,10);X.fillRect(x+2,y,38,4);
  // Head - left end, resting down
  X.fillStyle=lc;X.fillRect(x-8,y+4,12,8);X.fillRect(x-6,y+2,10,4);
  // Floppy ears
  X.fillStyle=dc;X.fillRect(x-10,y+4,4,10);X.fillRect(x-4,y+2,4,4);
  // Closed eyes - just a line
  X.fillStyle=E.black;X.fillRect(x-5,y+6,5,1);
  // Nose
  X.fillStyle=E.black;X.fillRect(x-8,y+8,4,3);X.fillStyle=lc;X.fillRect(x-7,y+8,2,1);
  // Tail curled at right end
  X.fillStyle=bc;X.fillRect(x+40,y,4,4);X.fillRect(x+42,y+2,4,6);X.fillRect(x+40,y+6,4,4);
  // Paws peeking out front
  X.fillStyle=lc;X.fillRect(x+6,y+11,8,4);X.fillRect(x+20,y+11,8,4);
  // Drool
  X.fillStyle=E.lblue;X.fillRect(x-9,y+11,2,3);X.fillRect(x-9,y+13,1,2);
  // Animated ZZZs
  const t=Math.floor(Date.now()/700)%3;
  if(t>=0)dT("Z",x+4,y-8,E.white);
  if(t>=1)dT("Z",x+10,y-14,E.lgray);
  if(t>=2)dT("Z",x+16,y-20,E.dgray);
}

// Max alert — same scale as sleeping, head lifted a few px, eyes open, mouth open, tail wagging
function drawAlertDog(x,y){
  const bc="#AA6622",lc="#CC8833",dc="#884400";
  // Body — same as sleeping
  X.fillStyle=bc;X.fillRect(x,y+2,42,10);X.fillRect(x+2,y,38,4);
  // Paws
  X.fillStyle=lc;X.fillRect(x+6,y+11,8,4);X.fillRect(x+20,y+11,8,4);
  // Head — lifted 6px above sleeping position (was y+4, now y-2)
  X.fillStyle=lc;X.fillRect(x-8,y-2,12,8);X.fillRect(x-6,y-4,10,4);
  // Ears
  X.fillStyle=dc;X.fillRect(x-10,y-2,4,8);X.fillRect(x-4,y-4,4,4);
  // Eyes — open (two dots with white glints)
  X.fillStyle=E.black;X.fillRect(x-6,y-1,2,2);X.fillRect(x-2,y-1,2,2);
  X.fillStyle=E.white;X.fillRect(x-6,y-1,1,1);X.fillRect(x-2,y-1,1,1);
  // Nose
  X.fillStyle=E.black;X.fillRect(x-8,y+2,4,2);X.fillStyle=lc;X.fillRect(x-7,y+2,2,1);
  // Open mouth + tongue (small)
  X.fillStyle=E.black;X.fillRect(x-7,y+4,6,2);
  X.fillStyle=E.lred;X.fillRect(x-6,y+4,4,2);
  // Tail wagging
  const wag=Math.round(Math.sin(Date.now()/80)*4);
  X.fillStyle=bc;
  X.fillRect(x+40,y+wag,4,4);X.fillRect(x+42,y-2+Math.round(wag*0.6),4,5);X.fillRect(x+44,y-5+Math.round(wag*0.3),4,5);
  // ! above head — bright yellow, drawn last so always on top
  X.fillStyle="#FF00FF";X.fillRect(x-1,y-22,2,7);X.fillRect(x-1,y-13,2,2);
}
