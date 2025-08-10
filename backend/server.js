import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cvRoutes from './routes/api/cv.routes.js';
import registrationRoutes from './routes/api/registration.routes.js';

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', cvRoutes);
app.use('/api', registrationRoutes);


app.get('/', (req, res) => {
    res.status(200).send('CV Formatter Backend is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});