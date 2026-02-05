let btn=document.querySelector('button')
let main=document.querySelector('main')

btn.addEventListener('click',function(){
    let div=document.createElement('div')
    let x=Math.random()*100
    let y=Math.random()*100

    div.style.height='50px' 
    div.style.width='50px'
    div.style.position='absolute'
    div.style.backgroundColor='red'
    
    div.style.left=x+'%'
    div.style.top=y+'%'
    
    main.appendChild(div)
    
})