const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const contactRoutes = require('./routes/contact.routes');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost/carnet-adresses');

app.get('/', (req, res) => {
    res.send('ok');
});

app.use('/contacts', contactRoutes);

app.use((req, res) => {
    res.status(404).send('page non trouver');
});


app.listen(3000, () =>{
    console.log("application lancer")
});