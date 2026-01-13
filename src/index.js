import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`✅ Server ejecutándose en el puerto ${PORT}`);
});
