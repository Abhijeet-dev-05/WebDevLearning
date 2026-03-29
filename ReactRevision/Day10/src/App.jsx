import { useState, createContext } from 'react'
import Header from './Components/Header'
import Body from './Components/Body'
import Footer from './Components/Footer'

// export const CounterContext = createContext();

export const ProductContext = createContext();

function App() {

  // const [count,setCount] = useState(0);
  const [cartItem, setCartItem] = useState(0);

  return (
    <>
      {/* <CounterContext value={{count,setCount}}> */}
      <ProductContext.Provider value={{ cartItem, setCartItem }}>
        <Header />
        <Body />
        <Footer />
      </ProductContext.Provider>
      {/* </CounterContext> */}
    </>
  )
}

export default App