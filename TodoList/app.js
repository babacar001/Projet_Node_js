const express = require('express');
const app = express();
const session = require('express-session');
const port = 3000;

const tasks = [
    {
        title: "Apprendre a programmer",
        done: false,
    },
    {
        title: "Faire les courses",
        done: true,
    }

];

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}))

app.set('view engine', 'ejs');


app.post('/task', (req, res) => {
    if (!req.session.tasks) {
        req.session.tasks = [];
    }
    req.session.tasks.push({
        title: req.body.task,
        done: false
    });
    res.redirect('/');
});

app.get('/task/:id/done', (req, res) => {
    if (req.session.tasks[req.params.id]) {
        req.session.tasks[req.params.id].done = true;
    }
    res.redirect('/');
});

app.get('/task/:id/delete', (req, res) => {
    if (req.session.tasks[req.params.id]) {
        req.session.tasks.splice(req.params.id, 1);
    }
    res.redirect('/');
});

app.get('/', (req, res) => {
    if (!req.session.tasks) {        
        req.session.tasks = [];
    }
    res.render('todolist', {tasks: req.session.tasks});
});


app.listen(port, () => {
    console.log(`Serveur lancer sur le port ${port}`);
});