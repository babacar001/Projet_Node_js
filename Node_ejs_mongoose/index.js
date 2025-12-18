const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const albumRoutes = require('./routes/album.routes');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();

mongoose.connect('mongodb://localhost/phototheque');

app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));

app.set('trust proxy', 1)
app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
}));
app.use(flash());

app.get('/', (req, res) => {
    res.redirect('/albums');
});

app.use('/', albumRoutes);

app.use((req, res) => {
    res.status(404);
    res.send('Page non trouver');
});

app.listen(3000, () => {
    console.log('Application lancer sur le port 3000')
});