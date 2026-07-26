const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Get the Vercel import session's full trajectory - it had no checkpoint content
const sessionId = 'ses_063cfce31ffe56bG1I5RfhNxi0';

const msgs = db.prepare(`
  SELECT m.id, json_extract(m.data, '$.role') as role, m.time_created
  FROM message m WHERE m.session_id = ?
  ORDER BY m.time_created
`).all(sessionId);

for (const msg of msgs) {
  const parts = db.prepare(`
    SELECT json_extract(p.data, '$.type') as ptype, 
           json_extract(p.data, '$.tool') as tool,
           json_extract(p.data, '$.text') as text_val,
           substr(p.data, 1, 500) as preview
    FROM part p WHERE p.message_id = ?
    ORDER BY p.time_created
  `).all(msg.id);
  
  console.log(`\n--- [${msg.role}] msg ${msg.id} ---`);
  for (const p of parts) {
    if (p.ptype === 'text') {
      const t = (p.text_val || '').substring(0, 500);
      console.log(`  TEXT: ${t.replace(/\n/g, ' ')}`);
    } else if (p.ptype === 'tool') {
      console.log(`  TOOL: ${p.tool}`);
      // Get output preview
      try {
        const data = JSON.parse(p.preview);
        if (data.state && data.state.output) {
          const out = String(data.state.output).substring(0, 400);
          console.log(`    OUTPUT: ${out.replace(/\n/g, ' ')}`);
        }
      } catch(e) {}
    }
  }
}

db.close();
