import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';

interface User {
  id: string;
  email: string;
  password: string;
  name: string;
}

interface Student {
  id: string;
  name: string;
  age: number;
  grade: string;
  class?: string;
  scores?: number[];
}

interface Score {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
}

const users: User[] = [];
const students: Student[] = [
  { id: '1', name: 'Alice Johnson', age: 14, grade: '9', class: '9A', scores: [88, 92, 79] },
  { id: '2', name: 'Benjamin Carter', age: 15, grade: '10', class: '10B', scores: [95, 81, 87] },
];
const scores: Score[] = [
  { id: '1', studentId: '1', subject: 'Math', marks: 88 },
  { id: '2', studentId: '1', subject: 'Science', marks: 92 },
  { id: '3', studentId: '1', subject: 'English', marks: 79 },
  { id: '4', studentId: '2', subject: 'Math', marks: 95 },
  { id: '5', studentId: '2', subject: 'History', marks: 81 },
  { id: '6', studentId: '2', subject: 'English', marks: 87 },
];

app.use(express.json());
app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  })
);

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const existingUser = users.find((user) => user.email === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user: User = {
      id: createId(),
      email: email.toLowerCase(),
      password: hashedPassword,
      name: email.split('@')[0],
    };
    users.push(user);
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

    return res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = users.find((item) => item.email === email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    return res.status(200).json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Login failed' });
  }
});

app.get('/api/students', (_req, res) => {
  res.json(students);
});

app.post('/api/students', (req, res) => {
  const { name, age, grade, class: studentClass, scores: studentScores } = req.body;
  if (!name || typeof age !== 'number' || !grade) {
    return res.status(400).json({ message: 'Student name, age, and grade are required' });
  }

  const newStudent: Student = {
    id: createId(),
    name,
    age,
    grade,
    class: studentClass,
    scores: Array.isArray(studentScores) ? studentScores : [],
  };

  students.push(newStudent);
  return res.status(201).json(newStudent);
});

app.get('/api/students/:id', (req, res) => {
  const student = students.find((item) => item.id === req.params.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  return res.json(student);
});

app.put('/api/students/:id', (req, res) => {
  const student = students.find((item) => item.id === req.params.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const { name, age, grade, class: studentClass, scores: studentScores } = req.body;
  student.name = name ?? student.name;
  student.age = typeof age === 'number' ? age : student.age;
  student.grade = grade ?? student.grade;
  student.class = studentClass ?? student.class;
  student.scores = Array.isArray(studentScores) ? studentScores : student.scores;

  return res.json(student);
});

app.delete('/api/students/:id', (req, res) => {
  const index = students.findIndex((item) => item.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }
  students.splice(index, 1);
  return res.status(204).send();
});

app.get('/api/scores/:studentId', (req, res) => {
  const studentId = req.params.studentId;
  const studentScores = scores.filter((item) => item.studentId === studentId);
  return res.json(studentScores);
});

app.post('/api/scores', (req, res) => {
  const { studentId, subject, marks } = req.body;
  if (!studentId || !subject || typeof marks !== 'number') {
    return res.status(400).json({ message: 'studentId, subject, and marks are required' });
  }

  const score: Score = {
    id: createId(),
    studentId,
    subject,
    marks,
  };
  scores.push(score);
  return res.status(201).json(score);
});

app.put('/api/scores/:scoreId', (req, res) => {
  const score = scores.find((item) => item.id === req.params.scoreId);
  if (!score) {
    return res.status(404).json({ message: 'Score not found' });
  }

  const { subject, marks } = req.body;
  score.subject = subject ?? score.subject;
  score.marks = typeof marks === 'number' ? marks : score.marks;
  return res.json(score);
});

app.delete('/api/scores/:scoreId', (req, res) => {
  const index = scores.findIndex((item) => item.id === req.params.scoreId);
  if (index === -1) {
    return res.status(404).json({ message: 'Score not found' });
  }
  scores.splice(index, 1);
  return res.status(204).send();
});

app.get('/api/reports/:studentId', (req, res) => {
  const student = students.find((item) => item.id === req.params.studentId);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const studentScores = scores.filter((item) => item.studentId === student.id);
  const totalScore = studentScores.reduce((sum, score) => sum + score.marks, 0);
  const averageScore = studentScores.length ? totalScore / studentScores.length : 0;
  const reportData = {
    studentName: student.name,
    scores: studentScores.reduce((acc: Record<string, number>, score) => {
      acc[score.subject] = score.marks;
      return acc;
    }, {}),
    totalScore,
    averageScore,
  };

  return res.json(reportData);
});

app.listen(PORT, async () => {
  // Initialize default test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  users.push({
    id: 'test-user-1',
    email: 'teacher@example.com',
    password: hashedPassword,
    name: 'Test Teacher',
  });
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Test user: teacher@example.com / password123');
});
});