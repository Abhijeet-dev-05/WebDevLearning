// //JSON VS JS OBJECT:>>
// //json:>>javascript object notation.
// //json is understandable by every pg language
// //js object is only understand by the js
// //common data format we required b/w client and server side

// console.log('Hello Start')


// const p1 = fetch('https://api.github.com/users')//Data in gthe byte form
// // console.log(p1)
// //3 state of the promise(Object):>>1.Pending 2.Fullfilled 3.Reject


// // p1.then((data)=>{
// //     console.log(data)
// // })

// const p2 = p1.then((response) => {
//     return response.json()//It convert the byte data into the js object
// })

// p2.then((response) => {
//     const parent = document.getElementById('first')
//     for (let i = 0; i < response.length; i++) {
//         const image = document.createElement('img')
//         image.src = response[i].avatar_url
//         image.style.height = "40px"
//         image.style.width = "40px"
//         parent.append(image)
//     }

// })

// console.log('Hello End')


// const obj={
//     name:"Abhijeet",
//     usn:'1by23is006',
//     college:'Bmsit'
// }

// const jsonformat=JSON.stringify(obj)
// console.log(jsonformat)


const jsonformat=`{
    "name":"Abhijeet",
    "usn":"1by23is006",
    "college":"BMSIT"
}`

const jsobect=JSON.parse(jsonformat)
console.log(jsobect)