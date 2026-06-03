import s from './App.module.css'
import { api } from './constants/api'
import { useState, useEffect } from 'react'
import logo from '/logo.png'

function App() {
  const [data, setData] = useState([])
  const [page, setPage] = useState("") 

  useEffect(() => {
    api.get(`/characters`).then((response) => {
      setData(response.data.items)
    }).catch((error) => {
      console.error("Deu ruim!!!", error)
    })
  }, [])
  

  return (
    <>
      <img className={s.logo} src={logo} alt="Logo Rick and Morty" />
      <div>
        <label>Search name</label>
        <input type="text" placeholder='Type the name you want' value={name} onChange={(e) => setName(e.target.value)}/>
      </div>
      <main>
        {data.map((item) => {
          return(
            <div>
              <img src={item.image} alt="" />
              <h2>{item.name}</h2>
              <h3>{item.ki}</h3>
            </div>
          )
        })}
      </main>
    </>
  )
}

export default App
