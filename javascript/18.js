//Callback hell in js:>>
//Problem:>>1.Code Readability 2.Debugging issue


function placeOrder(Callback){
    console.log('Payement is in progress')
    setTimeout(()=>{
        console.log('Payment recieved and order get placed')
        Callback()

    },3000)
}

function preparingOrder(Callback){
    console.log('Your food preparation started')
    setTimeout(()=>{
        console.log("Your order is now prepared");
        Callback()
    },3000)
}


function pickupOrder(Callback){
    console.log('Delivery boy is on way to pickup order')
    setTimeout(()=>{
        console.log("I have picked up the order");
        Callback()
    },3000)
}

function deliverOrder(){
    console.log('I am on my way to deliver order ')
    setTimeout(()=>{
         console.log("Order delivered succesfully");
    },3000)
}

placeOrder(()=>{
    preparingOrder(()=>{
        pickupOrder(()=>{
            deliverOrder()
        })
    })
})