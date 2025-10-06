/* eslint-disable */
const DestinationItem = ({ destinationsList }) => {
  if (!destinationsList || destinationsList.length === 0) {
    return <div className="no-results">No destinations found 😔</div>
  }

  return (
    <ul className="destinations-list">
      {destinationsList.map(each => (
        <li key={each.id} className="destination-item">
          <img
            className="dest-image"
            src={each.imgUrl}
            alt={each.name}
            loading="lazy"
          />
          <div className="meta">
            <h3 className="destination-name">{each.name}</h3>
            {each.description && (
              <p className="destination-desc">{each.description}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export default DestinationItem
