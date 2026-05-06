import { useState, useEffect } from 'react';
import axios from 'axios';

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [data, setData] = useState([]);

  const fetchData = () =>
    axios.get('http://localhost:5000').then((res) => setData(res.data));

  useEffect(() => {
    fetchData();
  }, []);

  const add = () => {
    axios.post('http://localhost:5000/add', form).then(() => {
      setForm({ name: '', email: '', password: '' });
      fetchData();
    });
  };

  const del = (id) =>
    axios.delete(`http://localhost:5000/${id}`).then(fetchData);

  const update = (user) => {
    const name = prompt('Name', user.name);
    const email = prompt('Email', user.email);
    const password = prompt('Password', user.password);

    axios
      .put(`http://localhost:5000/${user._id}`, { name, email, password })
      .then(fetchData);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>User CRUD</h2>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={add}>Add</button>

      {data.map((user) => (
        <div key={user._id}>
          {user.name} | {user.email} | {user.password}
          <button onClick={() => update(user)}>Edit</button>
          <button onClick={() => del(user._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
