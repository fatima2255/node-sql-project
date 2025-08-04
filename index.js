const express = require('express')
const sequelize = require('./db')
const app = express()
const port = 3000  
const userRoutes = require('./routes/userRoutes');

app.use(express.json());


//routes
app.use('/users', userRoutes);

sequelize.sync({ alter: true })


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});