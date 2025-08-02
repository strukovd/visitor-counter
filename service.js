const { storage } = require('./storage');

exports.logVisit = (req, res) => {
	const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.connection.remoteAddress;
	const now = Date.now();

	const existing = storage.dailyMap.get(ip);
	if (existing) {
		existing.count += 1;

	} else {
		storage.dailyMap.set(ip, { created: now, count: 1 });
	}
};

exports.generateBadge = (req, res) => {
	const svg = `
		<svg xmlns="http://www.w3.org/2000/svg" width="150" height="20">
		<rect width="150" height="20" fill="#555"/>
		<text x="10" y="14" fill="#fff" font-family="monospace" font-size="12">
			visits: ${storage.totalCount}
		</text>
		</svg>
	`;

	res.setHeader('Content-Type', 'image/svg+xml');
	res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
	res.send(svg);
};

exports.getStats = () => {
	return {
		daily: storage.dailyCount,
		weekly: storage.weeklyCount,
		monthly: storage.monthlyCount,
		total: storage.totalCount,
		currentIPs: storage.dailyMap.size,
		visitors: Array.from(storage.dailyMap.entries()),
	};
};


