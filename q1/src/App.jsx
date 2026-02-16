import React from "react";
import SearchBar from "./SearchBar";
import UserList from "./UserList";
import UserCount from "./UserCount";
import useSearch from "./useSearch";

function App() {
  const users = [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Bob Smith" },
    { id: 3, name: "Charlie Brown" },
    { id: 4, name: "David Miller" },
    { id: 5, name: "Eva Davis" },
  ];

  const { searchTerm, setSearchTerm, filteredData } = useSearch(users, "name");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>User Directory</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <UserCount count={filteredData.length} />

      <UserList users={filteredData} />
    </div>
  );
}

export default App;
