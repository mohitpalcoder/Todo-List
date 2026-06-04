import React, { useEffect, useState } from 'react'
import API from '../api';

export default function Home() {
    const[users, setUsers] = useState([]);
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[editId, setEditId] = useState(null);

   
    const fetchUsers = async () => {
        const res = await API.get("titles/");
        setUsers(res.data);
    }

    useEffect(() => {
        fetchUsers();
    }, []);


    const handleSubmit = async () => {
        if (!name || !email) return;

        if (editId){
            await API.put(`titles/${editId}/`,{
                name: name,
                email: email,

            })

            setEditId(null);

        }
        else{
            await API.post("titles/",{
                name: name,
                email: email,
            });
        }

        setName("");
        setEmail("");
        fetchUsers();
    };

    const deleteUser = async(id) => {
        await API.delete(`titles/${id}/`);
        fetchUsers();
    };

    const editUser = (user) => {
        setName(user.name);
        setEmail(user.email);
        setEditId(user.id);
    };



  return (
    <div>
         <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>User List</h2>

      {/* Form */}
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"}
      </button>

      {/* List */}
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginTop: "10px" }}>
            {user.name} - {user.email}

            <button onClick={() => editUser(user)}>Edit</button>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </div>
  )
}
