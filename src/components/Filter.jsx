const Filter = ({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) => (
  <div className="filter">
    <input
      type="text"
      placeholder="Filtrer par titre"
      value={titleFilter}
      onChange={(e) => setTitleFilter(e.target.value)}
    />
    <input
      type="number"
      placeholder="Filtrer par note (1-5)"
      value={ratingFilter}
      min="1"
      max="5"
      onChange={(e) => setRatingFilter(e.target.value)}
    />
  </div>
);

export default Filter;