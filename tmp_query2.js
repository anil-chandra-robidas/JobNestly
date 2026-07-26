const db = require('better-sqlite3')('C:/Users/user/.local/share/mimocode/mimocode.db', {readonly:true});

// Get all non-checkpoint-writer sessions for job-board
const sessions = db.prepare(`
  SELECT id, title, time_created FROM session 
  WHERE directory LIKE '%job-board%' 
    AND title NOT LIKE '%checkpoint-writer%'
  ORDER BY time_created DESC LIMIT 15
`).all();

console.log("=== Non-checkpoint sessions for job-board ===");
for (const s of sessions) {
  console.log(`\n--- ${s.id} | ${s.title} | ${new Date(s.time_created).toISOString()} ---`);
  
  // Get user messages
  const userMsgs = db.prepare(`
    SELECT json_extract(data, '$.role') as role, time_created
    FROM message WHERE session_id = ? AND json_extract(data, '$.role') = 'user'
    ORDER BY time_created
  `).all(s.id);
  
  // Get assistant text parts 
  const textParts = db.prepare(`
    SELECT substr(json_extract(p.data, '$.text'), 1, 300) as text_preview
    FROM message m 
    JOIN part p ON p.message_id = m.id
    WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
      AND json_extract(p.data, '$.type') = 'text'
    ORDER BY m.time_created
    LIMIT 5
  `).all(s.id);
  
  // Get tool calls summary
  const toolCalls = db.prepare(`
    SELECT json_extract(p.data, '$.tool') as tool, count(*) as cnt
    FROM message m 
    JOIN part p ON p.message_id = m.id
    WHERE m.session_id = ? AND json_extract(m.data, '$.role') = 'assistant'
      AND json_extract(p.data, '$.type') = 'tool'
    GROUP BY tool ORDER BY cnt DESC
  `).all(s.id);

  console.log(`  User messages: ${userMsgs.length}`);
  if (textParts.length > 0) {
    for (const tp of textParts) {
      const preview = (tp.text_preview || '').replace(/\n/g, ' ').trim();
      if (preview) console.log(`  Assistant: "${preview.substring(0, 200)}"`);
    }
  }
  if (toolCalls.length > 0) {
    console.log(`  Tools: ${toolCalls.map(t => `${t.tool}(${t.cnt})`).join(', ')}`);
  }
}

db.close();
