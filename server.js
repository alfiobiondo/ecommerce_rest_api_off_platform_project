require('dotenv').config();

const express = require('express');
const server = express();

const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');

const PORT = process.env.PORT || 3000;

server.use(helmet());
server.use(bodyParser.json());
server.use(
	bodyParser.urlencoded({
		extended: true,
	})
);
server.use(cors());

server.get('/', (request, response) => {
	response.send('Welcome to our simple online order managing web server!');
});

server.listen(PORT, () => {
	console.log(`App running on port ${PORT}.`);
});
