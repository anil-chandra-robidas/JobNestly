const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});
const rows = db.prepare("SELECT id, directory, title, time_created FROM session WHERE directory LIKE '%job-board%' ORDER BY time_created DESC LIMIT 15").all();
console.log(JSON.stringify(rows, null, 2));
db.close();
