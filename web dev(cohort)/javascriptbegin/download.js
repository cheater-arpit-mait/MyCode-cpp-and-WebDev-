let user='user is now kush'
let btn=document.querySelector('button')
let h1=document.querySelector('h1')

btn.addEventListener('click',function(){
    h1.innerHTML=user
})