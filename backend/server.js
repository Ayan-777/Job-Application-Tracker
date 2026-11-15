import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import applicationsRoutes from './routes/application.routes.js';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationsRoutes)
connectDB()


app.get('/', (req, res) => {
    res.send('working')
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}...`);
})