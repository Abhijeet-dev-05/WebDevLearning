import React, { useState } from 'react'
import axios from 'axios'

function App() {
  let [username, setUsername] = useState('')
  let [age, setAge] = useState('')
  let [city, setCity] = useState('')
  // async function getRes() {
  //   // const res=await fetch("http://localhost:1000/")
  //   // const data=await res.json()
  //   // console.log(data)
  //   axios.get("http://localhost:1000/")
  //     .then((e) => {
  //       console.log(e.data)
  //     })
  //     .catch((e) => {
  //       console.log(e)
  //     })
  // }

  async function getRes() {
    axios.post('http://localhost:1000/', {
      username,
      age,
      city
    }).then((e) => {
      console.log(e.data)
    }).catch((e) => {
      console.log(e)
    })
  }



  return (
    <div>
      {/* <button onClick={() => getRes()}>Send</button> */}
      <input
        type="text"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="text"
        placeholder="age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="text"
        placeholder="city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={() => getRes()}>
        send
      </button>

    </div>
  )
}

export default App
