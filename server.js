const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./src/config/database');
const bookRoutes = require('./src/routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/books', bookRoutes);

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Database synced!');
  });
}).catch(err => {
  console.error('Unable to sync database:', err);
});
