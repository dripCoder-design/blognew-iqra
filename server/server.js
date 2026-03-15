import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/BlogRoutes.js';

const app = express();
await connectDB();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

//  routes
app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.use('/api/admin',adminRouter)
app.use('/api/blog',blogRouter)

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;