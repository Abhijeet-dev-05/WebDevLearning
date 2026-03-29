// //Heart of the javascript:>>
// //Async and Await
// //async function always return promise:>>
// // async function greeet() {
// //     // return 'Abhijeet'

// //     return new Promise((resolve,reject)=>{
// //         resolve('Abhijeet')
// //     })
// // }

// // console.log(greeet())


// // const resopnse=await fetch('https://api.github.com/users')
// // const data=await resopnse.json()
// // console.log(data)

// // console.log('Kaise ho')


// // async function fetching() {
// //     console.log('Hello World')
// //     const resopnse=await fetch('https://api.github.com/users')
// //     const data=await resopnse.json()
// //     console.log(data)
// // }
// // fetching()
// // console.log('kaise ho')


// //Project:>>

// async function github() {
//     try {
//         const resopnse = await fetch('https://api.github.com/users')
//         if(!resopnse.ok){
//             throw new Error('Data is not present')
//         }
//         const data = await resopnse.json()

//         const parent = document.getElementById('first')
//         for (let user of data) {
//             const element = document.createElement("div");
//             element.classList.add("user");

//             const image = document.createElement('img');
//             image.src = user.avatar_url;

//             const userName = document.createElement('h2');
//             userName.textContent = user.login;

//             const anchor = document.createElement('a');
//             anchor.href = user.html_url;
//             anchor.textContent = "Visit Profile";

//             element.append(image, userName, anchor);
//             parent.append(element);

//         }
//     }
//     catch(error){
//         console.log(error)
//     }
// }

// github()



async function userDetail(params) {
    
    // const comment = await fetch("userComment");
    // const photos = await fetch("userPhoto");
    // const chat = await fetch("chat");

    const [comment,photos,chat]= await Promise.all([fetch("userComment"),fetch("photo"),fetch("chat")]);
}