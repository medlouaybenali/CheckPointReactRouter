function Filter({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
}) {
  return (
    <div className="cine-filter">
      <input
        type="text"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        placeholder="search movie..."
      />
      <select
        value={ratingFilter}
        onChange={(e) => setRatingFilter(Number(e.target.value))}
      >
        <option value={0}>all rates</option>
        <option value={6}>+6</option>
        <option value={7}>+7</option>
        <option value={8}>+8</option>
        <option value={9}>+9</option>
      </select>
    </div>
  );
}

export default Filter;
