const cors = require('cors');
const express = require('express');
const routes = require('../routes');

const server = express();
server.use(cors());
server.options('*', cors());

server.use(express.json());

// Serve static files from the frontend folder
server.use(express.static(__dirname + '/../frontend'));

server.use('/api', routes);

module.exports = server;

