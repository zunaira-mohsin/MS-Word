let plus = document.getElementById('plus')
let minus = document.getElementById('minus')
let para = document.getElementById('para')
let bold = document.getElementById('bold')
let color = document.getElementById('color')
let background = document.getElementById('background')
let clear = document.getElementById('clear')
let italic = document.getElementById('italic')
let underline = document.getElementById('underline')
let font = document.getElementById('font')
let size = 1;

plus.addEventListener('click', ()=>{
   size += 0.1;
para.style.fontSize =  size + 'em';
})

minus.addEventListener('click',()=>{
    size -= 0.1;
    if(size < 0.1)size = 0.1
para.style.fontSize = size + 'em'
})

bold.addEventListener('click',()=>{
  para.style.fontWeight = 'bold'  
})

background.addEventListener('click',()=>{
   document.body.style.backgroundColor = background.value
})

color.addEventListener('click',()=>{
   para.style.color = color.value 
})

clear.addEventListener('click',()=>{
   para.style = 'none'
})

italic.addEventListener('click',()=>{
   para.style.fontStyle = 'italic'
})

underline.addEventListener('click',()=>{
   para.style.textDecoration = 'underline'
})

font.addEventListener('click',()=>{
   para.style.fontFamily = font.value
})