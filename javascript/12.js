// forEach,filter,map,reduce,set:>>Very Important methods in the javascript:>>
//  const arr=[10,20,30,40,50,60,70]
//  sum=0
// // // // // // arr.forEach((number,index,arr)=>{
// // // // // //     console.log(number,index,arr)
// // // // // // })


// // // // // arr.forEach((number)=>{
// // // // //     sum+=number
// // // // // })

// // // // // console.log(sum)


// // // // const arr=[10,20,30,40,50,60,70,23]


// // // // const newArr=arr.filter((number)=>number%2!=0)
// // // // console.log(newArr)


// // // const arr=[10,20,30,40,50,60,70,23]

// // // const newArr=arr.map((num)=>num*2)
// // // console.log(newArr)



// // const arr=[10,20,30,40,50,60,70,23]
// // const a1=arr.map((num)=>num)
// // console.log(a1)



// //Real World Usecases:>>
// const products = [
//   // Electronics
//   { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
//   { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
//   { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
//   { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },
//   { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },

//   // Books
//   { id: 6, name: "The Hobbit", category: "Books", price: 25, inStock: true },
//   { id: 7, name: "A Brief History of Time", category: "Books", price: 30, inStock: true },
//   { id: 8, name: "Dune", category: "Books", price: 28, inStock: false },

//   // Appliances
//   { id: 9, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false },
//   { id: 10, name: "Blender", category: "Appliances", price: 80, inStock: true },
//   { id: 11, name: "Toaster", category: "Appliances", price: 45, inStock: true },
//   { id: 12, name: "Microwave Oven", category: "Appliances", price: 220, inStock: true },

//   // Clothing
//   { id: 13, name: "T-Shirt", category: "Clothing", price: 20, inStock: true },
//   { id: 14, name: "Jeans", category: "Clothing", price: 60, inStock: false },
//   { id: 15, name: "Jacket", category: "Clothing", price: 110, inStock: true },

//   // Home Goods
//   { id: 16, name: "Desk Lamp", category: "Home Goods", price: 35, inStock: true },
//   { id: 17, name: "Scented Candle", category: "Home Goods", price: 15, inStock: true },
//   { id: 18, name: "Picture Frame", category: "Home Goods", price: 22, inStock: false },

//   // Groceries
//   { id: 19, name: "Organic Apples", category: "Groceries", price: 5, inStock: true },
//   { id: 20, name: "Artisan Bread", category: "Groceries", price: 8, inStock: true }
// ];

// // const newArr=products.filter((product)=>product.price>100).sort((a,b)=>b.price-a.price).map((product)=>({name:product.name,price:product.price}))
// // console.log(newArr)


// // const newArr=products.map((product,index,arr)=>({name:product.name,price:product.price}))
// // console.log(newArr)



// // const totalprice=products.reduce((accumalator,currentvalue)=>{
// //     return accumalator+currentvalue.price
// // },0)

// // console.log(totalprice)



// // const arr=[10,20,30,10,30,54,54,32,10,98,65,20]

// // const st=new Set(arr)
// // console.log(st)

// // console.log(st.has(20))
// // console.log(s1.has(23));
// // s1.delete(10);
// // s1.clear();
// // console.log(s1);


// // const email = ["ro@gm","ra@gm","mo@gm","ro@gm"];

// // // const uniqueEmail = [...new Set(email)];
// // // console.log(uniqueEmail);

// // const s1 = new Set(email);

// // for(let num of s1){
// //     console.log(num);
// // }





// // map;
// const m1 = new Map([
//     ["Rohit", 40],
//     [2, "Rohit"],
//     [true, 11],
//     [[10,30,11], "Mohit"]
// ]);


// m1.set({name:"Manish",age:20}, false);

// // console.log(m1.size);

// for(let [keys,value] of m1){
//     console.log(keys, value);

// }