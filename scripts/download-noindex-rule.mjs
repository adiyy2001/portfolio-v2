import { pathToFileURL } from 'node:url';

export const ZONE_ID = '33a1c8ce5a5cf47ad6b382fd17cde41b';

export const DESCRIPTION = 'adrianturbinski.pl downloads noindex';

export const downloadNoindexRule = {
  description: DESCRIPTION,
  expression:
    '(http.host in {"adrianturbinski.pl" "www.adrianturbinski.pl"} and starts_with(http.request.uri.path, "/wzornik/") and http.request.uri.path.extension in {"pdf" "zip"})',
  action: 'rewrite',
  action_parameters: {
    headers: {
      'X-Robots-Tag': { operation: 'set', value: 'noindex' },
    },
  },
  enabled: true,
};

export const hasRule = ruleset =>
  (ruleset?.rules ?? []).some(rule => rule.description === DESCRIPTION);

const api = async (token, path, init = {}) => {
  const response = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  const body = await response.json();
  if (!body.success) throw new Error(JSON.stringify(body.errors));
  return body.result;
};

const main = async () => {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token) throw new Error('CLOUDFLARE_API_TOKEN is missing');
  const entrypoint = `/zones/${ZONE_ID}/rulesets/phases/http_response_headers_transform/entrypoint`;
  const ruleset = await api(token, entrypoint);
  if (hasRule(ruleset)) return console.log('rule already present');
  if (!process.argv.includes('--apply')) {
    return console.log(
      `dry run, would add to ruleset ${ruleset.id}:\n${JSON.stringify(downloadNoindexRule, null, 2)}`,
    );
  }
  await api(token, `/zones/${ZONE_ID}/rulesets/${ruleset.id}/rules`, {
    method: 'POST',
    body: JSON.stringify(downloadNoindexRule),
  });
  console.log('rule added');
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch(error => {
    console.error(error.message);
    process.exit(1);
  });
}
