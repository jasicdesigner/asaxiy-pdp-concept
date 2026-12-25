// Asaxiy UI Icons · canonical source for the store, preview and vector exports.
// See README.md before changing geometry. Only use trusted paths and class names.
const AsaxiyIcons = (() => {
  'use strict';
  const metrics = Object.freeze({
    grid: 24, stroke: 1.8, smallStroke: 1.95,
    ink: '#172234', brand: '#006BFF', tile: '#EAF3FF'
  });
  // Asaxiy UI • 24-unit grid. Live, rounded outlines; compound solid paths use evenodd.
  const ring = (x,y,r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
  const boxPath = (x,y,w,h,r) => `M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r} ${-r} ${r}h${2*r-w}q${-r} 0 ${-r} ${-r}v${2*r-h}q0 ${-r} ${r} ${-r}Z`;
  const lens = ring(10.45,10.45,7.65)+'M16.05 16.05l5.05 5.05';
  const gridTiles = boxPath(3,3,7,7,2.25)+boxPath(14,3,7,7,2.25)+boxPath(3,14,7,7,2.25)+boxPath(14,14,7,7,2.25);
  const cardFace = boxPath(2.2,4.5,19.6,15,3.4);
  const pinOuter = 'M12 21.6C10.6 21.6 4.3 14.2 4.3 9.9a7.7 7.7 0 1 1 15.4 0c0 4.3-6.3 11.7-7.7 11.7Z';
  const shieldOuter = 'M12 2.2 20.3 5v5.8c0 5.4-3.7 8.9-8.3 11-4.6-2.1-8.3-5.6-8.3-11V5Z';
  const handset = 'M6.3 2.7c.9-.4 1.8-.1 2.2.8l1.6 3.8c.3.8.2 1.5-.5 2.1L8 10.8a14.1 14.1 0 0 0 5.2 5.2l1.4-1.6c.6-.7 1.3-.8 2.1-.5l3.8 1.6c.9.4 1.2 1.3.8 2.2-1.2 2.7-2.9 4.4-6.4 3.2A20.4 20.4 0 0 1 3.1 9.1C1.9 5.6 3.6 3.9 6.3 2.7Z';
  const ICONS = {
    // Wayfinding & controls
    menu:'M3 5.4h18M3 12h13.5M3 18.6h18',
    search:lens, zoomIn:lens+'M7.3 10.45h6.3m-3.15-3.15v6.3', zoomOut:lens+'M7.3 10.45h6.3',
    home:'M3 10.6q0-1.6 1.3-2.65l6-4.8q1.7-1.3 3.4 0l6 4.8q1.3 1.05 1.3 2.65v7.2q0 3.2-3.2 3.2h-3v-5a2.8 2.8 0 0 0-5.6 0v5h-3Q3 21 3 17.8Z',
    grid:gridTiles, list:'M3 5.5h1M8 5.5h13M3 12h1M8 12h13M3 18.5h1M8 18.5h13',
    user:ring(12,7.15,4.45)+'M3.8 21.3a8.2 7.2 0 0 1 16.4 0',
    globe:ring(12,12,9.5)+'M2.5 12h19M12 2.5c-5.6 4-5.6 15 0 19 5.6-4 5.6-15 0-19Z',
    chevronDown:'M5.7 9 12 15.3 18.3 9', chevronUp:'M5.7 15 12 8.7 18.3 15',
    chevronLeft:'M15 5.7 8.7 12l6.3 6.3', chevronRight:'M9 5.7l6.3 6.3L9 18.3',
    arrowRight:'M3 12h17.5m-7-7 7 7-7 7', arrowLeft:'M21 12H3.5m7-7-7 7 7 7',
    arrowUpDown:'M7.5 19.5v-15m0 0L4 8m3.5-3.5L11 8M16.5 4.5v15m0 0L13 16m3.5 3.5L20 16',
    moreHorizontal:ring(5.2,12,1.15)+ring(12,12,1.15)+ring(18.8,12,1.15),
    logOut:'M10.2 3.5H6q-2.8 0-2.8 2.8v11.4q0 2.8 2.8 2.8h4.2M9.5 12h11.1m-4.4-4.4L20.6 12l-4.4 4.4',
    plus:'M4.5 12h15M12 4.5v15', plusCircle:ring(12,12,9.2)+'M8.2 12h7.6M12 8.2v7.6', minus:'M4.5 12h15', x:'M5.5 5.5l13 13m0-13-13 13',
    check:'M3.6 12.3 9 17.7 20.4 6.3',
    info:ring(12,12,9.5)+'M12 11v5.6M12 7.4v.2',
    rotateCcw:'M3.2 4.4v5.1h5.1M3.3 9.3a9.1 9.1 0 1 1 .5 6.8',
    history:'M3 4.5v5h5M3.2 9.2a9.2 9.2 0 1 1 .3 6.6M12 7v5l3.5 2',
    // Commerce
    basket:'M1.6 9.3h20.8M6.2 9.3l2.3-5.1M17.8 9.3l-2.3-5.1M3.3 9.3l2.1 9.1q.6 2.7 3.3 2.7h6.6q2.7 0 3.3-2.7l2.1-9.1M9.4 13.4v4M14.6 13.4v4',
    cart:'M1.8 3.5h1.7q1.3 0 1.6 1.45L7 14q.4 2 2.6 2h7.9q1.9 0 2.4-1.8l1.65-6.1q.35-1.4-1.2-1.4H5.5M10 10.7h5.5'+ring(9.1,20.2,1.05)+ring(18.15,20.2,1.05),
    heart:'M12 21C10.6 21 2.2 14.6 2.2 8.65A5.55 5.55 0 0 1 12 5a5.55 5.55 0 0 1 9.8 3.65C21.8 14.6 13.4 21 12 21Z',
    compare:boxPath(2.6,12.5,4.2,8,1.6)+boxPath(9.9,3.5,4.2,17,1.6)+boxPath(17.2,8.5,4.2,12,1.6),
    scale:'M12 2.3v18.5m-4.5 0h9M4.9 6.1l14.2-1.2M4.9 6.1l-3.2 7.5a3.2 3.2 0 0 0 6.4 0ZM19.1 4.9l-3.2 7.5a3.2 3.2 0 0 0 6.4 0ZM1.7 13.6h6.4m7.8-1.2h6.4',
    package:'M10.9 2.65q1.1-.55 2.2 0l7 3.55q1 .5 1 1.7v8.25q0 1.15-1.1 1.7l-7 3.55q-1 .5-2 0l-7-3.55q-1.1-.55-1.1-1.7V7.9q0-1.2 1-1.7ZM3.4 6.9l8.6 4.4 8.6-4.4M12 11.3v10M7.6 4.5l8.9 4.55v3.4',
    boxSearch:'M11 20.8l-6.6-3.35q-1.1-.55-1.1-1.7V7.8q0-1.2 1-1.7l6.6-3.35q1.1-.55 2.2 0l6.6 3.35q1 .5 1 1.7v3.2M3.6 6.8L12 11l8.4-4.2M12 11v9.5'+ring(16.6,16.6,3.5)+'M19.2 19.2L21.6 21.6',
    truck:'M2 16.5V6.5q0-2 2-2h10v12.9H8.5M14 8h3.7l4 5v4.4h-1.5m-4.8 0H14M3 8.5h5'+ring(6.1,17.4,2.4)+ring(17.8,17.4,2.4),
    truckPin:'M2 16.8V8.5q0-2 2-2h2.2M14 9.5h3.7l4 4.8v4.1h-1.5m-4.8 0H8.5M14 12.2v6.2M10 12.6C9.1 12.6 5.6 8.5 5.6 6.1a4.4 4.4 0 1 1 8.8 0c0 2.4-3.5 6.5-4.4 6.5Z'+ring(10,6.1,1.4)+ring(6.1,18.4,2.3)+ring(17.8,18.4,2.3),
    shieldCheck:shieldOuter+'M8.3 11.6l2.5 2.5 5-5',
    creditCard:cardFace+'M2.4 9.3h19.2M6.1 15h4.2',
    cardCalendar:boxPath(2.5,5.5,14.5,15.5,2.8)+'M6.6 3.3v4m6.3-4v4M2.5 10.5h14.5M6.5 14.3h.2m3.1 0h.2m-3.5 3.3h.2'+boxPath(12.2,11.5,9.3,7.2,2)+'M12.4 14.4h8.9',
    wallet:'M19.5 8V6.7Q19.5 4 16.8 4H6Q2.5 4 2.5 7.5v9Q2.5 20 6 20h10.8q2.7 0 2.7-2.7V16M3 6.8h15'+boxPath(13,10,8.6,6,2.7)+'M16.4 13h.1',
    receipt:'M4.5 21.5v-19l2.5 1.4 2.5-1.4L12 3.9l2.5-1.4L17 3.9l2.5-1.4v19L17 20l-2.5 1.5L12 20l-2.5 1.5L7 20ZM8.5 8h7m-7 4h4m-4 4h7',
    calendar:boxPath(3,4.5,18,16.5,3)+'M7.8 2.3v4.4m8.4-4.4v4.4M3 10h18M8 14h.1m3.9 0h.1m3.9 0h.1M8 17.4h.1m3.9 0h.1',
    coins:ring(15.7,15.3,5.8)+'M12 4.2c-5.7-3-10 1.1-10 4.3v6.4q0 3 5.1 3.6M2 8.2q1 2.4 5.7 2.4M2 12q1.3 2 4.7 2M15.7 13v4.6',
    percent:'M4.5 19.5l15-15'+ring(6.4,6.4,2.9)+ring(17.6,17.6,2.9),
    badgePercent:'M21.83 12C21.83 13.29 20.25 14.22 19.83 15.24C19.4 16.27 19.86 18.04 18.95 18.95C18.04 19.86 16.27 19.4 15.24 19.83C14.22 20.25 13.29 21.83 12 21.83C10.71 21.83 9.78 20.25 8.76 19.83C7.73 19.4 5.96 19.86 5.05 18.95C4.14 18.04 4.6 16.27 4.17 15.24C3.75 14.22 2.17 13.29 2.17 12C2.17 10.71 3.75 9.78 4.17 8.76C4.6 7.73 4.14 5.96 5.05 5.05C5.96 4.14 7.73 4.6 8.76 4.17C9.78 3.75 10.71 2.17 12 2.17C13.29 2.17 14.22 3.75 15.24 4.17C16.27 4.6 18.04 4.14 18.95 5.05C19.86 5.96 19.4 7.73 19.83 8.76C20.25 9.78 21.83 10.71 21.83 12ZM8.9 15.1l6.2-6.2M9.2 9.2h.1M14.8 14.8h.1',
    tagPercent:'M3 5q0-2 2-2h7.5l8.3 8.3a2.2 2.2 0 0 1 0 3.1l-6.4 6.4a2.2 2.2 0 0 1-3.1 0L3 12.5ZM7 7h.1M9.2 14.3l7-2.4M11 10h.25M14 16.2h.25',
    ticket:'M4.8 4.8h14.4q2.6 0 2.6 2.6v2.2a2.4 2.4 0 0 0 0 4.8v2.2q0 2.6-2.6 2.6H4.8q-2.6 0-2.6-2.6v-2.2a2.4 2.4 0 0 0 0-4.8V7.4q0-2.6 2.6-2.6ZM14.5 8.2v1.8m0 4v1.8',
    gift:boxPath(2.5,8,19,4.8,1.4)+'M4.1 13v5.5q0 2.5 2.5 2.5h10.8q2.5 0 2.5-2.5V13M12 21V8C12 .5 4.2 1.6 6 6q.8 2 6 2c0-7.5 7.8-6.4 6-2q-.8 2-6 2',
    mapPin:pinOuter+ring(12,9.9,2.85),
    store:'M4 12.5v6Q4 21 6.5 21H17.5Q20 21 20 18.5v-6M2 9l2.2-5q.45-1 1.8-1h12q1.35 0 1.8 1L22 9a3.33 3.33 0 0 1-6.66 0 3.34 3.34 0 0 1-6.68 0A3.33 3.33 0 0 1 2 9ZM9.5 21v-5.7h5V21',
    gem:'M2 9 6.4 3.8h11.2L22 9 12 21ZM2 9h20M10 4 8 9l4 12 4-12-2-5',
    plusStar:ring(12,12,9.5)+'M12 6.5Q13.1 10.9 17.5 12Q13.1 13.1 12 17.5Q10.9 13.1 6.5 12Q10.9 10.9 12 6.5Z',
    zap:'M14.5 2 4.2 13.5h6.4L9.5 22l10.3-11.5h-6.4Z',
    // Communication, feedback and media
    share:ring(5,12,2.85)+ring(18.6,5.1,2.85)+ring(18.6,18.9,2.85)+'M7.6 10.7l8.4-4.3M7.6 13.3l8.4 4.3',
    copy:boxPath(8.2,8.2,13,13,2.8)+'M4.8 15.2q-2 0-2-2.5V5.6q0-2.8 2.8-2.8h7.1q2.5 0 2.5 2',
    trash:'M3.2 6h17.6m-15.4 0 .9 13q.2 2.3 2.6 2.3h6.2q2.4 0 2.6-2.3l.9-13M9 6V4q0-1.5 1.5-1.5h3Q15 2.5 15 4v2m-5 4 .35 7m3.65-7-.35 7',
    phone:handset, mail:cardFace+'M3.1 6.3l7.2 5.55q1.7 1.3 3.4 0l7.2-5.55',
    send:'M3.4 10.4 20 3q1.6-.7.95 1.1l-6.3 16.05q-.6 1.5-1.4.05l-3.05-6.4-6.8-2q-1.7-.55 0-1.4ZM10.2 13.8l5-5',
    messageSquare:'M8 19.8 2.6 21l1.5-5A9.4 9 0 0 1 12 2.9a9.6 8.9 0 1 1-4 16.9ZM8 11.8h.15m3.8 0h.15m3.8 0h.15',
    bell:'M5.4 10a6.6 6.6 0 0 1 13.2 0c0 3.4 2 4.4 2 6q0 1.8-2.6 1.8H6Q3.4 17.8 3.4 16c0-1.6 2-2.6 2-6M12 3.4V2m-2.3 18.5q2.3 2.4 4.6 0',
    thumbUp:boxPath(2.3,10,5,11,1.45)+'M7.3 11 12 3q.6-1 1.7-.5 2.2 1.1 1.3 4.2l-.8 2.6h5q3 0 2.3 3l-1.7 6.4q-.6 2.3-3 2.3h-5.2q-1.6 0-4.3-1.6',
    star:'M11.1 3a1 1 0 0 1 1.8 0l2.55 5.2 5.65.85a1 1 0 0 1 .55 1.7l-4.1 4.05.96 5.55a1 1 0 0 1-1.46 1.04L12 18.7l-5.05 2.69a1 1 0 0 1-1.46-1.04l.96-5.55-4.1-4.05a1 1 0 0 1 .55-1.7l5.65-.85Z',
    sparkles:'M10.2 4.1Q11.5 11.8 18 13q-6.5 1.2-7.8 8.7Q8.9 14.2 2.4 13q6.5-1.2 7.8-8.9ZM18.4 2v6.2m-3.1-3.1h6.2',
    eye:'M2 12q3.6-7.1 10-7.1T22 12q-3.6 7.1-10 7.1T2 12Z'+ring(12,12,3.15),
    book:'M12 6Q8.6 3.3 2.5 4.3v15q5.8-1.2 9.5 1.1 3.7-2.3 9.5-1.1v-15Q15.4 3.3 12 6Zm0 0v14.4',
    library:'M3 3v18M7 6v15m4-17v17m4.2-16.5L21 21',
    bookmark:'M5.1 5.6q0-3 3-3h7.8q3 0 3 3v15.8L12 17l-6.9 4.4Z',
    headphones:'M3 15.4V12a9 9 0 0 1 18 0v3.4'+boxPath(3,12,5.3,8.7,2.4)+boxPath(15.7,12,5.3,8.7,2.4),
    play:'M6.5 5.1q0-2.1 1.85-1.05l11.1 6.9q1.75 1.05 0 2.1l-11.1 6.9Q6.5 21 6.5 18.9Z',
    pause:boxPath(5,4,4.2,16,1.4)+boxPath(14.8,4,4.2,16,1.4),
    maximize:'M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4',
    camera:'M2.2 10Q2.2 7 5 7h2l1.6-3h6.8L17 7h2q2.8 0 2.8 3v7.5q0 3-3 3H5.2q-3 0-3-3Z'+ring(12,13.3,3.65),
    pen:'M3.1 21l1-5 12.6-12.6q1.5-1.5 3 0l1 1q1.5 1.5 0 3L8.1 20ZM14 6l4 4',
    // Catalog
    smartphone:boxPath(5.3,2,13.4,20,3.25)+'M10.5 5h3m-2.8 13.9h2.6',
    tablet:boxPath(3.8,2.5,16.4,19,2.75)+'M10.2 18.5h3.6',
    desktop:boxPath(2,3.4,20,14.2,2.7)+'M12 17.6v3.2M7.5 21h9',
    laptop:'M4 16V6.6Q4 4 6.6 4h10.8Q20 4 20 6.6V16M2 16h20v.9q0 3-3 3H5q-3 0-3-3Z',
    tv:boxPath(2,4,20,14.5,2.4)+'M7 18.5l-2 2.4m12-2.4 2 2.4',
    cpu:boxPath(6,6,12,12,2.4)+boxPath(9.5,9.5,5,5,1)+'M9.5 3v3m5-3v3M9.5 18v3m5-3v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3',
    battery:boxPath(2.4,6.5,17,11,2.6)+'M21.6 10v4M6.5 10.2v3.6m3.8-3.6v3.6',
    keyboard:boxPath(1.8,5,20.4,14,2.75)+'M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12.3h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8.3 15.6h7.4',
    appliance:boxPath(4,2,16,20,2.6)+ring(12,13.6,5.1)+'M7.8 5.5h.1m3.1 0h.1',
    wind:'M3 8h9a2.7 2.7 0 1 0-2.7-2.7M2 12h16.5a3 3 0 1 0-3-3M5 16h7a2.8 2.8 0 1 1-2.8 2.8',
    plug:'M8.5 2.5v5.2m7-5.2v5.2M5 8h14M6.7 8v4a5.3 5.3 0 0 0 10.6 0V8M12 17.3v4.2',
    baby:'M3.3 10a8.9 8.9 0 0 1 17.4 0q3.1 2 0 4.4a9 9 0 0 1-17.4 0q-3.1-2.4 0-4.4ZM13 3q-4 4 1 4M8.3 11.4v1m7.4-1v1M10 16q2 2 4 0',
    heartPulse:'M3.6 14.4C-1.8 5.8 7.4-.8 12 5.6c4.6-6.4 13.8.2 8.4 8.8M6.7 17.2 12 21.5l5.3-4.3M6 12.5h3l1.8-4.2 2.5 7 1.5-2.8H18',
    dumbbell:'M2 10v4m20-4v4M8 12h8'+boxPath(4.3,5,3.7,14,1.7)+boxPath(16,5,3.7,14,1.7),
    car:'M4 10 6 5.5Q6.6 4 8.5 4h7q1.9 0 2.5 1.5l2 4M3.6 17v3m16.8-3v3M6 13.6h1.6m8.8 0H18'+boxPath(2.4,10,19.2,7.6,2.6),
    utensils:'M3 2.8v6a3.5 3.5 0 0 0 7 0v-6M6.5 3v18M19.4 21V2.8q-5.5 3-5.5 11h5.5',
    sofa:'M4.4 10V7.5Q4.4 4 8 4h8q3.6 0 3.6 3.5V10M5 19v2m14-2v2M2 12.2a2.4 2.4 0 0 1 4.8 0v2.1h10.4v-2.1a2.4 2.4 0 0 1 4.8 0v4.2q0 2.6-2.6 2.6H4.6Q2 19 2 16.4Z',
    shirt:'M8.3 3a3.7 3.7 0 0 0 7.4 0L22 6.3l-2.1 5.4-2.6-1V21H6.7V10.7l-2.6 1L2 6.3Z',
    ruler:'M2 15.9 15.9 2 22 8.1 8.1 22ZM6 12l2.5 2.5M9.4 8.6l1.7 1.7M13 5l2.5 2.5',
    wrench:'M13.6 14 7 20.6A2.6 2.6 0 0 1 3.4 17l6.6-6.6a6.3 6.3 0 0 1 7.8-7.6l-4.1 4.1 3.4 3.4 4.1-4.1a6.3 6.3 0 0 1-7.6 7.8Z',
    coffee:'M3 8h14v6a7 7 0 0 1-14 0Zm14 1h1.6a3.1 3.1 0 0 1 0 6.2H17M6 2.5v2m4-2v2m4-2v2',
    snowflake:'M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 3.5l3 2.8 3-2.8m-6 17 3-2.8 3 2.8M3 10.4l4-1.3-.9-4M21 13.6l-4 1.3.9 4M3 13.6l4 1.3-.9 4M21 10.4l-4-1.3.9-4'
  };

  const SOLID_ICONS = {
    home:ICONS.home, grid:gridTiles, heart:ICONS.heart, star:ICONS.star,
    play:ICONS.play, pause:ICONS.pause, phone:handset,
    basket:'M1.6 8.2h3.7l2.15-4.65a1.05 1.05 0 0 1 1.9.88L7.6 8.2h8.8l-1.75-3.77a1.05 1.05 0 0 1 1.9-.88L18.7 8.2h3.7a1.1 1.1 0 0 1 0 2.2h-.65l-2.1 8.5q-.68 2.6-3.45 2.6H7.8q-2.77 0-3.45-2.6l-2.1-8.5H1.6a1.1 1.1 0 0 1 0-2.2Z'+boxPath(8.5,13.2,1.8,4.8,0.9)+boxPath(13.7,13.2,1.8,4.8,0.9),
    cart:'M2 2.8h1.8q1.9 0 2.3 2l.2 1h14q2.1 0 1.6 2l-1.75 6.6q-.6 2.2-3 2.2H9.4q-2.6 0-3.1-2.4L4.2 5.3q-.1-.6-.7-.6H2a.95.95 0 0 1 0-1.9Z'+boxPath(9.2,9.6,7.4,1.9,.95)+ring(9.1,20,1.85)+ring(18,20,1.85),
    compare:boxPath(2.4,12.3,4.4,8.4,1.7)+boxPath(9.8,3.3,4.4,17.4,1.7)+boxPath(17.2,8.3,4.4,12.4,1.7),
    user:ring(12,7,5.1)+'M3 20q.4-6.3 9-6.3t9 6.3q0 1.5-1.5 1.5h-15Q3 21.5 3 20Z',
    mapPin:pinOuter+ring(12,9.9,3.05),
    shieldCheck:shieldOuter+'M7 11.7l1.6-1.6 2.3 2.3 4.8-4.8 1.6 1.6-6.4 6.4Z',
    creditCard:boxPath(1.5,4,21,16,3.8)+boxPath(1.5,8,21,2,0)+boxPath(5.1,14,5.3,1.9,.95),
    wallet:'M20.6 8H16a5 5 0 0 0 0 10h4.35Q20 21 16.5 21H6Q2 21 2 17V7q0-4 4-4h10.5q4.1 0 4.1 5Z'+boxPath(5.3,7,1.7,10,.85)+boxPath(13,10,9,6,2.7)+ring(16.5,13,1.25),
    gift:'M2 7q0-4.8 4.8-4.8H11v5.1C7 3.4 3.3 7.8 7.2 11H2ZM22 7q0-4.8-4.8-4.8H13v5.1c4-3.9 7.7.5 3.8 3.7H22ZM2 13h6.4l-2 2a.9.9 0 0 0 1.3 1.3l3.3-3.2v8.7H6.8Q2 21.8 2 17ZM22 13h-6.4l2 2a.9.9 0 0 1-1.3 1.3L13 13.1v8.7h4.2Q22 21.8 22 17ZM10.9 11Q6.3 11 7.8 8.5q1.6-1.4 3.1 2.5ZM13.1 11q4.6 0 3.1-2.5-1.6-1.4-3.1 2.5Z',
    store:'M2 9l2-4.9Q4.7 2.5 6.5 2.5h11q1.8 0 2.5 1.6L22 9q0 5-5 2l-1.6-1.4q-3.4 4.3-6.8 0L7 11Q2 14 2 9ZM4 13.9q2.8.4 4.5-1.5 3.5 2.9 7 0 1.7 1.9 4.5 1.5v5q0 2.6-2.6 2.6h-3.2V16H9.8v5.5H6.6Q4 21.5 4 18.9Z',
    truck:'M1.5 6q0-2.5 2.5-2.5h9v12.9H9.7a4 4 0 0 0-7.75 0H1.5ZM15 7h3.2q1 0 1.5.9l2.5 4v4.5h-.6q-1.7-4.6-6.6-2.1ZM16.6 9v3h3.6l-2-3Z'+boxPath(4.2,7,5.9,1.8,.9)+ring(5.85,17.9,2.55)+ring(17.85,17.9,2.55),
    headphones:'M2 12a10 10 0 0 1 20 0v5.2q0 4.3-4.3 4.3h-.4q-2.6 0-2.6-2.6v-5q0-2.6 2.6-2.6h2.4a7.75 7.75 0 0 0-15.4 0h2.4q2.6 0 2.6 2.6v5q0 2.6-2.6 2.6h-.4Q2 21.5 2 17.2Z',
    library:'M2.5 3h3v18h-3ZM7.3 6h2.4v15H7.3ZM11.5 3h2.4v18h-2.4ZM15 5l2.8-.8 4.6 16.2-2.8.8Z',
    smartphone:boxPath(5,1.8,14,20.4,3.2)+boxPath(9.4,18.1,5.2,1.7,.85),
    badgePercent:'M22.27 12C22.27 13.34 20.6 14.31 20.16 15.38C19.72 16.45 20.21 18.31 19.26 19.26C18.31 20.21 16.45 19.72 15.38 20.16C14.31 20.6 13.34 22.27 12 22.27C10.66 22.27 9.69 20.6 8.62 20.16C7.55 19.72 5.69 20.21 4.74 19.26C3.79 18.31 4.28 16.45 3.84 15.38C3.4 14.31 1.73 13.34 1.73 12C1.73 10.66 3.4 9.69 3.84 8.62C4.28 7.55 3.79 5.69 4.74 4.74C5.69 3.79 7.55 4.28 8.62 3.84C9.69 3.4 10.66 1.73 12 1.73C13.34 1.73 14.31 3.4 15.38 3.84C16.45 4.28 18.31 3.79 19.26 4.74C20.21 5.69 19.72 7.55 20.16 8.62C20.6 9.69 22.27 10.66 22.27 12ZM8.08 14.58L14.58 8.08a.95 .95 0 1 1 1.34 1.34L9.42 15.92a.95 .95 0 1 1-1.34-1.34Z'+ring(9.1,9.1,1.45)+ring(14.9,14.9,1.45)
  };
  function ico(name, cls = 'w-4 h-4', fill = 'none', solid = false) {
    if (!Object.hasOwn(ICONS, name)) return '';
    const isSolid = !!SOLID_ICONS[name] && (solid || fill !== 'none' || name === 'play' || name === 'pause');
    const path = isSolid ? SOLID_ICONS[name] : ICONS[name];
    if (!path) return '';
    const small = /\bw-(?:3|4|\[1[2-6]px\])(?:\.5)?(?:\s|$)/.test(cls);
    const paint = isSolid
      ? `fill="${fill === 'none' ? 'currentColor' : fill}" stroke="none" fill-rule="evenodd"`
      : `fill="none" stroke="currentColor" stroke-width="${small ? metrics.smallStroke : metrics.stroke}" stroke-linecap="round" stroke-linejoin="round"`;
    return `<svg class="ui-icon ${cls} shrink-0" data-icon="${name}" viewBox="0 0 ${metrics.grid} ${metrics.grid}" ${paint} aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
  }
  function featureIcon(name) {
    return ico(name,'feature-symbol','none',true);
  }

  const labels = {
    menu: ['Menyu', 'Меню'],
    search: ['Qidiruv', 'Поиск'],
    zoomIn: ['Kattalashtirish', 'Увеличить'],
    zoomOut: ['Kichraytirish', 'Уменьшить'],
    home: ['Bosh sahifa', 'Главная'],
    grid: ['Katalog', 'Каталог'],
    list: ['Ro‘yxat', 'Список'],
    user: ['Profil', 'Профиль'],
    globe: ['Til', 'Язык'],
    chevronDown: ['Pastga', 'Вниз'],
    chevronUp: ['Yuqoriga', 'Вверх'],
    chevronLeft: ['Oldingi', 'Назад'],
    chevronRight: ['Keyingi', 'Далее'],
    arrowRight: ['Oldinga', 'Вперёд'],
    arrowLeft: ['Orqaga', 'Вернуться'],
    arrowUpDown: ['Saralash', 'Сортировка'],
    moreHorizontal: ['Ko‘proq', 'Ещё'],
    logOut: ['Chiqish', 'Выйти'],
    plus: ['Qo‘shish', 'Добавить'],
    plusCircle: ['Hisobni to‘ldirish', 'Пополнить баланс'],
    minus: ['Ayirish', 'Убавить'],
    x: ['Yopish', 'Закрыть'],
    check: ['Tasdiqlash', 'Подтвердить'],
    info: ['Ma’lumot', 'Информация'],
    rotateCcw: ['Qaytarish', 'Возврат'],
    history: ['Tarix', 'История'],
    basket: ['Savatcha', 'Корзина'],
    cart: ['Savatcha (aravacha)', 'Корзина (тележка)'],
    heart: ['Sevimlilar', 'Избранное'],
    compare: ['Taqqoslash', 'Сравнение'],
    scale: ['Taqqoslash (tarozi)', 'Сравнение (весы)'],
    package: ['Buyurtma', 'Заказ'],
    boxSearch: ['Tekshirilgan tovar', 'Проверенный товар'],
    truck: ['Yetkazish', 'Доставка'],
    truckPin: ['Hududlarga yetkazish', 'Доставка по регионам'],
    shieldCheck: ['Kafolat', 'Гарантия'],
    creditCard: ['Karta', 'Карта'],
    cardCalendar: ['Muddatli to‘lov', 'Рассрочка'],
    wallet: ['Hamyon', 'Кошелёк'],
    receipt: ['Chek', 'Чек'],
    calendar: ['Taqvim', 'Календарь'],
    coins: ['Tangalar', 'Монеты'],
    percent: ['Foiz', 'Процент'],
    badgePercent: ['Super narx', 'Суперцена'],
    tagPercent: ['Chegirma', 'Скидка'],
    ticket: ['Kupon', 'Купон'],
    gift: ['Sovg‘a', 'Подарок'],
    mapPin: ['Manzil', 'Адрес'],
    store: ['Do‘kon', 'Магазин'],
    gem: ['Invest', 'Инвестиции'],
    plusStar: ['Asaxiy Plus', 'Asaxiy Plus'],
    zap: ['Tezkor', 'Быстро'],
    share: ['Ulashish', 'Поделиться'],
    copy: ['Nusxa olish', 'Копировать'],
    trash: ['O‘chirish', 'Удалить'],
    phone: ['Telefon', 'Телефон'],
    mail: ['Pochta', 'Почта'],
    send: ['Yuborish', 'Отправить'],
    messageSquare: ['Suhbat', 'Чат'],
    bell: ['Xabarnoma', 'Уведомление'],
    thumbUp: ['Yoqdi', 'Нравится'],
    star: ['Baho', 'Оценка'],
    sparkles: ['Tavsiyalar', 'Рекомендации'],
    eye: ['Ko‘rish', 'Просмотр'],
    book: ['Kitob', 'Книга'],
    library: ['Kutubxona', 'Библиотека'],
    bookmark: ['Xatcho‘p', 'Закладка'],
    headphones: ['Quloqchin', 'Наушники'],
    play: ['Ijro', 'Воспроизвести'],
    pause: ['Pauza', 'Пауза'],
    maximize: ['To‘liq ekran', 'На весь экран'],
    camera: ['Kamera', 'Камера'],
    pen: ['Tahrirlash', 'Изменить'],
    smartphone: ['Smartfon', 'Смартфон'],
    tablet: ['Planshet', 'Планшет'],
    desktop: ['Monitor', 'Монитор'],
    laptop: ['Noutbuk', 'Ноутбук'],
    tv: ['Televizor', 'Телевизор'],
    cpu: ['Protsessor', 'Процессор'],
    battery: ['Batareya', 'Батарея'],
    keyboard: ['Klaviatura', 'Клавиатура'],
    appliance: ['Texnika', 'Техника'],
    wind: ['Iqlim', 'Климат'],
    plug: ['Quvvat', 'Питание'],
    baby: ['Bolalar', 'Дети'],
    heartPulse: ['Salomatlik', 'Здоровье'],
    dumbbell: ['Sport', 'Спорт'],
    car: ['Avtomobil', 'Автомобиль'],
    utensils: ['Oshxona', 'Кухня'],
    sofa: ['Mebel', 'Мебель'],
    shirt: ['Kiyim', 'Одежда'],
    ruler: ['O‘lchov', 'Размер'],
    wrench: ['Asboblar', 'Инструменты'],
    coffee: ['Qahva', 'Кофе'],
    snowflake: ['Qish', 'Зима'],
  };

  // Frosted-glass duotone category icons (64 × 64 px): solid brand back + blurred acrylic front + white details.
  const GLASS_PALETTES = Object.freeze({
    blue: Object.freeze({
      accent: '#006BFF',
      stops: ['#D4E6FF', 0.88, '#B8D5FF', 0.82, '#9FC5FF', 0.86],
      rim: ['#FFFFFF', 0.72, '#DCEBFF', 0.28, '#7AB2FF', 0.35],
      blurOpacity: 0.92,
    }),
    orange: Object.freeze({
      accent: '#F8703F',
      stops: ['#FFE0D3', 0.90, '#FFC7B0', 0.84, '#FFB293', 0.88],
      rim: ['#FFFFFF', 0.76, '#FFE8DE', 0.30, '#FF9A73', 0.38],
      blurOpacity: 0.94,
    }),
  });

  const GLASS_ICONS = Object.freeze({
    smartphone: Object.freeze({
      file: 'smartphones',
      palette: 'blue',
      back: '<rect x="25" y="7" width="25" height="44" rx="7" fill="#006BFF"/>',
      front: '<rect x="13" y="13" width="27" height="44" rx="7.5"/>',
      details: '<rect x="22" y="18.5" width="9" height="2.8" rx="1.4" fill="#FFFFFF"/><rect x="21.5" y="50.5" width="10" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.95"/>',
    }),
    tablet: Object.freeze({
      file: 'tablets',
      palette: 'blue',
      back: '<g transform="rotate(34 45 29)"><path d="M41.5 9C41.5 6.8 43.3 5 45.5 5C47.7 5 49.5 6.8 49.5 9V43.5L45.5 52L41.5 43.5V9Z" fill="#006BFF"/></g>',
      front: '<rect x="7" y="18" width="42" height="31" rx="7"/>',
      details: '<circle cx="12.5" cy="33.5" r="2" fill="#FFFFFF"/><rect x="22" y="42.8" width="12" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.95"/>',
    }),
    laptop: Object.freeze({
      file: 'laptops',
      palette: 'blue',
      back: '<rect x="6" y="42" width="52" height="9" rx="4.5" fill="#006BFF"/><rect x="20" y="34" width="30" height="14" rx="5" fill="#006BFF"/>',
      front: '<rect x="11" y="13" width="42" height="31" rx="6.5"/>',
      details: '<circle cx="32" cy="18" r="1.8" fill="#FFFFFF"/><rect x="26" y="45.2" width="12" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.95"/>',
    }),
    tv: Object.freeze({
      file: 'tv',
      palette: 'blue',
      back: '<rect x="18" y="47" width="28" height="5.5" rx="2.75" fill="#006BFF"/><rect x="27.5" y="39" width="9" height="10" rx="3" fill="#006BFF"/><rect x="21" y="9.5" width="35" height="28" rx="6.5" fill="#006BFF"/>',
      front: '<rect x="7.5" y="13.5" width="45" height="31" rx="7"/>',
      details: '<rect x="24" y="38.8" width="12" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.95"/><rect x="13.5" y="19.5" width="10" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.92"/>',
    }),
    appliance: Object.freeze({
      file: 'appliances_tv',
      palette: 'blue',
      back: '<rect x="14" y="8" width="36" height="16" rx="6" fill="#006BFF"/><circle cx="32" cy="38" r="11.5" fill="#006BFF"/>',
      front: '<rect x="13" y="16" width="38" height="40" rx="8"/>',
      details: '<circle cx="32" cy="38" r="9.5" stroke="#FFFFFF" stroke-width="2.8" fill="none"/><circle cx="21" cy="22" r="1.8" fill="#FFFFFF"/><circle cx="26.5" cy="22" r="1.8" fill="#FFFFFF"/><rect x="37" y="20.6" width="7" height="2.8" rx="1.4" fill="#FFFFFF"/>',
    }),
    book: Object.freeze({
      file: 'books',
      palette: 'blue',
      back: '<path d="M31 15C38 10 47 9.5 55 12.5V48.5C47 45.5 38 46.5 31 51.5V15Z" fill="#006BFF"/><rect x="28" y="17" width="8" height="33" rx="3" fill="#006BFF"/>',
      front: '<path d="M9 15.5C17 12.5 27 13.5 35 19V53C27 47.5 17 46.5 9 49.5V15.5Z"/>',
      details: '<rect x="14.5" y="24" width="13.5" height="2.6" rx="1.3" fill="#FFFFFF"/><rect x="14.5" y="30" width="10.5" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.92"/><rect x="14.5" y="36" width="12.5" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.86"/>',
    }),
    tagPercent: Object.freeze({
      file: 'discount',
      palette: 'orange',
      back: '<rect x="27" y="14" width="24" height="34" rx="6.5" transform="rotate(28 39 31)" fill="#F8703F"/>',
      front: '<path d="M21 12.5L26 12.5C27.5 12.5 28.9 13.2 29.8 14.4L36.2 22.3C36.8 23.1 37.2 24.1 37.2 25.1V48.5C37.2 51.5 34.8 54 31.8 54H16.2C13.2 54 10.8 51.5 10.8 48.5V25.1C10.8 24.1 11.2 23.1 11.8 22.3L18.2 14.4C19.1 13.2 20.5 12.5 22 12.5Z"/>',
      details: '<circle cx="24" cy="19.5" r="2.6" fill="#FFFFFF"/><circle cx="19.2" cy="32.2" r="2.5" fill="#FFFFFF"/><circle cx="28.8" cy="43.2" r="2.5" fill="#FFFFFF"/><line x1="28.5" y1="30.5" x2="19.5" y2="45" stroke="#FFFFFF" stroke-width="2.9" stroke-linecap="round"/>',
    }),
    gift: Object.freeze({
      file: 'gifts',
      palette: 'blue',
      back: '<ellipse cx="24.5" cy="16.5" rx="8.5" ry="5.5" transform="rotate(22 24.5 16.5)" fill="#006BFF"/><ellipse cx="39.5" cy="16.5" rx="8.5" ry="5.5" transform="rotate(-22 39.5 16.5)" fill="#006BFF"/><rect x="27.5" y="16" width="9" height="39" rx="3.5" fill="#006BFF"/>',
      front: '<rect x="11" y="21" width="42" height="34" rx="7.5"/>',
      details: '<rect x="11.5" y="29.5" width="41" height="3" rx="1.5" fill="#FFFFFF" opacity="0.92"/><circle cx="32" cy="31" r="3" fill="#FFFFFF"/>',
    }),
    store: Object.freeze({
      palette: 'blue',
      back: '<rect x="14" y="21" width="36" height="31" rx="7.5" fill="#006BFF"/>',
      front: '<path d="M15.5 12H48.5C50.7 12 52.7 13.5 53.3 15.6L55 22.5A7.67 7.2 0 0 1 39.67 22.5A7.67 7.2 0 0 1 24.33 22.5A7.67 7.2 0 0 1 9 22.5L10.7 15.6C11.3 13.5 13.3 12 15.5 12Z"/>',
      details: '<path d="M25.6 15.4L24.4 21.8M38.4 15.4L39.6 21.8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.92"/><path d="M23.5 39C26.2 44 37.8 44 40.5 39" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>',
    }),
    truck: Object.freeze({
      palette: 'blue',
      back: '<path d="M35 21H48.2C50.7 21 52.9 22.5 53.9 24.8L56.6 31.2C57.1 32.3 57.3 33.5 57.3 34.7V42.5C57.3 45 55.3 47 52.8 47H35V21Z" fill="#006BFF"/><circle cx="20" cy="47.5" r="6.2" fill="#006BFF"/><circle cx="46.5" cy="47.5" r="6.2" fill="#006BFF"/>',
      front: '<rect x="7" y="15" width="35" height="31" rx="7"/>',
      details: '<rect x="13.5" y="23" width="16" height="2.8" rx="1.4" fill="#FFFFFF"/><rect x="13.5" y="29" width="11" height="2.8" rx="1.4" fill="#FFFFFF" opacity="0.92"/><path d="M44.5 25.5H49.8C50.9 25.5 51.9 26.2 52.4 27.2L53.7 30.2C54 31 53.4 31.8 52.6 31.8H44.5C43.7 31.8 43 31.1 43 30.3V27C43 26.2 43.7 25.5 44.5 25.5Z" fill="#FFFFFF" opacity="0.95"/><circle cx="20" cy="47.5" r="2.2" fill="#FFFFFF"/><circle cx="46.5" cy="47.5" r="2.2" fill="#FFFFFF"/>',
    }),
    creditCard: Object.freeze({
      palette: 'blue',
      back: '<rect x="17" y="10" width="38" height="26" rx="6.5" transform="rotate(10 36 23)" fill="#006BFF"/>',
      front: '<rect x="8" y="22" width="44" height="30" rx="7.5"/>',
      details: '<rect x="14.5" y="29" width="9.5" height="7" rx="2.2" fill="#FFFFFF"/><rect x="14.5" y="42.5" width="13" height="2.8" rx="1.4" fill="#FFFFFF" opacity="0.95"/><rect x="30.5" y="42.5" width="8.5" height="2.8" rx="1.4" fill="#FFFFFF" opacity="0.88"/><circle cx="43.5" cy="32.5" r="2.8" fill="#FFFFFF" opacity="0.92"/>',
    }),
    boxSearch: Object.freeze({
      palette: 'blue',
      back: '<rect x="9" y="10" width="34" height="33" rx="7.5" fill="#006BFF"/><path d="M45.2 42L54.8 51.6A3.1 3.1 0 0 1 50.4 56L40.8 46.4Z" fill="#006BFF"/>',
      front: '<circle cx="36.5" cy="34.5" r="15.5"/>',
      details: '<path d="M21.5 10H30.5V20.5L26 18.2L21.5 20.5Z" fill="#FFFFFF" opacity="0.95"/><rect x="14" y="27" width="8" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.9"/><rect x="14" y="32.5" width="5.5" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.82"/><circle cx="36.5" cy="34.5" r="11.8" stroke="#FFFFFF" stroke-width="2.8" fill="none" opacity="0.96"/><path d="M31.2 29.2A7.8 7.8 0 0 1 39.2 27.2" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" fill="none" opacity="0.9"/>',
    }),
    cardCalendar: Object.freeze({
      palette: 'blue',
      back: '<rect x="21" y="9" width="35" height="24" rx="6" transform="rotate(9 38.5 21)" fill="#006BFF"/><rect x="17" y="12" width="4.6" height="9.5" rx="2.3" fill="#006BFF"/><rect x="31.4" y="12" width="4.6" height="9.5" rx="2.3" fill="#006BFF"/>',
      front: '<rect x="8.5" y="17" width="36" height="37" rx="8"/>',
      details: '<rect x="43" y="15.5" width="8" height="2.8" rx="1.4" transform="rotate(9 47 17)" fill="#FFFFFF" opacity="0.92"/><rect x="14.5" y="25" width="24" height="2.8" rx="1.4" fill="#FFFFFF"/><rect x="14.5" y="33" width="5.6" height="4.4" rx="1.8" fill="#FFFFFF"/><rect x="23.7" y="33" width="5.6" height="4.4" rx="1.8" fill="#FFFFFF"/><rect x="32.9" y="33" width="5.6" height="4.4" rx="1.8" fill="#FFFFFF" opacity="0.92"/><rect x="14.5" y="41.5" width="5.6" height="4.4" rx="1.8" fill="#FFFFFF" opacity="0.92"/><rect x="23.7" y="41.5" width="5.6" height="4.4" rx="1.8" fill="#FFFFFF" opacity="0.88"/><rect x="32.9" y="41.5" width="5.6" height="4.4" rx="1.8" fill="#FFFFFF" opacity="0.84"/>',
    }),
    truckPin: Object.freeze({
      palette: 'blue',
      back: '<path d="M23.5 31C21.4 31 14 22.5 14 17a9.5 9.5 0 1 1 19 0C33 22.5 25.6 31 23.5 31Z" fill="#006BFF"/><path d="M35 25H47.8C50.3 25 52.5 26.5 53.5 28.8L56.2 34.8C56.7 35.9 56.9 37.1 56.9 38.3V45C56.9 47.4 55 49.3 52.6 49.3H35V25Z" fill="#006BFF"/><circle cx="19.5" cy="50" r="5.8" fill="#006BFF"/><circle cx="46" cy="50" r="5.8" fill="#006BFF"/>',
      front: '<rect x="7" y="21" width="33.5" height="28.3" rx="7"/>',
      details: '<circle cx="23.5" cy="16.8" r="3.4" fill="#FFFFFF"/><rect x="13" y="34" width="14" height="2.7" rx="1.35" fill="#FFFFFF" opacity="0.94"/><rect x="13" y="39.8" width="9.5" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.88"/><path d="M44.2 29.2H49.3C50.4 29.2 51.3 29.8 51.8 30.8L53 33.6C53.3 34.3 52.8 35.1 52 35.1H44.2C43.5 35.1 42.9 34.5 42.9 33.8V30.5C42.9 29.8 43.5 29.2 44.2 29.2Z" fill="#FFFFFF" opacity="0.95"/><circle cx="19.5" cy="50" r="2.1" fill="#FFFFFF"/><circle cx="46" cy="50" r="2.1" fill="#FFFFFF"/>',
    }),
    shieldCheck: Object.freeze({
      palette: 'blue',
      back: '<path d="M36 8.5C41.5 11.5 47.5 12.8 53 13.3C54.4 13.4 55.5 14.6 55.5 16V27.5C55.5 38.2 47.4 45.4 37.6 49.2C36.6 49.6 35.4 49.6 34.4 49.2C24.6 45.4 16.5 38.2 16.5 27.5V16C16.5 14.6 17.6 13.4 19 13.3C24.5 12.8 30.5 11.5 36 8.5Z" fill="#006BFF"/>',
      front: '<path d="M29 14.5C34.5 17.5 40.5 18.8 46 19.3C47.4 19.4 48.5 20.6 48.5 22V33.5C48.5 44.2 40.4 51.4 30.6 55.2C29.6 55.6 28.4 55.6 27.4 55.2C17.6 51.4 9.5 44.2 9.5 33.5V22C9.5 20.6 10.6 19.4 12 19.3C17.5 18.8 23.5 17.5 29 14.5Z"/>',
      details: '<path d="M21.5 35.5L26.8 40.8L37.2 29.8" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    }),
  });

  function glassSvg(name, size = 64, uid = '') {
    if (!Object.hasOwn(GLASS_ICONS, name)) throw new Error('Missing glass icon: ' + name);
    if (!Number.isInteger(size) || size < 16 || size > 256) throw new RangeError('Invalid glass SVG size');
    const item = GLASS_ICONS[name];
    const pal = GLASS_PALETTES[item.palette];
    const p = uid ? `ag-${name}-${uid}` : `ag-${name}`;
    const [s0, o0, s1, o1, s2, o2] = pal.stops;
    const [r0, ro0, r1, ro1, r2, ro2] = pal.rim;
    const frontFill = item.front.replace(/\/>$/, ` fill="url(#${p}-g)"/>`);
    const frontRim = item.front.replace(/\/>$/, ` fill="none" stroke="url(#${p}-r)" stroke-width="1"/>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" fill="none"><defs><linearGradient id="${p}-g" x1="12%" y1="8%" x2="88%" y2="92%"><stop offset="0%" stop-color="${s0}" stop-opacity="${o0}"/><stop offset="55%" stop-color="${s1}" stop-opacity="${o1}"/><stop offset="100%" stop-color="${s2}" stop-opacity="${o2}"/></linearGradient><linearGradient id="${p}-r" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${r0}" stop-opacity="${ro0}"/><stop offset="50%" stop-color="${r1}" stop-opacity="${ro1}"/><stop offset="100%" stop-color="${r2}" stop-opacity="${ro2}"/></linearGradient><filter id="${p}-f" x="-32" y="-32" width="128" height="128" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4.2"/></filter><g id="${p}-b">${item.back}</g><clipPath id="${p}-c">${item.front}</clipPath></defs><use href="#${p}-b"/><g clip-path="url(#${p}-c)">${frontFill}<use href="#${p}-b" filter="url(#${p}-f)" opacity="${pal.blurOpacity}"/></g>${frontRim}${item.details}</svg>\n`;
  }

  // Keep exports independent of app CSS. Play and pause have both styles in the library.
  function svg(name, solid = false, size = metrics.grid) {
    const paths = solid ? SOLID_ICONS : ICONS;
    if (!Object.hasOwn(paths,name)) throw new Error('Missing icon: ' + name);
    if (!Number.isInteger(size) || size < 12 || size > 256) throw new RangeError('Invalid SVG size');
    const {grid, ink, brand, smallStroke, stroke} = metrics;
    const style = solid ? `fill="${brand}" fill-rule="evenodd"`
      : `fill="none" stroke="${ink}" stroke-width="${size <= 16 ? smallStroke : stroke}" stroke-linecap="round" stroke-linejoin="round"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${grid} ${grid}" width="${size}" height="${size}"><path ${style} d="${paths[name]}"/></svg>\n`;
  }
  return Object.freeze({
    outline: Object.freeze(ICONS), solid: Object.freeze(SOLID_ICONS),
    glass: GLASS_ICONS, glassPalettes: GLASS_PALETTES,
    labels: Object.freeze(labels), metrics, svg, glassSvg, ico, featureIcon
  });
})();
if (typeof module !== 'undefined' && module.exports) module.exports = AsaxiyIcons;
