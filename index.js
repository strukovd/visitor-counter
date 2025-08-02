const service = require('./service');

const express = require('express');
const app = express();
const port = 3000;

function main() {
	app.get('/badge.svg', (req, res) => {
		service.logVisit(req, res);
		return service.generateBadge(req, res);
	});

	app.get('/stats', (req, res) => {
		const stats = service.getStats();
		res.send(stats);
	});



	app.listen(port, () => {
		console.log(`Badge server running at http://localhost:${port}`);
	});
}

main();

