const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search users..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "14px",
        fontSize: "16px",
        marginBottom: "25px",
        border:"1px solid #ddd",
        borderRadius:"10px"
      }}
    />
  );
};

export default SearchBar;