const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Get last assistant messages from Vercel session
const sessionId = 'ses_063cfce31ffe56bG1I5RfhNxi0';
const lastTexts = db.prepare(`
  SELECT json_extract(p.data, '$.text') as text_val
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.type') = 'text'
    AND json_extract(p.data, '$.text') IS NOT NULL
    AND length(json_extract(p.data, '$.text')) > 30
  ORDER BY m.time_created DESC LIMIT 5
`).all(sessionId);

console.log("=== Vercel session final texts (newest first) ===");
for (const t of lastTexts) {
  console.log(`\n${(t.text_val || '').substring(0, 2000)}`);
}

// Get user messages from all sessions to check for durable statements
const userMsgs = db.prepare(`
  SELECT m.session_id, json_extract(p.data, '$.text') as text_val, m.time_created
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.directory LIKE '%job-board%'
    AND json_extract(m.data, '$.role') = 'user'
    AND json_extract(p.data, '$.type') = 'text'
    AND json_extract(p.data, '$.text') IS NOT NULL
    AND length(json_extract(p.data, '$.text')) > 10
  ORDER BY m.time_created DESC
`).all();

console.log("\n=== All user statements (newest first) ===\n");
for (const u of userMsgs) {
  console.log(`[${new Date(u.time_created).toISOString()}] "${(u.text_val || '').substring(0, 200)}"`);
}

db.close();
