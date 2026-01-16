import React, { useState } from 'react'
import { setQuery } from '../Redux/Features/SearchSlice'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [input, setInput] = useState("")
  const dispatch = useDispatch()

  function getData() {
    dispatch(setQuery(input))
    setInput("")
  }

  return (
    <div className='navbar w-full flex items-center justify-between py-5 px-10'>
      <h1 className='text-4xl font-bold tracking-wide cursor-pointer'>Media <span className='text-blue-500 tracking-wide cursor-pointer'> App</span></h1>

      <div className='flex items-center gap-10'>
        <Link to="/collection" className='flex items-center gap-3 text-xl font-bold tracking-wider cursor-pointer bg-white/70 text-black px-4 py-2 rounded-full hover:bg-white/60 transition-all duration-300 ease-in-out text-decoration-none'><i className="text-blue-600 text-2xl ri-archive-stack-line font-light"></i> Collections</Link>
        <div className='searchbar flex items-center gap-3 border border-blue-600 rounded-full overflow-hidden'>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className='px-8 py-3 w-full border-none outline-none text-xl text-white/70'
            type="text"
            placeholder='Type Anything...'
            required
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getData()
              }
            }}
          />

          <h4
            onClick={getData}
            className='text-xl cursor-pointer bg-blue-600 text-white px-4 py-3'>
            <i className="ri-search-2-line"></i>
          </h4>
        </div>
      </div>



    </div>
  )
}

export default Navbar