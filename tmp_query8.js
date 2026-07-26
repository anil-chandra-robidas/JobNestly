const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Check what the Vercel session actually edited - look at raw part data
const sessionId = 'ses_063cfce31ffe56bG1I5RfhNxi0';
const editParts = db.prepare(`
  SELECT substr(p.data, 1, 800) as preview
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.tool') = 'edit'
  ORDER BY m.time_created
`).all(sessionId);

console.log("=== Vercel session edit tool parts ===");
for (const ep of editParts) {
  console.log(ep.preview);
  console.log('---');
}

// Check what files were read
const readParts = db.prepare(`
  SELECT substr(p.data, 1, 800) as preview
  FROM message m 
  JOIN part p ON p.message_id = m.id
  WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
    AND json_extract(p.data, '$.tool') = 'read'
  ORDER BY m.time_created
`).all(sessionId);

console.log("\n=== Vercel session read tool parts ===");
for (const rp of readParts) {
  console.log(rp.preview.substring(0, 500));
  console.log('---');
}

db.close();
