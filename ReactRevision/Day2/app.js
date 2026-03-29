// const element=<h1>Hello Coder Amry</h1>
// const root=ReactDOM.createRoot(document.getElementById('root'))
// root.render(element)


//React Component:>>


// function App(name){
//     return(
//         <h1>Hello Coder Army {name}</h1>
//     )
// }

// const courses=['HTML','CSS','JS','REACT']

// const element=(
//     <ul>
//         {courses.map((course)=><li>{course}</li>)}
//     </ul>
// )



// function App(props){
//     return(
//         <h1>Hello Coders {props.name} {props.age}</h1>
//     )
// }

// const element=<App name='Abhijeet' age={30}></App>

function Header({name}){
    return(
        <h1>Header Part {name}</h1>
    )
}


function Main({user}){
    return(
        <h2>Main Part {user.age} {user.address}</h2>
    )
}


function Footer(){
    return(
        <h1>Footer Part</h1>
    )
}



function App(){
    return(
        <>
        <Header name='Abhijeet'></Header>
        <Main user={{age:30,address:"Hajipur"}}></Main>
        <Footer></Footer>
        </>
    )
}



const root=ReactDOM.createRoot(document.getElementById('root'))
root.render(<App></App>)


