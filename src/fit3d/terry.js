// Supplier and retail specifications. See docs/calibration.md
// for the different measurement protocols. All lengths here are cm.
export const blackTerry={
 gsm:400,widthStretch:30,lengthStretch:25,
 source:'https://naturesfabrics.com/products/black-heavy-organic-cotton-french-terry-fabric'
}
export const isFT400=d=>d.kind==='hoodie'&&d.mat===0&&d.weight===blackTerry.gsm

// Model the orientation of the elastic response, with no change in mean
// log compliance. Published approximate extensibility gives a ratio, not
// a modulus or a safe strain limit. The source has no bias or rib test.
export const terryRatio=blackTerry.widthStretch/blackTerry.lengthStretch

// Unstretched 1/2 chest 2.5 cm below the underarm, length and sleeve.
// The brand's size labels are independent of the US grading used here.
export const cooperTerry={
 source:'https://lynka.eu/media/fitsize/en/sa_stsu797.pdf',
 measures:{XXS:[56.5,61,56.5],XS:[59,63,57.5],S:[61.5,68,61.5],M:[64,72,63],L:[67,74,64.5],XL:[70,76,66],XXL:[73,78,67.5],XXXL:[76,80,67.5]}
}
export const relaxedTerry={
 source:'https://www.ninepine.com/collections/b2b/products/relaxed-serif-hoodie-black',
 measures:{S:{chest:123,length:68,sleeve:61.5}},
 wearer:{size:'S',height:172,waist:71.5,hip:100}
}
export const centralTerry={
 source:'https://www.theiconic.co.nz/unit-central-mens-hooded-pullover-hoodie-2602555.html',
 wearer:{size:'L',height:185,chest:107,waist:85,hip:110}
}
export const minimalTerry={
 source:'https://konnaclothing.com/product/minimal-hoodie/',
 wearer:{size:'L',height:175,kg:85},
 // Brushed variant, used in a separate dimensional check only.
 measures:{L:{chest:124,shoulder:55,length:74,sleeve:56}}
}

export function compareTerry(d){
 if(!isFT400(d))return null
 const row=cooperTerry.measures[d.size]
 if(!row)return null
 const [halfChest,length,sleeve]=row
 const reference={chest:halfChest*2,length,sleeve}
 return Object.keys(reference).map(field=>({
  field,reference:reference[field],delta:d.dims[field]-reference[field]
 }))
}

// With the Ninepine S and Konna L lengths as inputs, our settled centre
// back paths exceeded the flat inputs by 1.67 and 1.73 cm. Remove 60% of
// that mean from the *starting* drop for a supported band. Leave room for
// differences in length landmarks, knit stretch and the hood seam.
export const supportedTerryRise=.6*(1.67+1.73)/2
