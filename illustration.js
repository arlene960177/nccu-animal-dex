// All figures are positioned at their feet. Negative horizontal scale turns them around.
function illustrate(scene, species) {
  const ink = '#232323', blue = '#003eca', paper = '#fff5e3', ochre = '#e8a351';
  const path = (d, fill = 'none', stroke = ink) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}"/>`;
  const dot = (x,y,r,fill = ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`;
  const group = (art,x,y,k=1,flip=false,angle=0) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${flip?-k:k} ${k})">${art}</g>`;
  const pen = d => path(d,'none',blue);
  const star = pen('M0 -10Q1 0 8 0Q0 1 0 10Q-1 1 -8 0Q-1 -1 0 -10Z');
  const heart = path('M0 2C-28 -16 -3 -25 0 -13C10 -29 23 -14 0 2Z',blue,blue);
  const grass = path('M-8 -6L-4 0M1 -11L0 0M6 -2L10 -7');
  const speed = pen('M-22 -15L7 -16M-9 -7L-2 -7M-30 2L0 1');
  const moon = path('M8 -19C-18 -19 -17 17 10 12C-5 6 -4 -11 8 -19Z',blue,blue);
  const tree = path('M-6 0L-4 -43C-32 -31 -45 -65 -26 -75C-37 -99 -18 -102 -17 -106C-14 -130 22 -126 23 -99C47 -93 32 -70 36 -69C49 -41 17 -34 5 -44L6 0Z',paper)
    + path('M-4 -43L-3 -76M-3 -59L-16 -69M-3 -67L11 -81M-18 -91L-15 -87L-11 -94M18 -61L21 -57');
  const river = pen('M23 121Q82 95 147 114T337 108M32 131L75 126M228 129Q265 136 316 126M120 107L143 108M248 97L276 94');
  const hills = path('M26 126Q71 40 112 79L158 117M128 89Q175 11 222 79L262 121M234 94Q279 56 331 125');
  const house = path('M-40 0V-62L0 -96L42 -61V0ZM-51 -57L0 -104L51 -58M-8 0V-42H16V0M-32 -54H-15V-36H-32Z',paper)+dot(9,-20,2);
  const school = path('M-102 0V-57H-32V-72H32V-57H102V0ZM-38 -72L0 -96L38 -72ZM-13 0V-39H13V0',paper)
    +[-89,-67,-45,36,58,80].map(x=>path(`M${x} -43h10v22h-10Z`,ink)).join('')+dot(0,-56,7,blue);
  const sign = path('M-3 0V-106H4V0ZM-34 -94H33L47 -80L33 -66H-34ZM31 -59H-36L-49 -46L-36 -33H31Z',paper)
    +pen('M-14 -80H23L16 -86M9 -46H-26L-19 -40');
  const fish = path('M-17 0Q-5 -15 13 0L22 -8V9L13 0Q-5 15 -17 0Z',paper)+dot(-9,-1,1.8);
  const bowl = path('M-28 -18H29L35 0H-34Z',blue,blue)+dot(0,-9,5,paper);
  const wing = path('M0 0Q-17 -33 -29 -24Q-34 -16 -24 -11Q-37 -5 -19 0Q-24 11 0 0Z',paper);
  const face = dot(4,-53,2.4)+dot(26,-54,2.4)+path('M11 -49L17 -49L14 -46Z',ink)
    + path('M14 -46Q12 -40 8 -44M14 -46Q17 -40 20 -44');
  const tail = path('M-30 -13C-68 -6 -50 -45 -68 -39C-74 -34 -63 -3 -29 -6Z',paper);
  const body = path('M-32 -4C-47 -8 -34 -51 -13 -58C5 -70 19 -44 18 -25L23 -5Q23 4 10 -1L5 -12L4 -2Q4 3 -7 -1L-8 -8Q-16 -10 -22 -5Q-16 2 -32 -4Z',paper);
  const cat = tail + body + path('M-34 -26Q-12 -22 -16 -56Q-29 -48 -34 -26Z',ink)
    +path('M-8 -68L-6 -86Q-2 -90 10 -75Q19 -77 24 -74L35 -86Q39 -87 37 -65C55 -29 -15 -23 -13 -53Q-13 -62 -8 -68Z',paper)
    +path('M-8 -68L-6 -86Q-3 -88 10 -75Q8 -61 -12 -60Z',ochre)
    +path('M24 -74L35 -86Q39 -87 37 -65L39 -60Q26 -58 24 -74Z',ink)
    +face+path('M-3 -48L-20 -51M-4 -44L-18 -42M32 -49L48 -53M33 -45L47 -44');
  const dog = path('M-31 -21C-65 -25 -44 -53 -39 -39C-62 -36 -27 -8 -28 -46C-29 -64 -76 -56 -59 -24Q-49 -11 -30 -11Z',paper)
    +body+path('M-8 -34Q5 -27 22 -35L21 -29Q6 -20 -8 -28Z',blue,blue)
    +path('M-14 -55Q-14 -82 11 -81Q34 -82 36 -58Q54 -39 24 -34Q-14 -28 -14 -55Z',paper)
    +path('M-3 -77C-18 -87 -31 -57 -22 -46Q-10 -34 -3 -77M25 -77Q47 -82 42 -55L35 -59Z',ink)
    +dot(7,-60,2.6)+dot(28,-60,2.6)+dot(21,-51,4)
    +path('M21 -48Q19 -41 13 -45M21 -48Q23 -42 29 -45');
  const bird = path('M-12 -28L-73 0L-55 2L4 -16M2 -2L5 -17M18 -3L15 -22',ink)
    +path('M-34 -23Q-7 -38 1 -58C14 -87 47 -61 35 -42Q27 1 -34 -23Z',paper)
    +path('M-30 -24Q-4 -50 13 -41Q13 -20 -30 -24Z',blue,blue)
    +path('M1 -56C12 -84 46 -65 35 -42Q10 -38 1 -56Z',ink)
    +dot(24,-56,3,paper)+path('M36 -54L51 -48L36 -46Z',ochre);
  const fluffy = path('M-14 -9C-84 1 -87 -90 -53 -93C-15 -99 -22 -48 -42 -64Q-56 -74 -50 -57Q-48 -35 -18 -39Z',paper)
    +path('M-57 -80Q-70 -58 -55 -39');
  const squirrel = fluffy+body+path('M-7 -56L-6 -75Q-1 -83 7 -69Q31 -73 39 -50Q30 -27 0 -37',paper)
    +dot(17,-56,3)+dot(38,-50,3)+path('M0 -29L13 -24L17 -30')+dot(19,-30,6,ochre);
  const animals = {
    cat,dog,magpie:bird,squirrel,
    pangolin:path('M-80 -3Q-49 -9 -30 -41Q8 -80 49 -19L31 -17L20 -23L18 -5H6L3 -17L-16 -12L-18 -2H-30L-29 -9Z',paper)
      +path('M-35 -33l9 8l8 -10l11 7l8 -10l8 6l8 -10M-25 -45l10 5l9 -10l8 6l6 -8M-13 -23l9 3l6 -7M16 -27L23 -36')+dot(30,-27,2.5),
    civet:tail+body+path('M-10 -57Q-22 -81 3 -70L21 -70Q42 -84 36 -57Q37 -41 14 -33Q-8 -38 -10 -57Z',paper)
      +path('M-9 -59L7 -62L12 -44Q-5 -47 -9 -59M34 -60L20 -62L16 -44Q30 -47 34 -60',ink)+dot(2,-54,2,paper)+dot(25,-54,2,paper)+dot(14,-39,3),
    muntjac:path('M-37 -44L-47 -57L-30 -50L4 -51L17 -78Q-8 -94 22 -87L33 -85Q50 -104 44 -80L55 -62Q52 -53 33 -59L21 -29L24 0H17L9 -26H-22L-29 0H-37L-33 -28Z',paper)
      +path('M26 -88L22 -102M33 -88L34 -103')+dot(35,-74,2.6)+dot(54,-62,3),
    'flying-squirrel':fluffy+path('M-28 -53Q-52 -91 -4 -66L13 -60Q61 -77 36 -50Q4 -29 8 -6Q1 7 -10 -15Q-41 2 -36 -14Q-19 -38 -28 -53Z',paper)
      +path('M-13 -63Q-17 -83 -2 -72L14 -70Q35 -81 28 -60Q29 -39 6 -41Q-17 -44 -13 -63Z',paper)+dot(-3,-57,5)+dot(18,-55,5)+dot(7,-49,2),
    eagle:path('M-15 -29L-32 -6L0 -9L10 -28Q49 -25 76 -70L56 -64L63 -79L19 -56L14 -70L1 -79L3 -70L-6 -63L-47 -92L-44 -76L-65 -84Q-55 -40 -15 -29Z',paper)
      +path('M12 -67Q34 -70 26 -55L21 -60L13 -60Z',ochre)+dot(8,-65,2.6)+path('M-48 -62L-34 -53M53 -55L40 -49')
  };
  const animal = (x,y,k=1,flip=false,a=0) => group(animals[species],x,y,k,flip,a);
  const g = group;
  const base = path('M49 173Q130 170 219 173L300 172M30 174H39M312 172H322');
  const meadow = base+g(grass,77,171)+g(grass,279,171,.8);
  const creek = river+meadow+g(tree,302,115,.62);
  const woods = meadow+g(tree,82,153,.95)+g(tree,279,154,.78);
  const sparkle = g(star,108,76)+g(star,244,50,.7)+g(star,261,68);
  const angel = g(wing,169,96)+g(wing,188,96,1,true)+pen('M164 64C165 53 200 54 196 63C194 71 162 70 164 64Z');
  const branch = path('M35 188Q128 145 296 145L337 121M40 198Q174 151 296 145M109 166L75 142M294 145Q306 122 321 111');
  const food = dot(178,166,5,ochre)+dot(166,169,4)+dot(187,169,4);
  const question = pen('M174 52C164 33 204 31 191 49L183 56V60')+dot(183,68,2.8,blue);
  const flower = path('M0 0Q4 -10 0 -23M1 -8Q-14 -15 -13 -7Z')+dot(0,-24,7,blue)+dot(0,-24,3,paper);
  const home = meadow+g(house,105,141,.92)+g(tree,275,143,.75);
  const campus = meadow+g(school,172,131,.94)+g(tree,290,134,.7);
  // Paint a wider white silhouette behind each cover animal.
  const sticker = (figure, width = 9) => `<g class="sticker-edge" stroke-width="${width}">${figure}</g>${figure}`;
  const roundBody = path('M-28 -3C-72 -6 -58 -61 -13 -58C24 -55 39 -9 19 -3Q12 1 7 -7Q-9 -3 -28 -3Z',paper);
  const plump = animals[species]?.replace(body,roundBody);
  const rescue = pen('M239 48h14v15h15v14h-15v15h-14V77h-15V63h15Z');
  const art = {
    'cat-star':()=>campus+animal(180,174,1.2)+sparkle,
    'cat-star-heavy':()=>campus+g(plump,180,172,1.25)+g(bowl,251,176,.8)+g(fish,252,155,.75),
    'dog-campus-star-heavy':()=>meadow+g(plump,180,172,1.38)+g(bowl,75,173,.68)+g(bowl,260,173,.9)+g(heart,106,58),
    'cat-star-poison':()=>meadow+g(school,90,132,.54)+g(angel,30,-12)+g(bowl,210,172,.76)+g(flower,252,171),
    'dog-campus-star-poison':()=>base+g(school,95,122,.57)+animal(171,170,1.05,true)+rescue+g(bowl,90,174,.67),
    'dog-queen':()=>creek+g(bowl,65,174,.7)+animal(111,141,.65)+animal(191,160,1.05,false,12)+animal(272,163,.69)+g(speed,103,89)+path('M160 45L154 24L171 34L180 14L190 34L208 23L202 45Z',ochre),

    cover:()=>g(moon,64,52,1.15).replaceAll(blue,paper)
      + (meadow+g(star,45,98)+g(star,304,107,.8)+g(star,159,46,.65)
        + g(star,289,47)+g(star,99,30,.5)+g(star,258,21,.45)
        + pen('M159 80l-4 -10M167 83l6 -10')).replaceAll(ink,paper).replaceAll(blue,paper)
      + sticker(g(cat,120,171,1.1))+sticker(g(dog,236,172,1.18,true))+sticker(g(bird,219,75,.67,true),13),
    cat:()=>meadow+g(cat,182,173,1.58)+g(star,90,88)+g(star,267,105,.7),
    dog:()=>meadow+g(dog,181,172,1.52)+pen('M257 77l7 -12M265 87l18 -6')+g(fish,266,158,.72),
    wildlife:()=>branch+g(bird,178,148,1.48)+g(star,95,80)+pen('M249 82V56L267 50V73')+dot(244,82,5,blue)+dot(262,73,5,blue),
    'cat-start':()=>creek+animal(167,173,1.15)+path('M227 169v-32h46v32ZM227 137l-10 -13h43l13 13'),
    'cat-meet':()=>base+animal(106,171,1.13)+animal(250,172,1,true)+g(heart,179,94,.8),
    'cat-hunt':()=>meadow+animal(132,156,1,false,22)+g(speed,68,96)+g(fish,246,137,1.1,false,-16),
    'cat-travel':()=>creek+animal(109,170,.78)+animal(217,161,1)+g(speed,66,126),
    'cat-location':()=>hills+base+g(sign,216,169)+animal(130,172,.86)+g(question,-40,-7),
    'cat-tnr':()=>base+animal(179,172,1.34)+path('M160 129l12 13l-7 7l-12 -13Z',paper)+pen('M253 55h12v13h13v12h-13v13h-12V80h-13V68h13Z'),
    'cat-kittens':()=>meadow+animal(130,171,1.25)+animal(214,173,.55,true)+animal(264,172,.4,true)+g(heart,210,85),
    'cat-death':()=>hills+meadow+angel+g(flower,165,172)+g(flower,192,173,.8),
    'cat-campus':()=>campus+animal(91,172,.86)+g(flower,248,172),
    'cat-adopted':()=>home+animal(208,174,1.14,true)+g(bowl,133,176,.73)+g(heart,193,55),
    'dog-born-stray':()=>base+animal(89,170)+animal(180,172,.57)+animal(267,171,1.18,true)+g(bowl,120,181,.7),
    'dog-lost':()=>base+path('M38 114V94L55 88L75 63H126L146 89L163 99V114ZM74 87L87 70H119L130 87Z',paper)+dot(68,115,10)+dot(138,115,10)+animal(232,173,1.07)+g(speed,184,137),
    'dog-choice':()=>meadow+animal(153,172,1.13)+g(bowl,246,172,.93)+question,
    'dog-hunt':()=>woods+animal(155,156,.98,false,15)+g(bird,242,91,.56,false,-24)+g(speed,104,107),
    'dog-food':()=>creek+path('M81 169L74 97H134L127 169ZM69 97L65 86L132 68L135 80ZM91 109L94 153M112 110V153',paper)+animal(220,172,1,true)+path('M141 165L154 151C153 130 185 136 172 152Q167 158 158 156L146 169Z',ochre),
    'dog-location':()=>hills+river+base+g(sign,137,173,1.21)+animal(233,171,.93,true),
    'dog-tnr':()=>hills+meadow+animal(141,172,1.09)+path('M319 54L251 91Q218 83 207 108L248 115L325 91',paper)+g(heart,198,64,.7),
    'dog-chased':()=>base+animal(232,152,1,false,19)+g(speed,167,107)+path('M105 88l11 -7l12 12l-11 6ZM68 60L99 80M92 111l-15 9l20 7Z',ink),
    'dog-adopted':()=>home+animal(219,171,1.2,true)+g(heart,175,68)+g(heart,203,45,.55),
    'dog-poisoned':()=>base+angel+g(bowl,182,172,.9)+g(flower,234,171),
    'dog-puppies':()=>creek+animal(218,172,1.21,true)+animal(96,174,.5)+animal(146,175,.43),
    'dog-pack':()=>base+animal(86,174,.73)+animal(276,174,.73,true)+angel,
    'dog-survive':()=>campus+animal(219,173,.93,true)+food,
    'dog-campus-star':()=>meadow+animal(180,173,1.4)+sparkle+g(heart,80,108)+g(heart,282,120,.63),
    'wildlife-squirrel':()=>branch+animal(186,151,1.18)+g(grass,108,166),
    'wildlife-pangolin':()=>g(moon,243,60)+g(star,125,60,.65)+path('M36 104Q147 142 325 178')+animal(192,151,1.36,false,12),
    'wildlife-magpie':()=>branch+animal(163,155,1.29)+g(tree,280,142,.61)+g(star,238,61),
    'wildlife-civet':()=>woods+animal(181,172,1.12)+g(moon,228,46),
    'wildlife-muntjac':()=>woods+animal(184,173,1.21)+pen('M248 70l11 -9M249 79l15 -2'),
    'wildlife-flying-squirrel':()=>g(tree,69,180,1.15)+g(moon,279,57)+animal(196,149,1.16,false,-13)+g(speed,136,124),
    'wildlife-eagle':()=>g(school,173,188,.66)+g(tree,264,187,.55)+animal(160,132,1.2)+g(speed,99,85),
    'wildlife-bitten':()=>base+g(tree,172,159,1.06)+g(cat,87,173,.72)+animal(244,173,.94)+pen('M288 83l7 -12M293 91l13 -4'),
    'wildlife-food':()=>meadow+animal(114,172,.84)+food+g(dog,251,170,1,true),
    'wildlife-move':()=>base+g(school,103,131,.62)+g(cat,111,154,.58)+animal(256,171,.9)+pen('M198 62h48l-8 -8M246 62l-8 8'),
    'wildlife-family':()=>meadow+animal(111,172,.9)+animal(250,172,.9,true)+animal(183,182,.4)+g(heart,180,70,1.24),
    'wildlife-long-life':()=>creek+animal(181,173,1.08)+g(flower,114,172)+g(flower,251,172)+g(star,229,55),
    'wildlife-death':()=>base+g(dog,83,173,.68)+g(angel,45,-14)+animal(226,172,.56)+g(flower,287,171)
  };
  return `<svg viewBox="0 0 360 220" aria-hidden="true" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round">${art[scene]()}</svg>`;
}
