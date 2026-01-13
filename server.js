const serverless = require('serverless-http'); 
const express = require('express'); 
const path = require('path'); 
const morgan = require('morgan'); 
const bodyParser = require('body-parser');
const app = express(); 
const port = process.env.PORT || 8080; 
const morgan = require('morgan');

module.exports.handler = serverless(app); 
app.use(morgan('dev'));  

app.use(morgan('dev')); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.join(__dirname, 'public'))); 
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());  
app.use((req, res, next) => {     
console.error(err.stack);  
res.status(500).render('error', { title: 'Błąd serwera' });  
}); 

app.use((req, res, next) => {
    res.status(404).render('404', { title: 'Nie znaleziono' });
});
    
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs'); 


app.get('/', (req, res) => { 
res.render('index', { title: 'Strona główna', message: 'Witaj świecie!' }); 
}); 
app.post('/', (req, res) => { 
res.send('Got a POST request'); 
}); 
app.put('/user', (req, res) => { 
res.send('Got a PUT request at /user'); 
}); 
app.delete('/user', (req, res) => { 
res.send('Got a DELETE request at /user'); 
});
app.get('/contact', (req, res) => {     
    res.render('contact', { title: 'Kontakt' });  
});    
app.post('/submit-form', (req, res) => {     
console.log(req.body);  s
res.send('Formularz został wysłany!');  
});  



app.listen(port, () => { 
console.log(`Aplikacja nasłuchuje na porcie ${port}`); 
}); 
