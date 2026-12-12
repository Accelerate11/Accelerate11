// Run with Node.js from anywhere. Produces two self-contained, script-free SVGs.
import { readFileSync, writeFileSync } from 'node:fs';
const asset = name => new URL('../assets/' + name, import.meta.url);
const tau = 2 * Math.PI;
const n = x => Math.round(x * 100) / 100;
const repeat = (k, fn) => Array.from({length:k}, (_, i) => fn(i)).join('');
const anim = (attr, values, secs) =>
  `<animate attributeName="${attr}" values="${values}" dur="${secs}s" repeatCount="indefinite"/>`;
const gradient = (id, stops, attrs = '', tag = 'linearGradient') =>
  `<${tag} id="${id}" ${attrs}>` + stops.map(([p,c,a=1]) =>
  `<stop offset="${p}" stop-color="#${c}" stop-opacity="${a}"/>`).join('') + `</${tag}>`;
const glow = (id, color) => gradient(id, [[0,color,.92],[.22,color,.43],[1,color,0]], '', 'radialGradient');
const path = (d, attr) => `<path d="${d}" ${attr}/>`;
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

// Outline the rigid airframe separately for the two compositions. The gaps between
// skids and legs are transparent. The foreground blades are replaced below.
const desktop = {
  name:'hero', w:2172, h:724, x:1519, y:429, ground:598,
  motors:[[1285,142,215,-1],[1880,162,199,1],[1112,326,202,1],[1840,369,218,-1]],
  shell:'M1404 310V295L1412 286L1411 278L1429 254L1431 246L1449 237L1464 237L1480 227L1490 226V207C1488 186 1583 185 1583 207V224L1615 226L1622 227L1632 234L1650 238L1661 250L1672 251L1687 261V314L1674 326L1675 338L1666 345L1624 390L1595 396L1590 411L1555 418L1530 434Q1454 436 1453 405L1423 397L1411 386L1386 388V315Z',
  arms:[
    'M1429 274L1300 227L1301 202L1330 200L1346 207L1438 246Z',
    'M1678 261L1788 232L1802 232L1827 220L1853 218L1867 243L1831 253L1802 265L1684 297Z',
    'M1154 375L1231 357L1244 354L1397 325L1401 365L1268 399L1240 399L1160 410Z',
    'M1595 341L1620 343L1741 388L1793 403L1793 451L1738 429L1595 382Z'],
  legs:[
    'M1369 374L1389 371L1402 382L1382 397L1320 511L1299 502L1314 487L1347 413Z',
    'M1394 390L1413 383L1392 437L1397 448L1320 515Q1301 526 1298 505L1367 445Z',
    'M1654 498L1667 498L1682 527L1661 535Z',
    'M1710 453L1727 449L1735 456L1732 470L1681 545Q1658 562 1657 533L1712 466Z'],
  lamp:[1493,376], side:'M816 140Q1124 5 1534 110T2087 321Q2180 512 1485 527T816 140',
  clear:'M1015 78H2071L2097 364L1910 467L1839 508L1740 513L1700 561L1644 559L1602 463L1547 447L1509 546L1400 554L1282 525L1265 445H1033L944 273Z'
};
const mobile = {
  name:'hero-mobile', w:1254, h:1254, x:621, y:822, ground:1009,
  motors:[[384,532,212,-1],[980,554,197,1],[226,717,202,1],[943,759,219,-1]],
  shell:'M507 702V687L518 675L532 645L535 639L551 629L562 628L581 618L592 617V599C592 576 686 575 686 598V615L720 618L736 629L756 631L766 644L779 645L790 655V710L776 722L777 733L767 740L721 787L696 793L690 806L653 809L632 826Q560 828 557 798L526 788L512 779L490 778V708Z',
  arms:[
    'M531 665L400 618L404 592L432 591L449 598L542 635Z',
    'M785 653L888 626L902 625L926 614L948 611L965 634L935 643L901 657L790 686Z',
    'M266 762L340 746L350 744L493 718L504 756L374 792L347 792L272 802Z',
    'M698 733L721 735L842 778L898 800L894 841L831 817L698 773Z'],
  legs:[
    'M476 765L496 762L508 775L488 789L424 907L402 895L419 881L452 804Z',
    'M498 783L515 776L488 837L485 846L424 911Q402 922 400 897L466 839Z',
    'M756 889L767 893L789 927L767 935Z',
    'M816 843L831 841L845 853L841 867L790 940Q763 957 764 931L815 858Z'],
  lamp:[597,767], side:'M49 638Q89 460 622 495T1197 744Q1233 963 547 912T49 638',
  clear:'M112 579L509 472L1027 479L1187 595L1189 740L1050 838L994 891L851 897L804 959L751 956L690 844L635 838L588 958L513 966L385 925L368 838L125 820L67 639Z'
};

// Project a spinning two-blade rotor onto its inclined disc. Each translucent
// sample represents an earlier position during a single exposure.
function rotor([x,y,r,dir], i) {
  const speed = [0.46,0.43,0.42,0.45][i];
  return `<g transform="translate(${x} ${y}) rotate(-4) scale(${r/215} ${r/215*.295})">
    <circle r="216" fill="url(#disk)" stroke="#93e9ff" stroke-opacity=".29" stroke-width="2"/>
    <g transform="rotate(${i*53+11})">
    <animateTransform attributeName="transform" type="rotate" from="${i*53+11}" to="${i*53+11+360*dir}" dur="${speed}s" repeatCount="indefinite"/>
    ${repeat(2,j=>`<g transform="rotate(${180*j})">
      ${repeat(15,k=>`<use xlink:href="#blade" opacity="${n(.094-.0055*k)}" transform="rotate(${-dir*k*3})"/>`)}
      <path d="M201 -69A213 213 0 0 1 213 6" fill="none" stroke="#cafaff" stroke-width="3.5" opacity=".63" transform="scale(1 ${dir})"/>
      <path d="M149 -137A202 202 0 0 1 190 -70" fill="none" stroke="#8edbff" stroke-width="1.8" opacity=".46" transform="scale(1 ${dir})"/>
    </g>`)}
    </g>
    <circle r="199" stroke="#cdedff" fill="none" stroke-width="2.4" opacity=".17"/>
  </g>`;
}
function motor([x,y],i) {
  const w = i<2 ? 41 : 49;
  return `<g transform="translate(${x} ${y}) scale(${w/50} ${i<2?.93:1})">
    <path d="M-47 78L-46 92Q-43 107 0 109Q44 106 47 90V75" fill="url(#metal)" stroke="#061017" stroke-width="2"/>
    <path d="M-49 38V80C-48 104 47 104 49 80V38" fill="url(#metal)" stroke="#7193a6" stroke-width="1.4"/>
    <ellipse cy="38" rx="49" ry="18" fill="#08141e" stroke="#a8cddd" stroke-width="2"/>
    <ellipse cy="39" rx="40" ry="13.5" fill="none" stroke="#cb7844" stroke-width="5" stroke-dasharray="5 6"/>
    <path d="M-26 0V27C-24 43 25 43 26 27V0" fill="url(#metal)" stroke="#1b3e51"/>
    <ellipse rx="27" ry="9" fill="url(#metal)" stroke="#d7e8f5" stroke-width="2"/>
    <path d="M-48 43V77M-44 46V80" stroke="#e5f9ff" opacity=".6"/>
    <path d="M47 43V81" stroke="#41efff" stroke-width="2"/>
    <path d="M-36 92Q0 105 36 92" stroke="#030b11" stroke-width="3" fill="none"/>
  </g>`;
}
function render(c) {
  const {w,h,x,y,motors,ground,name,legs,arms,shell,lamp,side,clear}=c;
  const png=readFileSync(asset(name+'-v2.png')).toString('base64');
  const dx = c===desktop ? 0 : -898, dy = c===desktop ? 0 : 392;
  const hover = repeat(65,i=>{
    const t=tau*i/64;
    return (i?';':'')+n(4*Math.sin(t))+' '+n(12*Math.sin(2*t)+3*Math.sin(t));
  });
  const scan = repeat(65,i=>(i?';':'')+n(43*Math.sin(tau*i/64)-6));
  const outline=[...legs,...arms,shell].map(d=>path(d,'')).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title">
<title id="title">accelerate · 感知世界，自主飞行。四旋翼无人机悬停在激光雷达点云上方。</title>
<defs>
  <image id="still" width="${w}" height="${h}" xlink:href="data:image/png;base64,${png}"/>
  ${glow('halo','3fe9ff')}${glow('amber','ff9814')}
  ${gradient('tube',[[0,'608c9f'],[.07,'223644'],[.28,'495460'],[.43,'1a232b'],[.75,'091118'],[.93,'0d1920'],[1,'05090b']],'x1="0" y1="0" x2="0" y2="1"')}
  <pattern id="weave" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 1H4M4 5H7" stroke="#78909d" stroke-width="2"/></pattern>
  ${gradient('metal',[[0,'152432'],[.05,'b4d6e9'],[.14,'425364'],[.27,'afbac2'],[.37,'637585'],[.58,'202933'],[.75,'0a141b'],[.91,'235164'],[.97,'53cce1'],[1,'153043']])}
  ${gradient('disk',[[0,'bbdef2',.01],[.32,'bbdef2',.09],[.8,'d6efff',.16],[.98,'9de6ff',.065],[1,'89e9fd',.22]],'','radialGradient')}
  ${gradient('glass',[[0,'69fbff',.08],[.22,'61e4f5',.5],[.6,'31d5f0',.22],[1,'0cc5f1',0]],'x1="0" y1="0" x2="0" y2="1"')}
  ${gradient('sky',[[0,'081621'],[.55,'0b2130'],[1,'0a2c36']],'x1="0" y1="0" x2="0" y2="1"')}
  <pattern id="grid" width="72" height="48" patternUnits="userSpaceOnUse"><path d="M0 48V0H72" stroke="#49ccf3" opacity=".13" fill="none"/><circle r="1.3" fill="#58deff" opacity=".34"/></pattern>
  <path id="blade" d="M11 -10C75 -20 125 -25 211 -10L215 4C169 8 100 24 57 12L11 8Z" fill="#d6eeff"/>
  <clipPath id="frame">${outline}</clipPath>
  <filter id="soft" x="-20%" y="-25%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="21"/></filter>
  <mask id="skyMask" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">
    <path d="${clear}" stroke="white" stroke-width="72" stroke-linejoin="round" fill="white" filter="url(#soft)"/>
    <path d="${clear}" stroke="white" stroke-width="9" stroke-linejoin="round" fill="white"/>
  </mask>
  <clipPath id="terrain"><rect x="${x-540}" y="${ground-38}" width="1030" height="210"/></clipPath>
</defs>
<use xlink:href="#still"/>
<g mask="url(#skyMask)">
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  <rect width="${w}" height="${h}" fill="url(#grid)"/>
  <ellipse cx="${x}" cy="${y}" rx="433" ry="269" fill="url(#halo)" opacity=".09"/>
</g>
<path d="${side}" stroke="#58dbf7" stroke-opacity=".28" stroke-width="1" fill="none" stroke-dasharray="2 11"/>
<path d="${side}" stroke="#71f7ff" stroke-opacity=".8" stroke-width="2.1" fill="none" stroke-dasharray="42 1958" pathLength="2000">${anim('stroke-dashoffset','0;-2000',7)}</path>
<g clip-path="url(#terrain)">
  <ellipse cy="${ground+22}" rx="118" ry="84" fill="url(#halo)" opacity=".32">
    ${anim('cx',repeat(65,i=>(i?';':'')+n(x+193*Math.tan((43*Math.sin(tau*i/64)-6)*Math.PI/180))),4)}
  </ellipse>
</g>
<g>
  <animateTransform attributeName="transform" type="translate" values="${hover}" dur="8s" repeatCount="indefinite"/>
  <g transform="translate(${x} ${y})">
    <g><animateTransform attributeName="transform" type="skewX" values="${scan}" dur="4s" repeatCount="indefinite"/>
      <path d="M-9 -5L-107 229L107 229L9 -5Z" fill="url(#glass)" opacity=".45"/>
      ${repeat(21,k=>`<path d="M${(k-10)*.7} 0L${(k-10)*10} 223" stroke="url(#glass)" stroke-width="${k===10?3:1.3}" stroke-dasharray="${k===10?'8 2':'2 3'}" fill="none">${anim('stroke-dashoffset','0;-30',1)}</path>`)}
    </g>
    <ellipse rx="65" ry="30" fill="url(#halo)" opacity=".52"/>
  </g>
  <g clip-path="url(#frame)"><use xlink:href="#still"/></g>
  <g transform="translate(${dx} ${dy})">
    <path d="M1603 391L1667 532M1696 401L1723 459" stroke="#040f19" stroke-width="21" fill="none"/>
    <path d="M1602 390L1666 531M1696 401L1723 459" stroke="#1c2934" stroke-width="15" fill="none"/>
    <path d="M1596 391L1660 532M1702 401L1729 459" stroke="#6694a9" stroke-width="2" fill="none"/>
    <path d="M1597 395L1616 437" stroke="#93a8b7" stroke-width="2" fill="none"/>
    ${[[1142,391,1238,377],[1712,395,1811,429]].map(([a,b,d,e],i)=>
      `<g transform="translate(${a+(c===mobile && i===0?10:0)} ${b}) rotate(${Math.atan2(e-b,d-a)*180/Math.PI})">
        <rect x="0" y="-19" width="105" height="38" rx="6" fill="url(#tube)"/>
        <rect x="1" y="-18" width="104" height="36" fill="url(#weave)" opacity=".27"/>
        ${[5,11,86,91].map(t=>`<rect x="${t}" y="-20" width="4" height="40" rx="2" fill="url(#tube)" stroke="#182731"/>`).join('')}
      </g>`).join('')}
  </g>
  ${motors.map(motor).join('')}
  ${motors.map(([a,b],i)=>{
    const r=i<2?40:46, t=i<2?28:44;
    return `<clipPath id="hub${i}"><path d="M${a-r} ${b+t} q${r} ${i<2?-17:15} ${2*r} 0v31q0 23 ${-r} 25t${-r} -23Z"/></clipPath>
      <use xlink:href="#still" clip-path="url(#hub${i})"/>`;
  }).join('')}
  ${motors.map(rotor).join('')}
  ${motors.map(([a,b])=>`<g transform="translate(${a} ${b})"><ellipse rx="22" ry="7.8" fill="url(#metal)" stroke="#e4f4ff" stroke-width="1.8"/><rect x="-7" y="-10" width="14" height="11" fill="url(#metal)"/><ellipse cy="-10" rx="7" ry="3" fill="#647885" stroke="white"/></g>`).join('')}
  <ellipse cx="${lamp[0]}" cy="${lamp[1]}" rx="57" ry="18" fill="url(#amber)">${anim('opacity','.15;.73;.15;.15',2)}</ellipse>
</g></svg>`;
  writeFileSync(asset(name+'-flight.svg'),svg);
}
render(desktop);
render(mobile);
