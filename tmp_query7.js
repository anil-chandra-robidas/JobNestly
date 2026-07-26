const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Check the Vercel session - did it find and fix the InnerLayout mobileHomeOpen bug?
const sessionId = 'ses_063cfce31ffe56bG1I5RfhNxi0';
const readFiles = db.prepare(`
  SELECT json_extract(json_extract(p.data, '$.state.input'), '$.filePath') as fp
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.tool') = 'read'
  ORDER BY m.time_created
`).all(sessionId);

console.log("Files read in Vercel session:");
for (const r of readFiles) {
  console.log(`  ${r.fp}`);
}

// Get the last edit from Vercel session
const edits = db.prepare(`
  SELECT json_extract(json_extract(p.data, '$.state.input'), '$.filePath') as fp,
         substr(json_extract(json_extract(p.data, '$.state.input'), '$.newString'), 1, 200) as newstr
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.tool') = 'edit'
  ORDER BY m.time_created
`).all(sessionId);

console.log("\nEdits in Vercel session:");
for (const e of edits) {
  console.log(`  ${e.fp}: ${(e.newstr || '').replace(/\n/g, ' ')}`);
}

db.close();
