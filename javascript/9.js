// //Lecture on the function:>>

// // function greeting(){
// //     console.log('Hello World')
// // }
// // greeting()


// // function addnumber(num1,num2,num3=0,num4=0){
// //     return num1+num2+num3+num4
// // }
// // console.log(addnumber(1,2))
// // console.log(addnumber(1,2,3))
// // console.log(addnumber(1,2,3,4))

// // function addnumber(...num){//rest operator
// //     let sum=0
// //     for(let val of num){
// //         sum+=val
// //     }
// //     return sum
// // }
// // console.log(addnumber(1,2,3,4,5,6,7,8,9,10))

// // const arr=[1,2,3,4,5,6,7,8]
// // const [first,second,...num]=arr//rest operator
// // console.log(first,second,num)


// // const arr1=[10,20,30,40,50]
// // const arr2=[90,80,70,60,50]
// // const arr3=[...arr1,...arr2]
// // console.log(arr3)


// //One more way to decalre the function:>>

// // let addnumber=function(num1,num2){
// //     return num1+num2
// // }
// // console.log(addnumber(10,20))

// // let addnumber=(num1,num2)=>{
// //     return num1+num2
// // }
// // console.log(addnumber(10,20))

// // let addnumber=(num1,num2)=>num1+num2
// // console.log(addnumber(10,20))

// // let square=num=>num*num
// // console.log(square(2))

// // const greeting = ()=> {
// //     return {
// //         name:"Rohit",
// //         age:20,
// //     }
// // }

// // console.log(greeting())


// // const greeting=()=>({ name:"Rohit",age:20})
// // console.log(greeting())

// // let arr=[10,20,30,40,50,60]
// // arr.sort((a,b)=>b-a)
// // console.log(arr)

// //IIFE(Immediately invoked function:>>)


// //(function definition)(function call)
// // (function greeting(){
// //     console.log('Hello World')
// // })();


// // (()=>{
// //     console.log('Abhijeet Kumar')
// // })();

// //Callback Function:>>Very Important concept:>>
// //Passing function as an argument to another function...

// // function meet(Callback){
// //     console.log('Meet Function')
// //     Callback()
// //     console.log('Hello World')
// // }

// // function greet(){
// //     console.log('Greet Function')
// // }

// // // meet(greet())
// // meet(greet)


// function blinkitOrderPlaced(){
//     console.log("We have started packing your Order");
// }
// function zomatoOrderPlaced(){
//     console.log("We have started preparing your food");
// }

// function payment(amount,callback){
//     console.log(`${amount} payment has initilized`)
//     console.log("Payment is received");
//     callback();

//     // GST: Government
//     // Rider ko kitna payment dena
//     // company ko kitna 
// }

// payment(100,blinkitOrderPlaced)
// payment(1000,zomatoOrderPlaced)