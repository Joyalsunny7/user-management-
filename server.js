const express = require('express');
const app = express();
const session = require('express-session'); 
const path = require('path');
const userRoutes = require('./routes/user');
const adminRoutes = require('./routes/admin');
const connectDB = require('./db/config');
const nocache = require('nocache');

connectDB();


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(nocache());


app.use(session({
    secret: 'supersecretkey', 
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } 
}));


app.use('/user', userRoutes);
app.use('/admin', adminRoutes);

app.get('/', (req, res) => {
    res.redirect('/user/login');
});


app.use((req, res) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
})

app.listen(3003, () => {
    console.log('http://localhost:3003');
});
