const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('DecodeLabs Project 2 API is running');
});

const courses = [
  { id: 1, title: 'HTML5 Fundamentals', category: 'HTML', level: 'Beginner', durationWeeks: 2 },
  { id: 2, title: 'CSS3 & Responsive Design', category: 'CSS', level: 'Beginner', durationWeeks: 2 },
  { id: 3, title: 'JavaScript Essentials', category: 'JavaScript', level: 'Intermediate', durationWeeks: 3 },
  { id: 4, title: 'Flexbox & Grid Mastery', category: 'CSS', level: 'Intermediate', durationWeeks: 2 },
  { id: 5, title: 'DOM & Interactivity', category: 'JavaScript', level: 'Advanced', durationWeeks: 2 },
  { id: 6, title: 'Responsive Portfolio Project', category: 'JavaScript', level: 'Advanced', durationWeeks: 1 },
];

app.get('/courses', (req, res) => {
  res.json(courses);
});

const registrations = [];

app.post('/register', (req, res) => {
  const { name, email, phone, courseId } = req.body;

  if (!name || !email || !courseId) {
    return res.status(400).json({ error: 'Name, email and courseId are required' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ error: 'Email is not valid' });
  }

  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const registration = { id: registrations.length + 1, name, email, phone, courseId };
  registrations.push(registration);

  res.status(201).json({ message: 'Registration successful', registration });
});

app.get('/registrations', (req, res) => {
  res.json(registrations);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});