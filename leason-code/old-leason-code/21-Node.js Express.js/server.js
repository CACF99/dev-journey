const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(express.static(__dirname + '/public'))

// app.use(bodyParser.urlencoded({extended: false}))
// app.use(bodyParser.json());

// app.get('/:id   ', (req, res) =>{
//     console.log(req.params)
// res. send("getting root");
// })

// app.get('/profile', (req, res) => {
// res.send("getting profile");
// })
// app.post('/profile', (req, res) => {
// console.log(req.body)
// res. send('Success');
// })
app.listen(3000);