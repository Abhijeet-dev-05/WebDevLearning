// // // //Array in JS:>>

// // // //Aarry is not an array in js 😂

// // // marks1=10
// // // marks2=20
// // // marks3=30
// // // marks4=40//No an appropiate method to store the more number of the values.

// // // arr=[10,20,30,40,50]
// // // console.log(arr)
// // // arr[1]=100 Array is mutable in js.
// // // console.log(arr)

// // // arr.push(90)
// // // console.log(arr)

// // // arr.pop()
// // // console.log(arr)

// // // arr=[10,20,30,40,45]
// // // console.log(arr.length)

// // // arr=[10,20,30,40,true,'Abhijeet Kumar']
// // // console.log(arr)
// // // console.log(arr[4])

// // ///Adding the element in the starting of the array:>>
// // // arr=[10,20,30]
// // // arr.unshift(100)
// // // console.log(arr)
// // // arr.shift()
// // // console.log(arr)

// // //Unshift and shift is bad as it takes o(n) time complexity for the operation.


// // //Iteration of the loop:>>
// // // arr=[10,20,30,40,true,'Abhijeet Kumar']
// // // for(let i=0;i<arr.length;i++){
// // //     console.log(arr[i])
// // // }

// // // for(let val of arr){
// // //     console.log(val)
// // // }

// // //Copy by reference.
// // // const arr1=[10,20,30,40,true,'Abhijeet Kumar']
// // // const arr2=arr1
// // // arr2.push(10001)
// // // console.log(arr1)


// // //Splicing of the array:>> 
// // // const arr=[10,20,30,40,true,'Abhijeet Kumar']
// // // const arr2=arr.splice(1,4,'Rohit',1001)
// // // console.log(arr2)
// // // console.log(arr)

// // //Slicing of the array:>>
// // // const arr=[10,20,30,40,true,'Abhijeet Kumar']
// // // console.log(arr.slice(1,4))


// // const arr1=[10,20,30,40,true,'Abhijeet Kumar']
// // const arr2=['a','b','c','z']
// // // const arr3=arr1+arr2
// // // console.log(arr3,typeof arr3)

// // // const arr3=arr1.concat(arr2)
// // // console.log(arr3)
// // // console.log(arr1)

// // // const arr3=[...arr1,...arr2]
// // // console.log(arr3)


// // // //Converting the array into the string:>>
// // const arr=[10,20,30,40,true,'Abhijeet Kumar']
// // console.log(arr.toString())
// // console.log(arr.join('-'))
// // console.log(arr.indexOf(20))
// // console.log(arr.lastIndexOf(30))
// // console.log(arr.includes('Abhijeet Kumar'))


// // const arr=[10,20,30,40,true,'Abhijeet Kumar']
// // arr.sort()
// // console.log(arr)
// const arr=[10,20,30,56,101,90,22]
// // arr.sort()
// // console.log(arr)
// //Ascending:>>
// arr.sort((a,b)=>a-b)
// console.log(arr)
// //Descending:>>
// arr.sort((a,b)=>b-a)
// console.log(arr)

// const arr=[10,20,30,40,true,'Abhijeet Kumar']
// arr.reverse()
// console.log(arr)

// const arr = [10,30,50,[40,90,[60,19,99],11], 80]
// console.log(arr[3][2][2])
// const arr1=arr.flat(Infinity)
// console.log(arr1)


const arr=[10,20,30,'Abhijeet','Kumar']
console.log(arr['0'])
console.log(arr['1'])
arr.name='Rohit'
console.log(arr)

//That's why array is array not in js.

