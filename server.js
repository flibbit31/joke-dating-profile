var express = require('express');
var mongoose = require('mongoose');
var path = require('path');
var http = require('http');
var bodyParser = require('body-parser');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// import routes
var index = require('./server/routes/app');
const profilesRoutes = require('./server/routes/profiles');

var app = express();

// set up parsers and logger
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
    extended: false
}));
app.use(cookieParser());

app.use(logger('dev'));

// CORS
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'Origin, X-Requested-With, Content-Type, Accept'
    );
    res.setHeader(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, OPTIONS'
    );
    next();
});

// set up root directory
app.use(express.static(path.join(__dirname, 'dist/joke-dating-profile/browser')));

// set up routes
app.use('/', index);
app.use('/profiles', profilesRoutes);

// set up database
try {
    mongoose.connect('mongodb://localhost:27017/jdp');
    console.log('Successfully connected to database.');
}
catch(err) {
    console.log('Failed to connnect to database: ' + err);

}

// All non-defined routes should go to the Angular index page
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist/joke-dating-profile/browser/index.html'));
});

// Set the port
const port = process.env.PORT || '3000';
app.set('port', port);

// Create server and start it
const server = http.createServer(app);
server.listen(port, function() {
    console.log('Server running on localhost:' + port);
});