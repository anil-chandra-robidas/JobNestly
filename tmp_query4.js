const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Get all assistant text parts from the Vercel session
const sessionId = 'ses_063cfce31ffe56bG1I5RfhNxi0';

const textParts = db.prepare(`
  SELECT m.id as msg_id, json_extract(p.data, '$.text') as text_val, p.time_created
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.type') = 'text'
  ORDER BY m.time_created, p.time_created
`).all(sessionId);

console.log("=== Vercel session text outputs ===");
for (const tp of textParts) {
  console.log(`\n[${tp.msg_id}]: ${(tp.text_val || '').substring(0, 1000)}`);
}

// Get bash outputs
const bashOutputs = db.prepare(`
  SELECT m.id as msg_id, 
         json_extract(p.data, '$.state.output') as output
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.tool') = 'bash'
  ORDER BY m.time_created, p.time_created
`).all(sessionId);

console.log("\n=== Bash outputs ===");
for (const bo of bashOutputs) {
  const out = (bo.output || '').substring(0, 600);
  console.log(`\n[${bo.msg_id}]: ${out.replace(/\n/g, ' ')}`);
}

// Also check what the Home 2 session (ses_099063736ffe) found about the theme system
const home2Session = 'ses_099063736ffeKuTMrh3NyZ1sVM';
const home2Decisions = db.prepare(`
  SELECT json_extract(p.data, '$.text') as text_val
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.type') = 'text'
    AND json_extract(p.data, '$.text') IS NOT NULL
    AND length(json_extract(p.data, '$.text')) > 50
  ORDER BY m.time_created DESC LIMIT 3
`).all(home2Session);

console.log("\n=== Home 2 session final texts ===");
for (const t of home2Decisions) {
  console.log(`\n${(t.text_val || '').substring(0, 500)}`);
}

db.close();
