import React, { useState, useEffect } from "react";

function App() {
  
  const [liked, setLiked] = useState(false);

  
  const [users, setUsers] = useState([]);

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      

      {/* Like Button */}
      <h2>Like Button</h2>

      <button
        onClick={() => setLiked(!liked)}
        style={{
          fontSize: "30px",
          border: "none",
          background: "none",
          cursor: "pointer",
        }}
      >
        {liked ? "❤️" : "🤍"}
        
      </button>

      <hr />

      {/* API Fetch */}
      <h2>User Data</h2>

      {users.map((user) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Website: {user.website}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;