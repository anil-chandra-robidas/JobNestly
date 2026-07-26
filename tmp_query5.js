const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Search all job-board session user messages for durable statements
const userStatements = db.prepare(`
  SELECT m.session_id, json_extract(m.data, '$.role') as role, 
         json_extract(p.data, '$.text') as text_val, m.time_created
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.directory LIKE '%job-board%'
    AND json_extract(m.data, '$.role') = 'user'
    AND json_extract(p.data, '$.type') = 'text'
    AND json_extract(p.data, '$.text') IS NOT NULL
  ORDER BY m.time_created DESC
`).all();

const keywords = ['always', 'never', 'remember', 'rule', 'should', 'must', 'need', 'want', 'decision', 'different', 'style', 'fix', 'change', 'same', 'brand', 'color', 'vercel', 'deploy'];
console.log("=== User statements with durable keywords ===\n");
for (const us of userStatements) {
  const text = (us.text_val || '').trim();
  if (text.length < 5) continue;
  const lower = text.toLowerCase();
  const matches = keywords.filter(k => lower.includes(k));
  if (matches.length > 0) {
    console.log(`[${new Date(us.time_created).toISOString()}] (keywords: ${matches.join(', ')})`);
    console.log(`  "${text.substring(0, 300)}"`);
    console.log();
  }
}

db.close();
