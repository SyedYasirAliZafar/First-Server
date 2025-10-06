import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;  // Agar .env me PORT na ho to 4000 use karega

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
  res.send('myself_yasir');
});

app.get('/insta', (req, res) => {
  res.send('myself_yasirali');
});

app.listen(port, () => {
  console.log(`✅ Example app listening on port ${port}`);
});
