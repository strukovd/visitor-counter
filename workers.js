const { storage } = require('./storage');


class Workers {
	constructor() {

	}

	init() {
		this.startCleanup();
	}

	startCleanup() {
		const MINUTE = 60 * 1000;

		const cleanup = () => {
			const DAY = 24 * 60 * 60 * 1000;
			const now = Date.now();
			const { dailyMap } = storage;

			// Удаляем старые IP
			for (const [ip, data] of dailyMap.entries()) {
				if (now - data.created > DAY) {
					dailyMap.delete(ip);
				}
			}
		};

		setInterval(() => {
			cleanup();
		}, MINUTE);

		console.log('Cleanup-worker started');
	}
}
