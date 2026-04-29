import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Get all colleges with optional search/filter
app.get('/api/colleges', async (req, res) => {
  try {
    const { search, location, maxFees } = req.query;
    
    let where: any = {};
    if (search) {
      where.name = { contains: String(search) };
    }
    if (location) {
      where.location = { contains: String(location) };
    }
    if (maxFees) {
      where.fees = { lte: Number(maxFees) };
    }

    const colleges = await prisma.college.findMany({
      where,
      include: { courses: true }
    });
    
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch colleges' });
  }
});

// Compare colleges by IDs
app.get('/api/colleges/compare', async (req, res) => {
  try {
    const ids = req.query.ids as string;
    if (!ids) return res.json([]);
    
    const idArray = ids.split(',').map(Number);
    const colleges = await prisma.college.findMany({
      where: { id: { in: idArray } },
      include: { courses: true }
    });
    
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch colleges' });
  }
});

// Get a single college
app.get('/api/colleges/:id', async (req, res) => {
  try {
    const college = await prisma.college.findUnique({
      where: { id: Number(req.params.id) },
      include: { courses: true }
    });
    if (!college) return res.status(404).json({ error: 'Not found' });
    res.json(college);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch college' });
  }
});

// Predictor Tool Endpoint
app.post('/api/predict', async (req, res) => {
  try {
    const { exam, rank } = req.body;
    let where: any = {};
    
    if (exam) {
      where.examRequired = { equals: exam };
    }
    
    // Simple rule-based prediction based on rank
    // For MVP: Better rank (lower number) -> gets higher rated colleges
    // Below 5000 -> rating >= 4.5
    // Below 20000 -> rating >= 4.0
    // else all
    if (rank <= 5000) {
      where.rating = { gte: 4.5 };
    } else if (rank <= 20000) {
      where.rating = { gte: 4.0 };
    }
    
    const colleges = await prisma.college.findMany({
      where,
      include: { courses: true }
    });
    
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ error: 'Failed to predict' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
