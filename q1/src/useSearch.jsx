import { useState, useEffect } from "react";

const useSearch = (data, key) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    const results = data.filter((item) =>
      item[key].toLowerCase().includes(searchTerm.toLowerCase()),
    );
    setFilteredData(results);
  }, [searchTerm, data, key]);

  return { searchTerm, setSearchTerm, filteredData };
};

export default useSearch;
