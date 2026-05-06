const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/test');

const User = mongoose.model('User', {
  name: String,
  email: String,
  password: String,
});

// CREATE
app.post('/add', async (req, res) => {
  const data = await User.create(req.body);
  res.send(data);
});

// READ
app.get('/', async (req, res) => {
  res.send(await User.find());
});

// UPDATE
app.put('/:id', async (req, res) => {
  res.send(
    await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
});

// DELETE
app.delete('/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send('Deleted');
});

app.listen(5000, () => console.log('Server running'));
