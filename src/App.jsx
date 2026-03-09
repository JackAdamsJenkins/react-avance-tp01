import React, { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ display: "flex", gap: 40 }}>
      <UserList
        users={users}
        setSelectedUser={setSelectedUser}
        setPosts={setPosts}
      />
      <UserDetails user={selectedUser} posts={posts} />
    </div>
  );
}

function UserList({ users, setSelectedUser, setPosts }) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Users</h2>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
      />

      {filteredUsers.map((user) => (
        <div
          key={user.id}
          onClick={() => {
            setSelectedUser(user);

            fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`)
              .then((res) => res.json())
              .then((data) => {
                setPosts(data);
              });
          }}
          style={{ cursor: "pointer", marginBottom: 8 }}
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}

function UserDetails({ user, posts }) {
  const [extraData, setExtraData] = useState(null);

  useEffect(() => {
    if (!user) return;

    fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setExtraData(data);
      });
  }, [user]);

  if (!user) return <div>Select a user</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {extraData?.email}</p>

      <h3>Posts</h3>
      {posts.map((post) => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}

export default App;