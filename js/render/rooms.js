// ── DRAW: ROOMS (same as before) ──────────────────────────
function drawDining(){
  X.fillStyle=E.cyan;X.fillRect(0,TOP,GW,FLOOR-TOP);
  X.fillStyle=E.blue;for(let y=TOP+6;y<FLOOR-8;y+=12)for(let x=6;x<GW-6;x+=16){X.fillRect(x,y,2,2);X.fillStyle="#006688";X.fillRect(x+8,y+6,2,2);X.fillStyle=E.blue;}
  X.fillStyle=E.brown;X.fillRect(0,FLOOR-6,GW,6);X.fillStyle=E.yellow;X.fillRect(0,FLOOR-7,GW,1);
  X.fillStyle=E.brown;X.fillRect(0,FLOOR,GW,GH-FLOOR);X.fillStyle="#884400";for(let i=0;i<8;i++)X.fillRect(0,FLOOR+i*4,GW,1);X.fillStyle="#773300";for(let x=0;x<GW;x+=32)X.fillRect(x,FLOOR,1,GH-FLOOR);
  // Window (+10px right to clear bedroom doorway) — drawn early so table overlaps it
  X.fillStyle=E.lmag;X.fillRect(18,22,7,62);X.fillRect(66,22,7,62);X.fillStyle=E.mag;X.fillRect(20,22,3,62);X.fillRect(68,22,3,62);X.fillStyle=E.brown;X.fillRect(16,20,60,2);X.fillStyle=E.yellow;X.fillRect(16,20,2,2);X.fillRect(74,20,2,2);
  X.fillStyle=E.white;X.fillRect(26,26,38,54);X.fillStyle=E.lcyan;X.fillRect(28,28,34,50);X.fillStyle=E.white;X.fillRect(32,32,8,4);X.fillRect(48,36,6,3);X.fillRect(44,26,2,54);X.fillRect(26,52,38,2);
  // Chandelier
  X.fillStyle=E.dgray;X.fillRect(158,TOP,1,14);X.fillRect(148,TOP,1,16);X.fillRect(168,TOP,1,16);X.fillStyle=E.brown;X.fillRect(146,26,26,3);X.fillStyle=E.yellow;X.fillRect(148,26,22,2);
  for(let i=0;i<5;i++){const c=147+i*5;X.fillStyle=E.white;X.fillRect(c,22,2,4);X.fillStyle=E.yellow;X.fillRect(c,20,2,2);X.fillStyle=E.lred;X.fillRect(c,19,2,1);}
  if(Math.random()>.85){X.fillStyle=E.yellow;X.fillRect(149,18,2,1);}
  // Table (drawn after window so it overlaps window bottom)
  X.fillStyle=E.brown;X.fillRect(86,96,148,8);X.fillStyle=E.red;X.fillRect(88,98,144,4);X.fillStyle=E.brown;X.fillRect(96,104,5,38);X.fillRect(220,104,5,38);X.fillStyle="#663300";X.fillRect(100,126,122,2);
  X.fillStyle=E.white;X.fillRect(120,94,8,3);X.fillRect(190,94,8,3);X.fillStyle=E.lgray;X.fillRect(121,95,6,1);X.fillRect(191,95,6,1);
  // Tablecloth — draped on table before chase, on floor after
  if(!itemsFound.clothFallen){
    X.fillStyle=E.red;X.fillRect(86,96,148,4);
    X.fillStyle="#CC2222";X.fillRect(86,100,4,42);X.fillRect(230,100,4,42);
    X.fillStyle=E.red;X.fillRect(84,138,6,4);X.fillRect(230,138,6,4);
  } else {
    X.fillStyle=E.red;X.fillRect(90,FLOOR,120,8);X.fillStyle="#CC2222";X.fillRect(92,FLOOR+2,116,4);
  }
  // Serving lid
  if(!itemsFound.clothFallen){
    X.fillStyle=E.lgray;X.fillRect(148,88,26,8);X.fillStyle=E.white;X.fillRect(149,89,24,6);X.fillStyle=E.lgray;X.fillRect(158,85,6,4);X.fillStyle=E.white;X.fillRect(159,86,4,2);
  } else {
    X.fillStyle=E.lgray;X.fillRect(238,FLOOR+2,18,6);X.fillStyle=E.white;X.fillRect(239,FLOOR+3,16,4);
    X.fillStyle="#CC8844";X.fillRect(150,88,22,8);
    X.fillStyle="#AA6622";X.fillRect(152,90,18,5);X.fillStyle="#FFAA44";X.fillRect(154,88,6,3);X.fillRect(162,88,4,3);
    X.fillStyle=E.white;X.fillRect(150,93,4,3);X.fillRect(168,93,4,3);
  }
  // Chairs — drawn LAST so they appear in front of tablecloth drape; left chair at 56 (10px left)
  [56,238].forEach(c=>{X.fillStyle=E.red;X.fillRect(c,82,24,3);X.fillRect(c+2,82,2,28);X.fillRect(c+8,82,2,28);X.fillRect(c+14,82,2,28);X.fillRect(c+20,82,2,28);X.fillStyle=E.brown;X.fillRect(c-1,110,26,3);X.fillRect(c+1,113,3,29);X.fillRect(c+20,113,3,29);});
  // Painting
  X.fillStyle=E.brown;X.fillRect(258,28,50,42);X.fillStyle="#664400";X.fillRect(260,30,46,38);X.fillStyle=E.lblue;X.fillRect(262,32,42,16);X.fillStyle=E.green;X.fillRect(262,48,42,18);X.fillStyle=E.lgreen;X.fillRect(268,48,10,18);X.fillRect(288,44,8,22);X.fillStyle=E.yellow;X.fillRect(296,34,4,4);X.fillRect(258,28,50,1);X.fillRect(258,28,1,42);
  // Food bowl
  X.fillStyle=E.lgray;X.fillRect(278,FLOOR-4,16,4);X.fillStyle=E.dgray;X.fillRect(280,FLOOR-6,12,2);X.fillStyle=E.brown;X.fillRect(282,FLOOR-8,8,2);X.fillRect(276,FLOOR-2,2,1);X.fillRect(296,FLOOR-1,2,1);
  // Doorway east (to kitchen)
  X.fillStyle=E.brown;X.fillRect(GW-10,66,10,FLOOR-66);X.fillStyle="#221100";X.fillRect(GW-8,68,8,FLOOR-70);X.fillStyle=E.yellow;X.fillRect(GW-10,66,1,FLOOR-66);X.fillRect(GW-10,66,10,1);
  // Doorway west (to bedroom)
  X.fillStyle=E.brown;X.fillRect(0,66,10,FLOOR-66);X.fillStyle="#221100";X.fillRect(0,68,8,FLOOR-70);X.fillStyle=E.yellow;X.fillRect(9,66,1,FLOOR-66);X.fillRect(0,66,10,1);
}

function drawKitch(){
  X.fillStyle=E.lcyan;X.fillRect(0,TOP,GW,FLOOR-TOP);
  for(let y=TOP+62;y<FLOOR-4;y+=8)for(let x=55;x<270;x+=8){X.fillStyle=((Math.floor(x/8)+Math.floor(y/8))%2)?"#88DDDD":E.lcyan;X.fillRect(x,y,8,8);}
  X.fillStyle=E.white;X.fillRect(0,FLOOR-4,GW,4);
  for(let y=FLOOR;y<GH;y+=32)for(let x=0;x<GW;x+=32){X.fillStyle="#555";X.fillRect(x,y,32,32);X.fillStyle=((Math.floor(x/32)+Math.floor((y-FLOOR)/32))%2)?"#2A3A4A":"#EEEEEE";X.fillRect(x+1,y+1,30,30);}
  // Fridge — dark grey, retro 1987 style
  X.fillStyle=E.dgray;X.fillRect(10,28,42,114);X.fillStyle="#444";X.fillRect(12,30,38,50);X.fillRect(12,82,38,58);X.fillStyle=E.lgray;X.fillRect(46,50,3,8);X.fillRect(46,106,3,8);dT("COOL",20,34,E.lgray);
  X.fillStyle=E.red;X.fillRect(18,86,4,4);X.fillStyle=E.lgreen;X.fillRect(30,90,4,4);X.fillStyle=E.yellow;X.fillRect(38,84,4,4);
  // Upper cabs
  for(let i=0;i<4;i++){const c=66+i*48;X.fillStyle=E.brown;X.fillRect(c,18,42,38);X.fillStyle="#884400";X.fillRect(c+2,20,38,34);X.fillStyle=E.red;X.fillRect(c+4,22,16,30);X.fillRect(c+22,22,16,30);X.fillStyle=E.yellow;X.fillRect(c+18,35,2,3);X.fillRect(c+36,35,2,3);}
  // Counter + lower cabs
  X.fillStyle=E.yellow;X.fillRect(60,88,206,4);X.fillStyle=E.white;X.fillRect(60,88,206,1);X.fillStyle=E.brown;X.fillRect(60,92,206,50);
  for(let i=0;i<4;i++){const c=66+i*48;X.fillStyle="#884400";X.fillRect(c+2,96,38,18);X.fillStyle=E.red;X.fillRect(c+4,98,16,14);X.fillRect(c+22,98,16,14);X.fillStyle=E.yellow;X.fillRect(c+18,103,2,3);X.fillRect(c+36,103,2,3);X.fillStyle="#884400";X.fillRect(c+2,118,38,20);X.fillStyle=E.red;X.fillRect(c+4,120,34,16);X.fillStyle=E.yellow;X.fillRect(c+19,127,4,2);}
  // Sink
  X.fillStyle=E.lgray;X.fillRect(140,89,32,3);X.fillStyle=E.dgray;X.fillRect(142,86,28,3);X.fillStyle=E.lgray;X.fillRect(155,76,4,10);X.fillStyle=E.dgray;X.fillRect(153,74,8,3);X.fillRect(158,74,3,6);
  if(Math.sin(Date.now()/400)>.5){X.fillStyle=E.lblue;X.fillRect(159,80,1,3);}
  // Window
  X.fillStyle=E.white;X.fillRect(130,60,52,26);X.fillStyle=E.lblue;X.fillRect(132,62,48,10);X.fillStyle=E.lgreen;X.fillRect(132,72,48,12);X.fillStyle=E.brown;X.fillRect(148,66,3,2);X.fillRect(146,65,2,1);X.fillRect(151,65,2,1);X.fillStyle=E.white;X.fillRect(155,62,2,22);
  // Stove
  X.fillStyle=E.dgray;X.fillRect(272,86,42,56);X.fillStyle=E.black;X.fillRect(275,90,36,18);X.fillStyle=E.lgray;X.fillRect(278,116,30,22);X.fillStyle="#333";X.fillRect(280,118,26,18);X.fillStyle=E.lgray;X.fillRect(278,86,12,3);X.fillRect(296,86,12,3);
  X.fillStyle=E.lblue;X.fillRect(282,89,6,4);X.fillStyle=E.lcyan;X.fillRect(283,90,4,2);X.fillStyle=E.yellow;X.fillRect(284,91,2,1);
  X.fillStyle=E.white;X.fillRect(275,110,3,3);X.fillRect(281,110,3,3);X.fillRect(293,110,3,3);X.fillRect(299,110,3,3);
  X.fillStyle=E.dgray;X.fillRect(279,82,10,5);X.fillStyle=E.lgray;X.fillRect(280,78,8,4);
  X.fillStyle=E.white;const st=Date.now()/200;if(Math.sin(st)>0)X.fillRect(282,74+Math.sin(st)*2,2,2);if(Math.sin(st+1)>0)X.fillRect(286,72+Math.sin(st+2)*2,2,2);
  // Water bowl
  X.fillStyle=E.lgray;X.fillRect(53,FLOOR-4,16,4);X.fillRect(55,FLOOR-6,12,2);X.fillStyle=E.lblue;X.fillRect(57,FLOOR-8,8,2);
  // Dog toy basket — lower right corner
  X.fillStyle="#AA8855";X.fillRect(270,FLOOR+8,18,10);
  X.fillStyle="#996644";X.fillRect(270,FLOOR+8,18,2);
  for(let bx=271;bx<287;bx+=3){X.fillStyle="#884433";X.fillRect(bx,FLOOR+10,1,6);}
  if(!itemsFound.toyTaken){
    X.fillStyle=E.red;X.fillRect(274,FLOOR+3,10,6);
    X.fillStyle="#FF4444";X.fillRect(275,FLOOR+4,8,4);
    X.fillStyle=E.white;X.fillRect(277,FLOOR+3,3,2);
  }
  // Trash barrel x=215 — blocks lower cabs, upright or knocked over after chase
  if(!itemsFound.chaseTriggered){
    X.fillStyle=E.dgray;X.fillRect(215,FLOOR-22,28,22);
    X.fillStyle="#333";X.fillRect(217,FLOOR-20,24,18);
    X.fillStyle=E.lgray;X.fillRect(214,FLOOR-24,30,4);
    X.fillStyle="#555";X.fillRect(215,FLOOR-18,28,2);X.fillRect(215,FLOOR-12,28,2);
    X.fillStyle=E.lgray;X.fillRect(214,FLOOR-26,18,4);
    X.fillStyle="#AA6622";X.fillRect(223,FLOOR-28,8,6);
  } else {
    X.fillStyle=E.dgray;X.fillRect(210,FLOOR-4,32,14);
    X.fillStyle="#333";X.fillRect(212,FLOOR-2,28,10);
    X.fillStyle="#555";X.fillRect(210,FLOOR,32,2);
    X.fillStyle="#AA6622";X.fillRect(196,FLOOR+2,14,4);X.fillRect(244,FLOOR+4,12,3);
    X.fillStyle="#CC8844";X.fillRect(202,FLOOR+7,10,3);
    X.fillStyle="#888";X.fillRect(190,FLOOR+4,6,2);X.fillRect(250,FLOOR+2,8,2);
    X.fillStyle="#663300";X.fillRect(198,FLOOR+11,16,2);X.fillRect(240,FLOOR+8,10,2);
  }
  // Trash-dive: cat legs sticking out of barrel
  if(itemsFound.trashDive){
    // Barrel still upright with cat inside
    X.fillStyle=E.dgray;X.fillRect(215,FLOOR-22,28,22);
    X.fillStyle="#333";X.fillRect(217,FLOOR-20,24,18);
    X.fillStyle=E.lgray;X.fillRect(214,FLOOR-24,30,4);
    X.fillStyle="#555";X.fillRect(215,FLOOR-18,28,2);X.fillRect(215,FLOOR-12,28,2);
    // Cat legs/tail sticking up out of barrel top
    X.fillStyle=E.lgray;X.fillRect(222,FLOOR-34,5,14);X.fillRect(231,FLOOR-30,5,12);
    X.fillStyle=E.dgray;X.fillRect(222,FLOOR-36,5,4);X.fillRect(231,FLOOR-32,5,4);
    // Tail curled over rim
    X.fillStyle=E.lgray;X.fillRect(237,FLOOR-28,6,3);X.fillRect(241,FLOOR-26,4,5);
    X.fillStyle=E.dgray;X.fillRect(238,FLOOR-28,4,2);
    // Coffee ground splatter
    X.fillStyle="#552200";X.fillRect(208,FLOOR-2,5,2);X.fillRect(244,FLOOR-4,6,2);X.fillRect(212,FLOOR+4,4,2);
  }
  // Doorway
  X.fillStyle=E.brown;X.fillRect(0,66,8,FLOOR-66);X.fillStyle="#221100";X.fillRect(0,68,6,FLOOR-70);X.fillStyle=E.yellow;X.fillRect(7,66,1,FLOOR-66);X.fillRect(0,66,8,1);
}

function drawBedroom(){
  // Walls - warm mauve
  X.fillStyle="#994477";X.fillRect(0,TOP,GW,FLOOR-TOP);
  // Wallpaper - tiny diamond pattern
  for(let wy=TOP+5;wy<FLOOR-10;wy+=10)for(let wx=4;wx<GW-4;wx+=10){X.fillStyle="#AA5588";X.fillRect(wx+4,wy,2,1);X.fillRect(wx+3,wy+1,4,1);X.fillRect(wx+4,wy+2,2,1);}
  // Floor - same hardwood as dining
  X.fillStyle=E.brown;X.fillRect(0,FLOOR-6,GW,6);X.fillStyle=E.yellow;X.fillRect(0,FLOOR-7,GW,1);
  X.fillStyle=E.brown;X.fillRect(0,FLOOR,GW,GH-FLOOR);X.fillStyle="#884400";for(let i=0;i<8;i++)X.fillRect(0,FLOOR+i*4,GW,1);X.fillStyle="#773300";for(let x=0;x<GW;x+=32)X.fillRect(x,FLOOR,1,GH-FLOOR);
  // Rug - on the floor surface (y > FLOOR=142, not on the wall!)
  X.fillStyle="#AA0044";X.fillRect(76,FLOOR+14,170,30);X.fillStyle="#CC2255";X.fillRect(78,FLOOR+16,166,24);
  for(let rx=80;rx<244;rx+=8){X.fillStyle="#AA0044";X.fillRect(rx,FLOOR+16,4,3);X.fillRect(rx,FLOOR+38,4,3);}
  // Window - left side (above bed)
  X.fillStyle=E.lmag;X.fillRect(8,22,5,50);X.fillRect(52,22,5,50);X.fillStyle=E.mag;X.fillRect(9,22,3,50);X.fillRect(53,22,3,50);X.fillStyle=E.brown;X.fillRect(6,20,54,2);
  X.fillStyle=E.white;X.fillRect(14,24,36,46);X.fillStyle="#FFEEBB";X.fillRect(15,25,34,44); // warm daylight
  X.fillStyle=E.white;X.fillRect(32,24,2,46);X.fillRect(14,46,36,2); // cross
  // Bed frame - x=8–86, legs reach to floor
  X.fillStyle=E.brown;X.fillRect(8,70,78,6); // headboard rail
  X.fillStyle="#884400";X.fillRect(8,70,6,72);X.fillRect(80,70,6,72); // posts to floor
  X.fillStyle=E.brown;X.fillRect(8,118,78,4); // footboard rail
  X.fillStyle="#663300";X.fillRect(10,122,6,20);X.fillRect(78,122,6,20); // front legs
  // Mattress
  X.fillStyle=E.white;X.fillRect(14,76,66,44);
  // Pillows — two side by side
  X.fillStyle=E.lgray;X.fillRect(16,78,28,10);X.fillStyle=E.white;X.fillRect(17,79,26,8);
  X.fillStyle=E.lgray;X.fillRect(46,78,28,10);X.fillStyle=E.white;X.fillRect(47,79,26,8);
  // Blanket - orange/gold
  X.fillStyle="#FFAA33";X.fillRect(14,88,66,30);X.fillStyle="#FF8811";X.fillRect(14,88,66,3);
  X.fillStyle="#FFCC55";X.fillRect(14,91,66,2);
  X.fillStyle="#DD8822";X.fillRect(28,88,2,30);X.fillRect(48,88,2,30);X.fillRect(68,88,2,22);
  // Dog on bed — sleeping normally, alert when chase squeak plays
  if(!itemsFound.chaseTriggered){
    if(anim.type==="alert") drawAlertDog(18,84);
    else drawSleepingDog(18,84);
  }
  // Mirror first — behind dresser and cat
  X.fillStyle=E.brown;X.fillRect(234,28,42,58);
  X.fillStyle="#4499AA";X.fillRect(236,30,38,54);
  X.fillStyle="#AACCCC";X.fillRect(238,32,34,50);
  X.fillStyle=E.brown;X.fillRect(234,28,42,2);X.fillRect(234,84,42,2);X.fillRect(234,28,2,58);X.fillRect(274,28,2,58);
  // Dresser
  X.fillStyle=E.brown;X.fillRect(230,88,50,54);            // outer shell
  X.fillStyle=E.brown;X.fillRect(230,88,2,54);X.fillRect(278,88,2,54); // side rails
  X.fillStyle=E.brown;X.fillRect(230,88,50,4);             // top rail
  if(P.layer==="dresser"){
    X.fillStyle="#221100";X.fillRect(232,92,46,12);         // void behind cat
  } else {
    X.fillStyle="#221100";X.fillRect(232,92,46,3);          // ajar gap
    X.fillStyle="#884400";X.fillRect(232,95,46,9);          // top drawer face
    X.fillStyle=E.yellow;X.fillRect(253,99,4,3);            // top knob
  }
  X.fillStyle=E.brown;X.fillRect(230,104,50,4);             // divider
  X.fillStyle="#884400";X.fillRect(232,108,46,11);          // mid face
  X.fillStyle=E.yellow;X.fillRect(253,112,4,3);             // mid knob
  X.fillStyle=E.brown;X.fillRect(230,119,50,3);             // divider
  X.fillStyle="#884400";X.fillRect(232,122,46,20);          // bottom face
  X.fillStyle=E.yellow;X.fillRect(253,129,4,3);             // bottom knob
  // Closet door — keystoned shape, hinged left
  // TL(113,39) TR(153,34) BR(153,144) BL(113,142)
  // Top slopes UP 5px L→R. Bottom slopes DOWN 2px L→R. Left fills wall to floor.

  // Frame — flat, in wall plane
  X.fillStyle=E.brown;X.fillRect(110,37,50,FLOOR-37);
  X.fillStyle=E.yellow;X.fillRect(110,37,50,1);
  X.fillStyle=E.yellow;X.fillRect(110,37,1,FLOOR-37);
  X.fillStyle=E.yellow;X.fillRect(159,37,1,FLOOR-37);

  // Darkness behind door
  X.fillStyle="#0A0A14";X.fillRect(112,38,46,FLOOR-38);

  // Door face
  X.fillStyle="#7A4010";
  X.beginPath();X.moveTo(113,39);X.lineTo(153,34);X.lineTo(153,141);X.lineTo(113,140);X.closePath();X.fill();

  // Top edge highlight
  X.fillStyle="#996622";
  X.beginPath();X.moveTo(113,39);X.lineTo(153,34);X.lineTo(153,35);X.lineTo(113,40);X.closePath();X.fill();

  // Door thickness edge — top=34 bot=141
  X.fillStyle="#3D1F05";
  X.beginPath();X.moveTo(153,34);X.lineTo(156,34);X.lineTo(156,141);X.lineTo(153,141);X.closePath();X.fill();

  // Doorknob — moved 2px left
  X.fillStyle="#CCAA00";X.fillRect(145,91,6,6);
  X.fillStyle="#FFDD44";X.fillRect(146,92,4,4);
  X.fillStyle="#AA8800";X.fillRect(145,97,6,2);

  // Photo of Max in the garden — x=181–218 (38px), y=52–84 (32px)
  // Frame
  X.fillStyle="#884400";X.fillRect(181,52,38,32);
  X.fillStyle="#FFCC88";X.fillRect(182,53,1,30);X.fillRect(182,53,36,1); // highlight
  // Interior: x=183–217 (35px), y=54–82 (28px)
  // Sky — upper 10px
  X.fillStyle=E.lblue;X.fillRect(183,54,35,10);
  // Sun
  X.fillStyle=E.yellow;X.fillRect(211,56,3,3);
  // Fluffy clouds
  X.fillStyle=E.white;X.fillRect(185,56,7,3);X.fillRect(184,57,9,2);
  X.fillStyle=E.white;X.fillRect(195,55,5,3);X.fillRect(194,56,7,2);
  // Grass ground — lower 18px
  X.fillStyle="#228822";X.fillRect(183,64,35,18);
  // Lighter grass surface strip
  X.fillStyle=E.lgreen;X.fillRect(183,64,35,2);
  // Some grass blades
  X.fillStyle="#33AA33";X.fillRect(184,62,1,3);X.fillRect(188,63,1,2);X.fillRect(214,62,1,3);X.fillRect(210,63,1,2);
  // Max — sitting centered around x=198, on the grass at y=64
  // Haunches / body sitting
  X.fillStyle="#CC8833";X.fillRect(193,66,16,16);
  X.fillStyle="#FFAA44";X.fillRect(195,68,12,13);
  // Front paws
  X.fillStyle="#CC8833";X.fillRect(194,78,4,4);X.fillRect(205,78,4,4);
  X.fillStyle="#FFAA44";X.fillRect(195,79,3,3);X.fillRect(206,79,3,3);
  // Head
  X.fillStyle="#CC8833";X.fillRect(194,57,14,11);X.fillRect(193,58,16,9);
  X.fillStyle="#FFAA44";X.fillRect(195,58,12,9);
  // Floppy ears hanging down sides
  X.fillStyle="#AA5500";X.fillRect(192,57,3,12);X.fillRect(207,57,3,12);
  // Eyes — bright and happy
  X.fillStyle=E.black;X.fillRect(196,60,2,2);X.fillRect(204,60,2,2);
  X.fillStyle=E.white;X.fillRect(196,60,1,1);X.fillRect(204,60,1,1);
  // Nose
  X.fillStyle=E.black;X.fillRect(198,64,6,2);X.fillStyle="#CC6644";X.fillRect(199,64,4,1);
  // Big lolling tongue
  X.fillStyle=E.lred;X.fillRect(198,66,6,4);X.fillRect(197,67,8,3);
  X.fillStyle="#FF7777";X.fillRect(199,66,4,2);
  // Tail curled up behind — barely visible at right
  X.fillStyle="#CC8833";X.fillRect(209,70,3,6);X.fillRect(210,66,3,5);X.fillRect(211,64,2,3);
  // Doorway east (to dining)
  X.fillStyle=E.brown;X.fillRect(GW-10,66,10,FLOOR-66);X.fillStyle="#221100";X.fillRect(GW-8,68,8,FLOOR-70);X.fillStyle=E.yellow;X.fillRect(GW-10,66,1,FLOOR-66);X.fillRect(GW-10,66,10,1);
}
// drawDresserFg — only called when cat is ON dresser layer
// Draws top drawer face+knob over the cat
function drawDresserFg(){
  X.fillStyle="#884400";X.fillRect(232,95,46,9);   // top drawer face over cat
  X.fillStyle=E.yellow;X.fillRect(253,99,4,3);     // knob
}
