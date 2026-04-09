#!/usr/bin/env node
// PreToolUse hook - blocks reads of secret files (Read/Write/Edit AND Bash)
let input = '';
process.stdin.on('data', d => input += d);
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    // Check file_path (for Read/Write/Edit)
    const fp = (data.tool_input && data.tool_input.file_path) || '';
    // Check command (for Bash)
    const cmd = (data.tool_input && data.tool_input.command) || '';

    const secretPattern = /\.env($|\.)|secrets[\/\\]|credentials|\.pem$|\.key$|\.(?:p12|pfx)$|(?:^|[\/\\])\.ssh(?:[\/\\]|$)|(?:^|[\/\\])id_(?:rsa|dsa|ecdsa|ed25519)$|\.tfvars(?:\.json)?$|values[-_.]?secret\.ya?ml$|service-?account[^\/\\]*\.json$|gcp[^\/\\]*credentials?[^\/\\]*\.json$|sa-key[^\/\\]*\.json$/i;
    const bashSecretPattern = /\bcat\s+\.env|\bless\s+\.env|\bhead\s+\.env|\btail\s+\.env|\bgrep\b.*\.env|\bcp\s+\.env|\bmv\s+\.env|\bbase64\s+\.env|\bxxd\s+\.env|secrets[\/\\]|credentials|\.pem\b|\.key\b|\.(?:p12|pfx)\b|\.ssh[\/\\]|id_(?:rsa|dsa|ecdsa|ed25519)\b|\.tfvars(?:\.json)?\b|values[-_.]?secret\.ya?ml\b|service-?account[^\s]*\.json\b|gcp[^\s]*credentials?[^\s]*\.json\b|sa-key[^\s]*\.json\b/i;

    if (secretPattern.test(fp) || bashSecretPattern.test(cmd)) {
      console.log(JSON.stringify({ decision: 'block', reason: 'Blocked: accessing secret/credential files is not allowed.' }));
    } else {
      console.log(JSON.stringify({ decision: 'allow' }));
    }
  } catch (e) {
    console.log(JSON.stringify({ decision: 'block', reason: 'Hook error - blocking for safety' }));
  }
});
