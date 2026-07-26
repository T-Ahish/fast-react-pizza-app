import { useState } from 'react';
import { useNavigate } from 'react-router';

function OrderSearch() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery('');
  }

  return (
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Enter Order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="focus:ring-opacity-50 w-28 rounded-full bg-rose-100 px-4 py-2 text-sm transition-all duration-300 placeholder:text-taupe-500 focus:ring focus:ring-rose-500 focus:outline-none sm:w-64 sm:focus:w-72"
      />
    </form>
  );
}

export default OrderSearch;
