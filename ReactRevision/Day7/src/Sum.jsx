import React from "react";

const Sum = React.memo(() => {
    function Total() {
        let sum = 0
        for (let i = 1; i <= 1000; i++) {
            sum += i
        }
        return sum
    }
    let total=Total()
    console.log('Sum')
    return (
        <>
            <h1>Sum is :{total}</h1>
        </>
    )
})

export default Sum;