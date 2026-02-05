let btn=document.querySelector('#button')
let box=document.querySelector('#box')
let body=document.querySelector('body')
let text=document.querySelector('div')
let arr=[
    {
        team: 'mumbai indians',
        primaryColor: 'blue',
        secondryColor: 'gold',
        captain:'msd'
    },
     {
        team: 'rcb',
        primaryColor: 'red',
        secondryColor: 'black',
        captain:'Kohli'
    },
     {
        team: 'pbks',
        primaryColor: 'crimson-red',
        secondryColor: 'purple',
        captain:'shreyas iyer'
    }
]
btn.addEventListener('click',function(){
    let num=Math.floor(Math.random()*arr.length)
    box.style.backgroundColor= arr[num].primaryColor
    body.style.backgroundColor=arr[num].secondryColor
    text.innerHTML=arr[num].team
})
