// // //Event:>>Mouse move,click,doubleclick
// // //Event Listner:>>Listening the event(click)
// // //Event Action:>>Strike is coming



// // function handleClick(){
// //     const h1=document.getElementById('h1')
// //     h1.textContent='Strike is coming'
// // }


// const element=document.getElementById('h1')


// // element.onclick=function handleClick(){
// //     element.textContent='Strike is coming'
// // }

// // element.onclick=function handleClick(){
// //     element.textContent='Strike is Going'
// // }

// //Override it above two function to each other(Not Recomended)


// element.addEventListener('click',()=>{
//     element.style.color='brown'
// })

// element.addEventListener('click',()=>{
//     element.textContent='Strike is coming'
// })


// const element=document.getElementById('child1')
// element.addEventListener('click',()=>{
//     element.textContent='I am clicked'
// })


const element=document.getElementById('parent')
// for(let child of element.children){
//     child.addEventListener('click',()=>{
//         child.textContent='I am clicked'
//     })
// }

function handleClick(e){
    e.target.textContent='I am clicked'
}

// element.addEventListener('click',(e)=>{
//     // console.log(e.target)
//     e.target.textContent='I am clicked'
// })
element.addEventListener('click',handleClick)
element.removeEventListener('click',handleClick)








// const grandparent = document.getElementById("grandparent");
// grandparent.addEventListener('click',(e)=>{
//     console.log(e.target);
//     // console.log("GrandParent is clicked");
// },false)

// const parent = document.getElementById("parent");
// parent.addEventListener('click',(e)=>{
//     // console.log(e);
//     // console.log("Parent is clicked");
// },false)

// const child = document.getElementById("child");
// child.addEventListener('click',(e)=>{
//     // console.log(e);
//     // e.stopPropagation();
//     // console.log("child is clicked");
// },false)


// //Capturing phase
// //Target Phase
// //Bubble phase

// //Capturing phase on hai to:>>Top to down jayega(cpaturing phase me hi event listener trigger ho jayega)
// //Capturing phase off hai to:>>Down to top jayega(bubbling phase me hi event listener trigger ho jayega)
