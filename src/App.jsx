import { useEffect, useState } from 'react'
import './App.css'


function App() {
  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)

  const getData = async () => {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=150`
    )
    const data = await response.json()
    setUserData(data)
    console.log(data)
  }

  useEffect(function(){
  getData()
  },[page])



  return (
    <div className="bg-gray-900 h-screen p-4 text-white overflow-auto">

      <div className="flex justify-center gap-10 mb-10 mt-10">
        <button
         className=' bg-cyan-800 border-2 rounded border-black hover:bg-fuchsia-950 h-30 w-40 text-6xl text-family: "Arial", sans-serif'
         onClick={() => {
            if (page > 1) {
              setPage(page - 1);
            }
          }}
        >
         Prev
        </button>

        <button
          className=' bg-cyan-800 border-2 rounded border-black hover:bg-fuchsia-950 h-30 w-40 text-6xl text-family: "Arial", sans-serif'
          onClick={() => {
            if (page < 10) {
            setPage(page + 1);
              }
         }}
        >
         Next
        </button>
      </div>

      {/* Images container */}
      <div className="flex flex-wrap gap-4 mt-4">
        {userData.length === 0 ? (
          <div className='bg-black'></div>
        ) : (
          userData.map((element, index) => (
            <a href={element.url} target="_blank" rel="noopener noreferrer" key={index} className="flex flex-col items-center gap-2">
              <div>
                <img
              key={index}
              src={element.download_url}
              alt={element.author}
              className="h-20 w-40 object-cover rounded"
              />
              </div>
              <h2>{element.author}</h2>
            </a>
          ))
        )}
      </div>

    </div>
  )
}

export default App