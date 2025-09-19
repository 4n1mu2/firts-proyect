
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send ('hola mundo como estas'));
app.listen(3250);

