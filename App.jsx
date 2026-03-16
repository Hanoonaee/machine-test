import { useEffect, useState } from "react";

export default function App() {
  const [lists, setLists] = useState([]);
  const [search,setSearch] = useState("");

  const fetchUsers = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setLists(data);
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredLists = lists.filter((list) =>
    list.name.toLowerCase().includes(search.toLowerCase())
  );

// const handleChange=(e)=>{
//   const newData = {
//     phone:"",
//     website:"",
//     address:""
//   }}
//   setLists([...lists, newData]);

  return (
    <div>
      <h1>List of users</h1>

      <input type="text"
       placeholder="Search user name"
        value={search} 
        onChange={(e) => setSearch(e.target.value)} />

      <div className="container">
        {filteredLists.map((list) => (
          <div className="card" key={list.id}>
            <h3>{list.name}</h3>
            <p>{list.email}</p>
            <p>{list.company.name}</p>
            <button >View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}
