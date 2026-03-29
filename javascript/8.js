// // // // // //About the object in the js:>>
// // // // // const user={
// // // // //     name:'Abhijeet',
// // // // //     age:21,
// // // // //     emailId:'abhijeetkumar18ab@gmail.com',
// // // // //     amount:100000000,
// // // // //     'home address':'Hajipur'
// // // // // }
// // // // // console.log(user,typeof user)
// // // // // //CRUD:>>Create,Read,Update,Delete
// // // // // user.aadhar=1234
// // // // // console.log(user)
// // // // // user.amount=400000000000000
// // // // // console.log(user)
// // // // // console.log(user.name)

// // // // // delete user.aadhar
// // // // // console.log(user)

// // // // // console.log(user.name,user['name'])
// // // // // console.log(user['home address'])


// // // // // const user1={
// // // // //     name:'Abhijeet',
// // // // //     age:21,
// // // // //     emailId:'abhijeetkumar18ab@gmail.com',
// // // // //     amount:100000000,
// // // // //     'home address':'Hajipur'
// // // // // }
// // // // // const user2=user1 Copy by reference.
// // // // // user2.age=22
// // // // // console.log(user1)


// // // // const user={
// // // //     name:'Abhijeet',
// // // //     age:21,
// // // //     emailId:'abhijeetkumar18ab@gmail.com',
// // // //     amount:100000000,
// // // //     'home address':'Hajipur'
// // // // }

// // // // console.log(Object.keys(user))
// // // // console.log(Object.values(user))
// // // // console.log(Object.entries(user))


// // // // for(let key in user){ //Not recomended to use..
// // // //     console.log(key,user[key])
// // // // }


// // // // const{name,age}=user//object destructuring
// // // // console.log(name,age)

// // // // //Array desturcturing:>>
// // // // const arr=[10,20,30,40,50]
// // // // const [first,second]=arr
// // // // console.log(first,second)

// // // const user={
// // //     name:'Abhijeet',
// // //     age:21,
// // //     emailId:'abhijeetkumar18ab@gmail.com',
// // //     amount:100000000,
// // //     'home address':'Hajipur'
// // // }

// // // for(let key of Object.keys(user)){
// // //     console.log(key,user[key])
// // // }
// // // for(let value of Object.values(user)){
// // //     console.log(value)
// // // }

// // // for(let [key,value] of Object.entries(user)){
// // //     console.log(key,value)
// // // }

// // const user = {
// //    name: "Rohit",
// //    age: 20,
// //    emailId: "negi@gmail.com",
// //    amount: 3400,
// //    greeting: function(){
// //     console.log(`Strike is coming on 18 october ${this.name}`);
// //     return 20;
// //    }
// // }
// // user.greeting()

// // const user2={
// //     name:'Mohan',
// //     accno:1234
// // }
// // user2.greeting=user.greeting

// // console.log(user)
// // console.log(user2)

// // user2.greeting()


// // const user = {
// //    name: "Rohit",
// //    age: 20,
// //    emailId: "negi@gmail.com",
// //    amount: 3400,
// //    address: {
// //     city:"kotdwar",
// //     state:"Uttarkhand"
// //    }
// // }
// // console.log(user.address.city)


// // const user2=user
// // user2.name='Abhijeet Kumar'
// // console.log(user)


// // // //shallow copy
// // const user2={...user}
// // user2.name='Mohan'
// // user2.address.city='Hajipur'
// // console.log(user)
// // console.log(user2)


// //Deep Copy:>>

// // const user2=structuredClone(user)
// // console.log(user2)  
// // user2.city='Up'
// // console.log(user,user2)



// //Key:>>String || Symbol

// const sym=Symbol('id')
// const user = {
//    name: "Rohit",
//    age: 20,
//    emailId: "negi@gmail.com",
//    amount: 3400,
//    address: {
//     city:"kotdwar",
//     state:"Uttarkhand"
//    },
//    [sym]:'Hello World'
// }

// console.log(user[sym])



