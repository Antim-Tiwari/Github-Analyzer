import React, {useState} from 'react'

function SearchBar({onSearch}) {
    const [username, setUsername] = useState("")

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onSearch(username.trim());
  };

  return (
    <form onSubmit={handleSubmit} className='w-full text-center m-5'>
        <input type="text" value={username} placeholder='Enter GitHub username' onChange={(e) => setUsername(e.target.value)} className='m-2 p-2 text-lg border rounded-lg'/>
        <button type="submit" className='m-2 p-2 text-lg font-bold border rounded-lg'>Analyze</button>
    </form>
  )
}

export default SearchBar