import express from 'express';
import userRoutes from './routes/UserRoutes.js'; // <- Adicionado .js no final

const app = express();
app.use(express.json());

app.use('/users', userRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor TypeScript rodando em http://localhost:${PORT}`);
});