const { spawn } = require('child_process');

const proc = spawn('npx.cmd', ['-y', '@playwright/mcp@latest', '--headless'], {
  shell: true,
  stdio: ['pipe', 'pipe', 'pipe'],
});

let buffer = '';
let stderr = '';

proc.stdout.on('data', (chunk) => {
  buffer += chunk.toString();
  const lines = buffer.split(/\r?\n/);
  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const msg = JSON.parse(line);
      if (msg.id === 2 && msg.result && Array.isArray(msg.result.tools)) {
        console.log('MCP_VERIFY_OK:', JSON.stringify({
          toolCount: msg.result.tools.length,
          sampleTools: msg.result.tools.slice(0, 8).map((t) => t.name),
        }));
        proc.kill();
        process.exit(0);
      }
    } catch {
      // Partial line, wait for more data
    }
  }
});

proc.stderr.on('data', (chunk) => {
  stderr += chunk.toString();
});

proc.stdin.write(
  JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'verify-mcp', version: '1.0.0' },
    },
  }) + '\n'
);
proc.stdin.write(
  JSON.stringify({
    jsonrpc: '2.0',
    method: 'notifications/initialized',
  }) + '\n'
);
proc.stdin.write(
  JSON.stringify({
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
  }) + '\n'
);

setTimeout(() => {
  console.error('MCP_VERIFY_TIMEOUT', { buffer, stderr });
  proc.kill();
  process.exit(1);
}, 15000);
