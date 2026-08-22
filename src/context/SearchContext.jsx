import React, { useState, useContext } from "react";

const SearchContext = React.createContext();

function SearchProvider({ children }) {
 const [searching, setSearching] = useState("");

 return (
  <SearchContext.Provider value={{ searching, setSearching }}>
   {children}
  </SearchContext.Provider>
 );
}
// custom hook
function useSearchContext() {
 return useContext(SearchContext);
}

export { useSearchContext, SearchProvider };
