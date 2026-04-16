let bd = document.querySelector(".body")
bd.style.margin = '0'
let ctn = document.querySelector(".container")
ctn.style.display = 'flex'
let lft = document.querySelector(".left")
lft.style.display = 'flex'
lft.style.flexDirection = 'column'
lft.style.backgroundColor = '#fbf1e8'
lft.style.width = '22%'
lft.style.height = '680px'
lft.style.padding = '20px'

let rw = document.querySelector(".row")
rw.style.display = 'flex'
rw.style.alignItems = 'center'

let bk = document.querySelector(".book")
bk.style.width = '30px'
bk.style.height = '30px'
let gn = document.querySelector(".gen")
gn.style.display = 'flex'
gn.style.flexDirection = 'column'

let ow = document.querySelectorAll(".r")
for (let i = 0; i < ow.length; i++) {
    ow[i].style.display = 'flex'
    ow[i].style.justifyContent = 'space-between'
    ow[i].style.alignItems = 'center'
}

let se = document.querySelectorAll(".size")
for (let i = 0; i < se.length; i++) {
    se[i].style.width = '25px'
    se[i].style.height = '25px'
    se[i].style.marginTop = '15px'
}

let sk = document.querySelectorAll(".syzyk")
for (let i = 0; i < sk.length; i++) {
    sk[i].style.marginTop = '8px'
    sk[i].style.height = '6px'
    sk[i].style.width = '100%'
    sk[i].style.borderRadius = '10px'
    sk[i].style.backgroundColor = 'gray'
}

let bn = document.querySelectorAll(".brown")
for (let i = 0; i < bn.length; i++) {
    bn[i].style.height = '6px'
    bn[i].style.borderRadius = '10px'
    bn[i].style.backgroundColor = 'brown'
    bn[i].style.width = '60%'
}

let sl = document.querySelectorAll(".small")
for (let i = 0; i < sl.length; i++) {
    sl[i].style.fontSize = '15px'
    sl[i].style.marginLeft = '10px'
}
let oww = document.querySelector(".roow")
oww.style.display = 'flex'
oww.style.justifyContent = 'space-between'
let leftItems = document.querySelectorAll(".left-item")
for (let i = 0; i < leftItems.length; i++) {
    leftItems[i].style.display = 'flex'
    leftItems[i].style.alignItems = 'center'
    leftItems[i].style.gap = '10px'
}
let it = document.querySelector(".input")
it.style.padding = '7px'
it.style.borderRadius = '7px'
it.style.border = 'none'
it.style.marginBottom = '20px'
it.style.border = '1px solid gray'

let tp = document.querySelector(".top")
tp.style.marginTop = '200px'

let hdr = document.querySelector(".header")
hdr.style.width = '100%'
hdr.style.marginTop = '20px'

let buttton = document.querySelector(".bttn")
buttton.style.borderRadius = '30px'
buttton.style.height = '35px'
buttton.style.width = '35px'
buttton.style.marginLeft = '10px'
buttton.style.backgroundColor = '#8b4f20'
buttton.style.border = 'none'
buttton.style.color = 'white'
let input = document.querySelector(".it")
input.style.width = '200px'
input.style.padding = '5px'
input.style.borderRadius = '5px'
input.style.border = '1px solid gray'
let ed = document.querySelector(".end")
ed.style.marginLeft = '680px'
ed.style.marginBottom = '20px'

let ek = document.querySelector(".eki-jak")
ek.style.display = 'flex'
ek.style.alignItems = 'center'
ek.style.justifyContent = 'space-between'
ek.style.paddingLeft = '20px'
let br = document.querySelector(".bir")
br.style.display = 'flex'
br.style.alignItems = 'center'

let hdrr = document.querySelector(".headerr")
hdrr.style.fontSize = '30px'
let astyga = document.querySelector(".astyga")
astyga.style.width = '78%'

let cards = document.querySelector(".cards")
cards.style.display = 'grid'
cards.style.gridTemplateColumns = 'repeat(3, 1fr)'
cards.style.gap = '20px'
cards.style.padding = '20px'

let card = document.querySelectorAll(".card")
for (let i = 0; i < card.length; i++) {
    card[i].style.display = 'flex'
    card[i].style.backgroundColor = 'white'
    card[i].style.borderRadius = '10px'
    card[i].style.padding = '15px'
    card[i].style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)'
}

let cover = document.querySelectorAll(".cover")
for (let i = 0; i < cover.length; i++) {
    cover[i].style.width = '80px'
    cover[i].style.height = '120px'
    cover[i].style.borderRadius = '5px'
}

let info = document.querySelectorAll(".info")
for (let i = 0; i < info.length; i++) {
    info[i].style.marginLeft = '15px'
}

let tag = document.querySelectorAll(".tag")
for (let i = 0; i < tag.length; i++) {
    tag[i].style.backgroundColor = '#eee'
    tag[i].style.padding = '3px 8px'
    tag[i].style.borderRadius = '5px'
    tag[i].style.fontSize = '12px'
}

let progress = document.querySelectorAll(".progress")
for (let i = 0; i < progress.length; i++) {
    progress[i].style.display = 'flex'
    progress[i].style.justifyContent = 'space-between'
    progress[i].style.marginTop = '10px'
}

let line = document.querySelectorAll(".line")
for (let i = 0; i < line.length; i++) {
    line[i].style.height = '6px'
    line[i].style.backgroundColor = '#ddd'
    line[i].style.borderRadius = '10px'
    line[i].style.marginTop = '5px'
}

let fill = document.querySelectorAll(".fill")
for (let i = 0; i < fill.length; i++) {
    fill[i].style.height = '6px'
    fill[i].style.backgroundColor = '#8b4f20'
    fill[i].style.borderRadius = '10px'
}

document.querySelector(".w65").style.width = '65%'
document.querySelector(".w30").style.width = '30%'
document.querySelector(".w82").style.width = '82%'