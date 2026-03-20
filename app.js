const express = require('express');
const app = express();
const prodRoutes = require('./routes/prodRoutes');

app.use(express.json());

app.use('/produtos', prodRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/produtos');
});