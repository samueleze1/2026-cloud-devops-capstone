const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello from my DevOps capstone - version 2'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/version', (req, res) => res.type('text').send(process.env.APP_VERSION || 'local'));

module.exports = app;
