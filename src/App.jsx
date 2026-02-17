import React, { useEffect, useState } from 'react'

const App = () => {
  const [data, setData] = useState([])
  const [searchInput, setSearchInput] = useState("")
  const [search, setSearch] = useState("")

  const getData = async (API) => {
    const res = await fetch(API)
    const myData = await res.json()
    setData(myData)
  }

  useEffect(() => {
    getData("https://jsonplaceholder.typicode.com/todos")
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSearch(searchInput)
  }

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='p-8 min-h-screen bg-gradient-to-br from-black via-gray-900 to-black'>
  <form onSubmit={handleSubmit} className="flex flex-wrap justify-center gap-4 mb-12">
    <input type="search" placeholder="Enter todo title" className="p-3 cursor-pointer rounded-xl border border-gray-400 w-60 outline-none bg-gray-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-white/40 transition" value={searchInput} onChange={(e) => setSearchInput(e.target.value)}/>
    <button type="submit" className="p-3 cursor-pointer bg-blue-800 hover:bg-blue-900 text-white rounded-xl font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.6)]">Submit</button>
  </form>

  <div className='flex flex-wrap gap-8 justify-center'>
    {filteredData.map((item) => (
      <div key={item.id} className='w-[420px] py-8 px-6 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] hover:-translate-y-1 transition-all duration-300 border border-white/10'>
        <h1 className='text-blue-400 text-2xl font-bold drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]'>ID: {item.id}</h1>
        <h1 className='text-yellow-400 text-2xl font-bold drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]'>User ID: {item.userId}</h1>
        <p className='mt-2 opacity-90 font-semibold'>Title: {item.title}</p>
        <p className="mt-3 font-semibold">
          <span className="text-white">Completed: </span>
          <span className={item.completed ? 'text-green-500' : 'text-red-500'}>{item.completed ? 'True' : 'False'}</span>
        </p>
      </div>
    ))}
  </div>
</div>
  )
}

export default App