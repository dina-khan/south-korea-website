/** START OF CODE COPIED EXACTLY FROM COURSERA EXAMPLE */

import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;
const dataFilePath = path.join(__dirname, 'data.json');

app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); 
  res.header('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE'); 
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization'); 
  next();
});

// Updated readData function as requested
function readData() {
  const data = fs.readFileSync(dataFilePath);
  return JSON.parse(data);
}

/** END OF CODE COPIED EXACTLY FROM COURSERA EXAMPLE */

/** START OF CODE ADAPTED FROM COURSERA EXAMPLE */

// Setting GET endpoint to retrieve timeline JSON data
app.get('/api/timeline', (req, res) => {
  const data = readData();
  res.json(data.timeline);
});

// Setting GET endpoint to retrieve bcn JSON data
app.get('/api/bcn', (req, res) => {
  const data = readData();
  res.json(data.bcn);
});

// Setting GET endpoint to retrieve cybersecurity JSON data
app.get('/api/cybersecurity', (req, res) => {
  const data = readData();
  res.json(data.security);
});

// Setting GET endpoint to retrieve gaming JSON data
app.get('/api/gaming', (req, res) => {
  const data = readData();
  res.json(data.gaming);
});
/** END OF CODE ADAPTED FROM COURSERA EXAMPLE */

/** START OF CODE COPIED EXACTLY FROM COURSERA EXAMPLE */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

/** END OF CODE COPIED EXACTLY FROM COURSERA EXAMPLE */