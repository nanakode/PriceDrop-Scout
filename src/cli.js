import { cmdCheck } from './commands.js'
#!/usr/bin/env node
import { run } from './index.js';
run(process.argv).catch(e=>{ console.error(e.message||e); process.exit(1); });
