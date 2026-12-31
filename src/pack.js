import {colorName} from './colorway.js'
// Print and preview use exactly the same A4 canvas, including warning labels.
import { jsPDF } from 'jspdf'
import { strToU8, zipSync } from 'fflate'
import { fabrics, sizeRows, bomRows, operations, cost, forSize, hasCord, requiresQuote, detailReview, zipLabel, contrastLabel } from './model.js'
import { t, lang, unit, fmt } from './i18n.js'
import { dxf, drawPattern } from './geometry.js'
import { studioJpeg } from './studioImage.js'
import { garmentPhoto } from './fit3d/snapshot.js'

const W = 800, H = W * 297 / 210, SCALE = 2.5
const left = 52, right = W - left, full = right - left
const ink = '#1b1c1f', muted = '#63666d', edge = '#dadbdd'
const orange = '#e8582e', accent = '#bc411c', paper = '#f5f5f4', warm = '#fff2ec'
const dimension = cm => fmt(cm)+' '+unit()
const cny = n => '¥ ' + Number(n).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})
const face = '"Inter", "Inter Variable", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif'
const sections = () => [
  t('DESIGN BRIEF','款式说明'), t('MEASUREMENTS','尺寸与放码'), t('BILL OF MATERIALS','物料与成本'),
  t('CONSTRUCTION','工艺与质检'), t('PATTERN REVIEW','纸样与复核')
]

function sheet(d, index) {
  const c = document.createElement('canvas')
  c.width = Math.round(W * SCALE)
  c.height = Math.round(H * SCALE)
  const g = c.getContext('2d', {alpha:false})
  g.scale(SCALE, SCALE)
  g.imageSmoothingEnabled = true
  g.imageSmoothingQuality = 'high'
  g.textBaseline = 'middle'
  function box(x, y, w, h, color = edge) {
    g.fillStyle = color
    g.fillRect(x,y,w,h)
  }
  function rule(y, color = edge) { box(left,y,full,0.85,color) }
  function text(value,x,y,size = 14,weight = 400,color = ink,align = 'left',max = full) {
    g.font = weight+' '+size+'px '+face
    g.textAlign = align
    g.fillStyle = color
    g.fillText(String(value ?? ''), x, y, max)
  }
  // Keep words intact. CJK characters and long, unbroken identifiers wrap by glyph.
  function wrap(value,width) {
    const lines=[]
    for(const paragraph of String(value).trim().split(/\s*\n\s*/u)) {
      let line=''
      function append(word) {
        if(line && g.measureText(line+word).width>width){
          lines.push(line.trimEnd())
          line=''
        }
        if(line || word.trim()) line+=word
      }
      for(const word of paragraph.match(/[\p{Script=Han}]|[^\s\p{Script=Han}]+|\s+/gu)||[]){
        if(g.measureText(word).width>width) [...word].forEach(append)
        else append(word)
      }
      if(line) lines.push(line.trimEnd())
    }
    return lines
  }
  function prose(value,x,top,width,height,preferred=14,color=ink,weight=400,center=false) {
    let size=preferred, lines, leading
    do {
      g.font=weight+' '+size+'px '+face
      lines=wrap(value,width)
      leading=size*(center?1.3:1.48)
      if(leading*lines.length<=height || size<=9) break
      size-=.5
    } while(true)
    // Factory notes may contain more explicit line breaks than the page can hold.
    if(leading*lines.length>height) lines=wrap(String(value).replace(/\s+/gu,' '),width)
    const y=top+(center?(height-lines.length*leading)/2:0)
    lines.forEach((line,i)=>text(line,x,y+(i+.5)*leading,size,weight,color,'left',width))
  }
  function title(name,subtitle) {
    text(name,left,126,32,700,ink,'left',full)
    text(subtitle,left,164,13,400,muted)
  }
  function heading(label,y) {
    box(left,y-8,3,16,orange)
    text(label,left+13,y,16,650)
  }
  function summary(items,top) {
    const width = full/items.length
    box(left,top,full,85,paper)
    items.forEach(([label,value],i) => {
      const x=left+width*i
      if(i) box(x,top+19,1,47)
      text(label,x+16,top+24,12,450,muted)
      prose(value,x+16,top+31,width-26,47,18,ink,650,true)
    })
  }
  function table(rows,top,widths,alignments,rowHeight = 50,highlight = -1) {
    const header = 40
    const [labels,...data] = rows
    const renderRow = (row,y,h,head) => {
      let x=left
      row.forEach((v,i) => {
        const w = widths[i], align=alignments[i] ?? 'left', marked=i===highlight
        if(marked) box(x,y,w,h,head ? orange : warm)
        const color = head?'#fff':marked?accent:ink
        const weight = head||marked||i===0?600:400
        const fontSize = head?12.5:13.5
        if(align==='left') prose(v,x+9,y+3,w-15,h-6,fontSize,color,weight,true)
        else text(v,align==='right'?x+w-10:x+w/2,y+h/2+.5,fontSize,weight,color,align,w-(align==='center'?4:15))
        x += w
      })
    }
    box(left,top,full,header,ink)
    renderRow(labels,top,header,true)
    let y=top+header
    data.forEach((row,i) => {
      if(i%2) box(left,y,full,rowHeight,'#fafaf9')
      renderRow(row,y,rowHeight,false)
      y += rowHeight
      rule(y)
    })
    return y
  }
  function item(order,name,info,y) {
    text('0'+order,left,y,13,650,accent)
    text(name,left+38,y,14,650,ink,'left',111)
    text(info,left+160,y,13.5,400,muted,'left',full-160)
  }
  box(0,0,W,H+1,'#fff')
  text('Formline',left,52,25,750)
  text(' / ',left+120,52,16,400,orange)
  text(sections()[index],left+145,53,11.5,650,muted)
  text(d.code,right,52,14,650,ink,'right',210)
  rule(81,ink)
  rule(1054,ink)
  text(t('Sample draft · Patternmaker review required before cutting','打样草案 · 未经版师复核，请勿直接裁剪'),left,1083,12.5,600,accent)
  text('0'+(index+1)+'    /    05',right,1083,12,600,ink,'right')
  return {c,g,box,text,prose,title,heading,summary,table,rule,item}
}

export async function pageCanvas(d,index) {
  if (!Number.isInteger(index) || index < 0 || index >= sections().length) throw new RangeError('Invalid tech pack page')
  if (document.fonts) await document.fonts.ready
  const {c,g,box,text,prose,title,heading,summary,table,rule,item} = sheet(d,index)
  const fabric = fabrics[d.mat]
  const color = colorName(d)
  const sizes = t('US sizes ','美版尺码 ')+d.sizes.join(' / ')
  const subtitle = [d.name,color,sizes].join('    ·    ')
  const sample = t('Sample size '+d.size,'样衣码 '+d.size)
  const quantity = d.qty + t(d.qty===1?' piece':' pieces',' 件')
  const m = d.dims
  const pants=d.kind==='pants',tee=d.kind==='tee',sweater=d.kind==='sweater'
  if (index === 0) {
    title(d.name,[sample,color,sizes].join('    ·    '))
    const photos = []
    for (const view of [0,2]) photos.push(await garmentPhoto(d,view,'4:5'))
    const pw = (full-16)/2, ph = pw*1.25
    photos.forEach((photo,i) => {
      const x = left+i*(pw+16)
      g.drawImage(photo,x,196,pw,ph)
      text(i?t('Back view','背面'):t('Front view','正面'),x,645,13.5,600)
      text(i?'02':'01',x+pw,645,11,600,muted,'right')
    })
    text(t('3D fit preview of the sample size. Follow the size chart and sewing instructions for construction.',
      '图示为当前样衣码的三维试穿效果。制作请以尺寸表与工艺要求为准。'),left,678,12.5,400,muted)
    summary([[t('Main fabric','主面料'),fabric.name],[t('Fabric weight','克重'),d.weight+' g/m²'],
      [t('Seam allowance','主缝份'),dimension(d.seam)],[t('Order quantity','询价数量'),quantity]],705)
    heading(t('Sample specifications','打样要求')+'   /   '+d.size,824)
    const specs=pants
      ? [[t('Waist','腰围'),m.waist],[t('Hip','臀围'),m.hip],[t('Front rise','前浪'),m.rise],[t('Inseam','内长'),m.inseam]]
      : [[t('Length','衣长'),m.length],[t('Chest','胸围'),m.chest],[t('Shoulder','肩宽'),m.shoulder],[t('Sleeve','袖长'),m.sleeve]]
    text(specs.map(([label,value])=>label+' '+dimension(value)).join('     ·     '),left,861,15,600)
    const lengths=pants?t('Front rise includes the '+dimension(m.band)+' waistband. Measure waist relaxed.','前浪含 '+dimension(m.band)+' 成品腰头。腰围为自然松量下的成衣腰围。'):
      tee?t('Measure the '+dimension(m.band)+' neckband folded. Measure length from the high shoulder point.','领口罗纹对折后高 '+dimension(m.band)+'。衣长由肩颈高点量至下摆。'):
      t('Body and sleeve lengths include '+dimension(m.band)+' of ribbing. See page 2 for grading and tolerances.',
      '袖长与衣长已包含 '+dimension(m.band)+' 成品罗纹。其余尺寸、公差与放码见第 2 页。')
    text(lengths,left,895,13.5,450,muted)
    text([color,fabric.composition,t('Confirm swatches and shrinkage before sampling.','出样前确认实物色卡和缩率。')].join('    ·    '),left,937,13.5,450,muted)
    rule(994)
    text(t('Details','当前配置'),left,1018,13,600)
    const details=pants?[t('Elastic waistband','松紧腰头'),t('No pockets','无口袋'),t('Turned hems','脚口折边')]:
      tee?[t('Crew neck','圆领'),t('Rib neckband','罗纹领口'),t('Short sleeves','短袖'),t('Coverstitched hems','袖口与下摆绷缝')]:
      sweater?[t('Crew neck','圆领'),t('Rib neckband','罗纹领口'),t('Long sleeves','长袖'),t('Ribbed cuffs and hem','罗纹袖口及下摆')]:
      [d.pocket?(d.design?.closure==='zip'?t('Split pocket','分体袋'):t('Kangaroo pocket','袋鼠兜')):t('No pocket','无口袋'),
       d.embroidery?t('Tonal left chest embroidery','左胸同色刺绣'):t('No embroidery','无刺绣'),
       t('Lined hood','双层连帽'),t('Ribbed cuffs and hem','罗纹袖口及下摆')]
    if(d.kind==='hoodie')details.push(hasCord(d)?t('Drawcord','抽绳'):t('No drawcord','无抽绳'))
    if(zipLabel(d))details.push(zipLabel(d))
    if(contrastLabel(d))details.push(contrastLabel(d))
    prose(details.join('   /   '),left+95,998,full-95,46,13.5,ink,450,true)
  }
  if (index === 1) {
    title(t('Measurements & grading','成衣尺寸与放码'),subtitle)
    const rows = sizeRows(d), n = d.sizes.length
    const widths = [116,142,...d.sizes.map(()=>(full-116-142-62)/n),62]
    text(t('Finished garment','成衣净尺寸')+'   /   '+sample,left,216,15,650)
    text(t('Unit','单位')+'   '+unit(),right,216,13,500,muted,'right')
    const end = table(rows,237,widths,['left','left',...Array(n+1).fill('center')],49,rows[0].indexOf(d.size))
    text(t('The highlighted column is the sample. Tolerances apply above and below each measurement.',
      '高亮列为样衣码，公差为单项测量值允许的正负偏差。'),left,end+26,12.5,450,muted)
    heading(t('Measuring the sample','样衣测量要求'),802)
    item(1,t('Lay flat','平铺测量'),t('Smooth the seams without stretching the ribbing or elastic.','成衣自然平放，整理接缝，避免人为拉伸罗纹及弹性部位。'),849)
    rule(875)
    item(2,t('Widths','区分口径'),pants?t('Double flat widths for waist and hip. Measure leg girths on one leg only.','腰围与臀围为平量值的两倍。腿围、膝围及脚口围均量单条裤腿一周。'):t('Double flat widths for chest and hem. Measure the cuff flat, once.','胸围和下摆围为平量值的两倍。袖口宽为单侧平量值，不乘二。'),905)
    rule(931)
    item(3,t('First sample','首样复核'),t('Verify measuring points, grade rules and tolerances. Record actual values.','请版师核对测量点、放码差和公差，并记录样衣实测值。'),961)
    rule(987)
    text(t('Reviewed by','版师签字'),left,1018,13,500,muted)
    box(left+100,1027,215,1)
    text(t('Date','复核日期'),left+375,1018,13,500,muted)
    box(left+455,1027,full-455,1)
  }
  if (index === 2) {
    title(t('Materials & cost estimate','物料清单与成本估算'),subtitle)
    summary([[(requiresQuote(d)?t('Unit subtotal','单件小计'):t('Unit cost','单件估价'))+' · '+d.size,cny(cost(d))],[t('Order quantity','询价数量'),quantity],
      [(requiresQuote(d)?t('Order subtotal','整单小计'):t('Order estimate','整单估价'))+' · CNY',cny(cost(d)*d.qty)]],199)
    const rows = bomRows(d)
    const end = table(rows,309,[116,265,94,112,109],['left','left','right','right','right'],Math.min(49,424/(rows.length-1)))
    text((requiresQuote(d)?t('Unit subtotal excluding unquoted items','单件小计（不含另询价项目）'):t('Unit total','单件合计'))+' · CNY',left+12,end+28,14,650)
    text(cny(cost(d)),right-12,end+28,17,700,accent,'right')
    rule(end+54,ink)
    heading(t('Fabric & pricing assumptions','主布与核价说明'),850)
    text([fabric.name,fabric.composition,d.weight+' g/m²',color].join('     /     '),left,892,15,550)
    prose(t('Estimates use size '+d.size+' for every piece. All prices are in Chinese yuan (CNY). Check fabric width, shrinkage, marker layout and waste before quoting. Confirm minimum order, sample fees, tax and shipping with the factory.',
      '表内用量及金额均按 '+d.size+' 码单件估算，币种为人民币。布料用量需根据实测幅宽、缩率、排料及损耗复算。请工厂另行确认起订量、打样费、税费和物流费用。'),left,919,full,85,14,muted)
    text(contrastLabel(d)?t('Gross fabric assumes one color. Confirm the split and extra charges with your supplier.','布料合计按单色估算，分色用量与拼色费用请向供应商确认。'):t('For inquiry only. Final pricing requires an agreed quote.','估算金额仅用于询价，最终以双方确认的报价单为准。'),left,1015,13,600,accent)
  }
  if (index === 3) {
    title(t('Construction & quality checks','制作工艺与质检'),subtitle)
    const steps=operations(d)
    table(steps,197,[119,322,255],['left','left','left'],Math.min(49,395/(steps.length-1)))
    heading(t('Packing & sample inspection','包装与出样检查'),662)
    prose(t('Check all labels against the garment. After pressing, trim threads and verify symmetry and measurements. Bag each size separately. Include actual measurements and any changes to construction.',
      '请核对主标、洗标、尺码贴与实物。整烫后检查线头、左右对称性及关键尺寸，按尺码分装防尘袋。寄样时请附实测记录和工艺调整说明。'),left,684,full,56,13.5)
    rule(750)
    heading(t('Fit notes','试穿批注')+'   /   '+d.size,775)
    const fit=pants
      ? [[t('Body waist','人体腰围'),d.bodyWaist],[t('Body hip','人体臀围'),d.bodyHip],
         [t('Waist ease','腰围松量'),m.waist-d.bodyWaist],[t('Hip ease','臀围松量'),m.hip-d.bodyHip]]
      : [[t('Body chest','人体胸围'),d.body],[t('Garment chest','成衣胸围'),m.chest],[t('Ease','松量'),m.chest-d.body]]
    text(fit.map(([label,value])=>label+' '+dimension(value)).join('     /     '),left,805,13.5,500)
    prose(d.notes || t('Add fit feedback after reviewing the first sample.','暂无批注。收到首件样衣后补充试穿反馈。'),left,820,full,75,13.5)
    rule(900)
    heading(t('Factory notes','工厂备注'),925)
    prose(d.instructions || t('Submit a sample for approval before production.','暂无额外要求。生产前请先提交样衣供确认。'),left,943,full,100,13.5)
  }
  if (index === 4) {
    title(t('Pattern review','纸样参考与打样复核'),subtitle)
    const pattern = document.createElement('canvas')
    pattern.width = Math.round(full*SCALE)
    pattern.height = Math.round(546*SCALE)
    drawPattern(pattern,d,'none',1,true,false)
    g.drawImage(pattern,left,198,full,546)
    pattern.width=0
    text(sample+t('    /    Not to scale    /    DXF in mm','    /    本页非等比例    /    DXF 单位 mm'),left,765,12.5,500,muted)
    text(t('Seam allowance','主缝份')+'  '+dimension(d.seam),right,765,12.5,550,ink,'right')
    rule(792)
    heading(t('Check before approval','交版前逐项确认'),825)
    item(1,t('Patterns','纸样与尺寸'),t('Check seam lengths, notches, cut counts, grainlines and grading.','逐片核对缝合边长、对位记号、裁片数量、丝缕方向及放码。'),870)
    item(2,t('Construction','工艺与辅料'),
      detailReview(d)?t('Draft selected details separately. Confirm cuts, placement and allowances.','另行制版补齐所选细节，并核对裁片、位置和缝份。'):
      pants?t('Check elastic stretch over hips, rise curves and matching leg lengths.','确认松紧带拉伸后可过臀，复核前后裆弧及左右裤腿长度。'):
      tee?t('Check neckband stretch, shoulder seams and hem turn-ups.','确认领口罗纹伸缩，复核肩缝与袖口、下摆折边。'):
      sweater?t('Check neckband, cuff and hem stretch, recovery and seam allowances.','确认领口、袖口和下摆罗纹的伸缩、回弹及缝份。'):
      d.embroidery?t('Confirm artwork, placement, hood overlap, rib stretch and seam allowances.','确认绣花图稿与位置，复核帽口搭位、罗纹伸缩和缝份。'):
      t('Confirm hood overlap, rib stretch, seam allowances and trim specifications.','复核帽口搭位、罗纹伸缩、缝份及辅料规格。'),909)
    item(3,t('Sample','面料与成衣'),t('Test shrinkage and approve the physical sample before bulk production.','测试缩水率并复核实样。封样确认后再安排量产。'),948)
    box(left,981,full,53,warm)
    text(detailReview(d)?t('Base DXFs omit design-specific splits and placements. Revise and approve a sample before cutting.','基础 DXF 未包含款式分割及工艺定位，请版师补齐、打样并确认后再裁剪。'):t('This diagram and the DXFs are for review only. Do not scale, cut or send directly to production.',
      '本页与配套 DXF 仅供版师二次制版参考。请勿按图缩放裁剪或直接下机生产。'),left+15,1008,13,600,accent,'left',full-30)
  }
  return c
}

function imageBytes(canvas) {
  return new Promise((resolve,reject) => {
    canvas.toBlob(blob => {
      if(!blob) return reject(new Error(t('Could not encode the image','无法编码图片')))
      blob.arrayBuffer().then(bytes => resolve(new Uint8Array(bytes)), reject)
    },'image/jpeg',.96)
  })
}

export async function makePdf(d) {
  const pdf = new jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true})
  const language=lang(),units=unit()
  pdf.setProperties({author:'Formline',title:'Formline '+d.code+' - '+t('Sample tech pack','打样工艺单'),subject:t('Draft for pattern review','打样草案，需版师复核')})
  for (let i=0;i<sections().length;i++) {
    const canvas = await pageCanvas(d,i)
    const jpeg = await imageBytes(canvas)
    canvas.width = 0 // release each print-size backing store before rendering the next
    // Do not mix units or languages if the user changed either during export.
    if(language!==lang()||units!==unit()) throw new Error(t('Settings changed during export','导出期间设置发生变化'))
    if (i) pdf.addPage()
    pdf.addImage(jpeg,'JPEG',0,0,210,297)
  }
  return pdf.output('blob')
}

function csv(rows) {
  const escape = value => {
    let s=String(value??'').replace(/\u0000/g,'')
    // Quoted cells may still be interpreted as formulas when opened in a spreadsheet.
    if (/^[\s\u200B-\u200F\uFEFF]*[=+@＝＋＠\-－]|^[\r\n\t]/u.test(s)) s="'"+s
    return '"'+s.replace(/"/g,'""')+'"'
  }
  return strToU8('\uFEFF'+rows.map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n')
}

export async function makePack(d,keys) {
  const language=lang(),units=unit()
  const files = {}
  if(keys.includes('pdf')) files['Tech-Pack.pdf'] = [new Uint8Array(await (await makePdf(d)).arrayBuffer()),{level:0}]
  if(keys.includes('sizes')){
    const rows=sizeRows(d)
    rows[0][0]+=' ('+unit()+')'
    files['Sizes.csv']=csv(rows)
  }
  if(keys.includes('bom')){
    const rows=bomRows(d)
    rows[0][2]+=t(' (size '+d.size+')',' ('+d.size+' 码)')
    rows[0][3]=t('Rate (CNY)','单价 (CNY)')
    rows[0][4]=t('Total (CNY)','金额 (CNY)')
    files['BOM.csv']=csv(rows)
  }
  if(keys.includes('pattern')){
    files['Pattern.dxf'] = strToU8(dxf(d))
    for(const size of d.sizes){
      if(size!==d.size) files['patterns/'+size+'.dxf'] = strToU8(dxf(forSize(d,size)))
    }
  }
  if(keys.includes('photo')) {
    const photo=await studioJpeg(d)
    files['Photo.jpg'] = [new Uint8Array(await photo.arrayBuffer()),{level:0}]
  }
  if(language!==lang()||units!==unit()) throw new Error(t('Settings changed during export','导出期间设置发生变化'))
  if(!Object.keys(files).length) throw new Error(t('Select at least one item','请至少选择一项资料'))
  return new Blob([zipSync(files,{level:6})],{type:'application/zip'})
}
