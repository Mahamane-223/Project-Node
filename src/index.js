import 'dotenv/config';
import express from 'express'
import userRouter from './routes/usersRouter.js';
import morgan from 'morgan';
import authRouter from './routes/authRouter.js';
import movieRouter from './routes/movieRouter.js';


const PORT = 1111;

const app = express();
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api', userRouter);
app.use('/movies', movieRouter);
app.use((error, req, res, next) => {
  const status = error.status || 500;
  const message = error.message || "Internal server error";
  res.status(status).json({ message });
});


app.get('/', (req, res) => {
  res.send('Oayo gozaimasu, welcome to the Manga API!');
})

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:${PORT}')
})