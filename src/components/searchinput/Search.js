import React from "react";
import { useState } from "react";

const Search = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value); // Call the parent function to handle search
  };
  return (
    <input
      type="text"
      placeholder="Search..."
      value={query}
      onChange={handleChange}
      style={{ padding: "10px", width: "100%" }}
    />
  );
};

export default Search;

//////////////////////////////////
//use the component in a page

// src/App.js
// import React, { useState } from 'react';
// import SearchInput from './SearchInput';

// const App = () => {
//     const [results, setResults] = useState([]);

//     const handleSearch = (query) => {
//         // Simulate a search operation
//         const allItems = ['Apple', 'Banana', 'Cherry', 'Date', 'Fig', 'Grape'];
//         const filteredItems = allItems.filter(item =>
//             item.toLowerCase().includes(query.toLowerCase())
//         );
//         setResults(filteredItems);
//     };

//     return (
//         <div style={{ padding: '20px' }}>
//             <h1>Search Example</h1>
//             <SearchInput onSearch={handleSearch} />
//             <ul>
//                 {results.map((item, index) => (
//                     <li key={index}>{item}</li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// export default App;
