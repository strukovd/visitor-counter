const fs = require('fs');

class Storage {
	constructor() {
		this.dailyMap = new Map();
		this.dailyCount = 0;
		this.weeklyCount = 0;
		this.monthlyCount = 0;
		this.totalCount = 0;

		const data = this.readFile();
		if( data ) {
			this.dailyMap = data.dailyMap;
			this.dailyCount = data.dailyCount;
			this.weeklyCount = data.weeklyCount;
			this.monthlyCount = data.monthlyCount;
			this.totalCount = data.totalCount;
		}
	}

	readFile() {
		if( fs.existsSync('storage.json') ) {
			const data = fs.readFileSync('storage.json', 'utf8');
			return JSON.parse(data);
		}
	}

	save() {
		const data = {
			dailyMap: this.dailyMap,
			dailyCount: this.dailyCount,
			weeklyCount: this.weeklyCount,
			monthlyCount: this.monthlyCount,
			totalCount: this.totalCount,
		};

		fs.writeFileSync('storage.json', JSON.stringify(data));
	}
}


exports.storage = new Storage();
