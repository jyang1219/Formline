// A horizontal section through the original two-view portrait. Columns:
// portrait scanline, half-width, occiput, side plane, face plane, profile.
// Work in the reference's coordinates until the final conversion to cm.
const rows=[
 [18,3,1343,1345,1347,1347],
 [26,75,1244,1359,1410,1410],
 [43,116,1187,1360,1472,1472],
 [68,167,1133,1350,1554,1554],
 [100,202,1095,1348,1597,1597],
 [134,214,1064,1348,1614,1614],
 [162,225,1054,1344,1610,1610],
 [180,235,1041,1342,1590,1590],
 [208,238,1026,1338,1581,1581],
 [240,235,1020,1334,1592,1592],
 [267,230,1017,1332,1599,1599],
 [295,224,1018,1328,1611,1611],
 [312,220,1018,1325,1614,1614],
 [329,216,1017,1321,1609,1615],
 [349,210,1019,1318,1586,1612],
 [365,204,1022,1317,1583,1616],
 [383,202,1026,1316,1586,1626],
 [404,201,1033,1315,1592,1640],
 [428,199,1042,1315,1594,1657],
 [449,197,1051,1317,1595,1671],
 [465,196,1059,1317,1597,1675],
 [478,194,1067,1318,1598,1671],
 [489,193,1076,1318,1599,1661],
 [501,192,1081,1320,1601,1638],
 [519,191,1091,1322,1608,1642],
 [540,189,1102,1334,1611,1646],
 [556,187,1109,1340,1612,1645],
 [567,185,1114,1349,1609,1635],
 [575,183,1117,1354,1609,1639],
 [588,182,1124,1367,1610,1640],
 [605,178,1129,1383,1608,1631],
 [622,167,1142,1404,1611,1628],
 [638,151,1160,1434,1624,1634],
 [655,132,1195,1464,1637,1640],
 [672,110,1267,1492,1639,1639],
 [688,87,1360,1520,1633,1633],
 [701,63,1440,1542,1626,1626],
 [710,37,1515,1565,1612,1612],
 [714,15,1552,1570,1594,1594],
 [715,.8,1576,1577,1578,1578]
]
const {sin,cos,PI,abs,max,exp}=Math
export const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t)
const bell=(x,y)=>exp(-x*x-y*y)
export const mix=(a,b,t)=>a+(b-a)*t
// Piecewise cubic interpolation with monotone tangents at the nose and lips.
const slopes=rows.map((b,i)=>{
 const a=rows[i-1]||b,c=rows[i+1]||b
 return b.map((v,k)=>{
  const l=(v-a[k])/(b[0]-a[0]||1),r=(c[k]-v)/(c[0]-b[0]||1)
  return l*r>0?2*l*r/(l+r):0
 })
})
export function scan(y){
 let i=0
 while(i<rows.length-2&&rows[i+1][0]<y)i++
 const a=rows[i],b=rows[i+1],h=b[0]-a[0],t=(y-a[0])/h,v=1-t
 return a.map((x,k)=>x*(1+2*t)*v*v+b[k]*(1+2*v)*t*t+h*t*v*(v*slopes[i][k]-t*slopes[i+1][k]))
}
export const scanY=v=>18+697*v
export function contour(section,u){
 const [y,r,rear,side,plane,tip]=section
 const phi=(u-.5)*PI*2,theta=phi-.33*sin(phi),c=cos(theta)
 const x=r*sin(theta),a=abs(x)
 const face=smooth((y-180)/105)*smooth((674-y)/96)
 let z
 if(c>0){
  // Broad zygomatic arches and a relatively flat plane through both eyes.
  z=side+(plane-side)*c**(1-.32*face)
  const nose=23+9*smooth((y-376)/98)+27*smooth((y-482)/25)
  z+=(tip-plane)*exp(-(x*x)/(nose*nose))
  z+=face*(
    17*bell((a-41)/17,(y-479)/15)
   -7*bell((a-25)/13,(y-489)/7)
   -12*bell((a-91)/57,(y-360)/29)
   +10*bell((a-89)/33,(y-365)/16)
   +10*bell((a-105)/62,(y-326)/26)
   +15*bell((a-121)/58,(y-436)/50)
   -6*bell((a-158)/49,(y-508)/55)
   -5*bell((a-76)/21,(y-569)/17)
   +4*bell((a-23)/18,(y-548)/13))*smooth(c*4)
 }else z=side+(side-rear)*c
 // Wavy crown and a close taper toward the nape. Periodic terms keep
 // one continuous profile across the seam at the back of the head.
 const crown=smooth((265-y)/145)*smooth((y-18)/47)
 const locks=(.8*sin(11*theta+y*.042)+.8*cos(21*theta-y*.032)+.42*sin(39*theta+y*.093)+.25*cos(64*theta-y*.12))
 const bulge=crown*locks
 const nape=smooth((y-483)/166)*smooth((-c+.06)/.75)*smooth((682-y)/62)
 const jaw=smooth((y-458)/174)*smooth((-.06-c+.62)/.82)*smooth((685-y)/45)
 return [x*(1-.22*nape-.136*jaw)+bulge*4.4*sin(theta),y-bulge*5.2,z+bulge*4.4*c+22*nape,theta]
}

// Helix and lobe anchored to the profile. Positive depth points toward the nose.
const rim=[[1259,346],[1285,350],[1304,369],[1312,390],[1315,411],[1322,435],
 [1330,467],[1331,491],[1322,511],[1307,513],[1287,503],[1269,489],
 [1249,470],[1233,445],[1223,414],[1223,390],[1231,365],[1243,352]]
export function auricle(u,r){
 const t=u*rim.length,i=Math.floor(t),s=t-i
 const row=j=>rim[(i+j+rim.length)%rim.length]
 const sample=k=>{
  const a=row(-1)[k],b=row(0)[k],c=row(1)[k],d=row(2)[k]
  return b+.5*s*((c-a)+s*((2*a-5*b+4*c-d)+s*(3*(b-c)+d-a)))
 }
 const z=mix(1282,sample(0),r),y=mix(427,sample(1),r)
 const root=209+.27*(1312-z)-13*smooth((z-1290)/36)-.00125*(y-410)**2
 const x=root+10*bell((r-.85)/.14,0)-6*bell((z-1290)/23,(y-428)/34)+5*bell((r-.5)/.14,0)
 return [x,y,z]
}
