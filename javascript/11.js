// // // //Scope:>>
// // // //1.Global,2.Functional,3.Block


// // // let a=10
// // // const b=30

// // // function meet(){
// // //     console.log(a)
// // //     console.log(b)
// // //     let d=80
// // //     console.log(d)
// // // }
// // // console.log(d)

// // // meet()


// // //Closure Example:>>Very Huge real world usecase
// // function createCounter(){
// //     let count=0
// //     function incremnt(){
// //         count++
// //         return count 
// //     }
// //     return incremnt
// // }
// // const counter=createCounter()
// // console.log(counter())
// // console.log(counter())
// // console.log(counter())

// // // HIGHER ORDER FUNCTION(HIF)


// // function a(){
// //     function b(){
// //         return 'Abhijeet'
// //     }
// //     return b
// // }

// // const c=a()
// // console.log(c)
// // const d=c()
// // console.log(d)



// //closure
// function createbankaccount(){
//     let balance=500
//     let user={
//         deposit:function(amount){
//             if(typeof amount=='number' && amount>0){
//                 balance+=amount
//                 return balance
//             }
//         },
//         withdraw:function(amount){
//             if(typeof amount=='number' && amount<balance){
//                 balance-=amount
//                 return balance
//             }
//         },
//         getbalance:function(){
//             return balance
//         }
//     }
//     return user
// }

// const res=createbankaccount()
// console.log(res)
// const a=res.deposit(300)
// console.log(a)

// const b=res.withdraw(100)
// console.log(b)


// const c=res.getbalance()
// console.log(c)




// Higher order function


// function double(value){

//     return function execute(num){
//         return num*value;
//     }
    
// }

// const n = double(20)(5);
// console.log(n);