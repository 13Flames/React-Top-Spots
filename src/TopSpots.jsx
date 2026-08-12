import TopSpot from "./TopSpot";

const TopSpots = ({ spots }) => {
    return (
        <div data-testid="topspots" className="topspots">
            {
                spots.map((topspot) => (
                    <TopSpot key={topspot.id} spot={topspot} />
                ))
            }
        </div>
    );
};

export default TopSpots;
