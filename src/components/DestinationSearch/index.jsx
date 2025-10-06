/* eslint-disable */
import './styles.css'
import { useState } from 'react'
import DestinationItem from '../DestinationItem'

const DestinationSearch = ({ destinationsList }) => {
  const [search, setSearch] = useState('')

  const handleInputChange = e => setSearch(e.target.value)

  const filteredDestinations = destinationsList.filter(destination =>
    destination.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="destination-search">
      <h1 className="search-title">Find Your Next Destination 🌍</h1>

      <div className="search-container">
        <input
          type="text"
          value={search}
          onChange={handleInputChange}
          placeholder="Search beautiful places..."
          className="search-input"
        />
      </div>

      <DestinationItem destinationsList={filteredDestinations} />
    </div>
  )
}

export default DestinationSearch
