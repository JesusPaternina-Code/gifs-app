import { useState } from "react";

interface Props{
    placeHolder?:string;
    onQuery: (query: string)=>void
}

export const SearchBar = ({placeHolder = "Buscar", onQuery}:Props) => {

  const [query, setQuery] = useState(``)

  const handleSearch = () => {
    if(query.trim() === ``)return

    onQuery(query.toLowerCase())

    setQuery(``)
  }

  const handleKeyDown = (event: string)=>{
    if(event === `Enter`){
            handleSearch()
          }
  }

  return (
    <div className='search-container'>
        <input type="text" placeholder = {placeHolder}
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        onKeyDown={(event)=>{
          handleKeyDown(event.key)
        }}
        ></input>
        <button
        onClick={handleSearch}
        >Buscar</button>
    </div>
  )
}

export default SearchBar
