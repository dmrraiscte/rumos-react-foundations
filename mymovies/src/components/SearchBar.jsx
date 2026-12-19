export default function SearchBar({query, param, onQueryChange}) {

  return (
    <div className="search">
      <input
        type="search"
        placeholder="pesquisar por titulo"
        value={query}
        onChange={(event) => onQueryChange({[param]: event.target.value})}
      />
    </div>
  );
}
