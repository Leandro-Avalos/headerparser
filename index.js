// index.js
// where your node app starts

// init project
require('dotenv').config();
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// your first API endpoint...
// Si el boilerplate aún no lo tiene, activa trust proxy para obtener la IP real en producción:
app.set('trust proxy', true);

app.get('/api/whoami', (req, res) => {
  // Obtiene la IP (prioriza x-forwarded-for si pasa por proxy, o req.ip / socket)
  const forwarded = req.headers['x-forwarded-for'];
  const ipaddress = forwarded
    ? forwarded.split(',')[0].trim()
    : req.ip || req.socket.remoteAddress;

  // Obtiene el idioma preferido y el User-Agent desde las cabeceras HTTP
  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({
    ipaddress,
    language,
    software
  });
});
// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
