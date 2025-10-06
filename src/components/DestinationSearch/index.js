/* eslint-disable */
import {useState} from 'react'
import DestinationItem from '../DestinationItem'

const DestinationSearch = ({destinationsList}) => {
  const [search, setSearch] = useState('')

  const handleInputChange = event => {
    setSearch(event.target.value)
  }

  // Filter destinations based on search input
  const filteredDestinations = destinationsList.filter(destination =>
    destination.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="destination-search">
      <h1 className="search-title">Destination Search</h1>
      <div className="search-container">
        <input
          type="text"
          value={search}
          onChange={handleInputChange}
          placeholder="Search destinations..."
          className="search-input"
        />
      </div>
      <DestinationItem destinationsList={filteredDestinations} />
    </div>
  )
}

export default DestinationSearch