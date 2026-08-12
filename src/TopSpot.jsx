const TopSpot = ({ spot }) => {
    const [lat, lng] = spot.location;
    const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;

    return (
        <div data-testid="topspot" className="card">
            <h4>{spot.name}</h4>
            <p>{spot.description}</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                View Location
            </a>
        </div>
    );
};

export default TopSpot;