// Verify what the Vercel session actually found and fixed
const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Check if the Vercel session actually applied the edit successfully
const sessionId = 'ses_063cfce31ffe56bG1I5RfhNxi0';
const edits = db.prepare(`
  SELECT json_extract(p.data, '$.state.status') as status,
         json_extract(json_extract(p.data, '$.state.input'), '$.file_path') as fp,
         substr(json_extract(json_extract(p.data, '$.state.input'), '$.old_string'), 1, 200) as oldstr,
         substr(json_extract(json_extract(p.data, '$.state.input'), '$.new_string'), 1, 200) as newstr
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.tool') = 'edit'
  ORDER BY m.time_created
`).all(sessionId);

console.log("=== Vercel session edits ===");
for (const e of edits) {
  console.log(`Status: ${e.status}`);
  console.log(`File: ${e.fp}`);
  console.log(`Old: ${(e.oldstr || '').replace(/\n/g, '\\n')}`);
  console.log(`New: ${(e.newstr || '').replace(/\n/g, '\\n')}`);
  console.log('---');
}

// Check all sessions for any edits to InnerLayout
const allInnerLayoutEdits = db.prepare(`
  SELECT m.session_id, json_extract(p.data, '$.state.status') as status,
         substr(json_extract(json_extract(p.data, '$.state.input'), '$.old_string'), 1, 200) as oldstr
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE json_extract(p.data, '$.tool') = 'edit'
    AND json_extract(json_extract(p.data, '$.state.input'), '$.file_path') LIKE '%InnerLayout%'
  ORDER BY m.time_created DESC LIMIT 10
`).all();

console.log("\n=== Recent InnerLayout edits across all sessions ===");
for (const e of allInnerLayoutEdits) {
  console.log(`Session: ${e.session_id} | Status: ${e.status}`);
  console.log(`  Old: ${(e.oldstr || '').replace(/\n/g, '\\n').substring(0, 150)}`);
  console.log();
}

db.close();
