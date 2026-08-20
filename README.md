# dsh-usage-stats

English | [简体中文](README.zh-CN.md)

A DeepSeek Harness plugin that displays token usage from local session logs in
the DSH web interface.

## Features

- Today, 7-day, 30-day, and all-time ranges.
- Input, output, and cache-read token totals.
- Per-provider and per-model breakdowns.
- Daily summaries and SVG charts.
- Local processing with no external analytics service.

## Compatibility

Tested with DSH `0.1.0-rc.8` and Node.js 22.

This project is not affiliated with the separate
[`Make0209/dsh-usage-stats`](https://github.com/Make0209/dsh-usage-stats) or
[`Ychris12138/dsh-usage-stats`](https://github.com/Ychris12138/dsh-usage-stats)
projects.

## Install

Clone the plugin to a persistent path owned by the DSH service account:

```bash
git clone https://github.com/qtimy/dsh-usage-stats.git ~/.dsh/plugins/dsh-usage-stats
dsh plugin --profile web add ~/.dsh/plugins/dsh-usage-stats
```

Restart DSH, then open the usage page in the web interface. Do not install a
local plugin from `/tmp`; DSH records a link to the source directory.

## Data access

The plugin reads DSH session logs from the local DSH home directory and serves
aggregate statistics to the DSH web client. It does not read API credentials,
calculate provider billing, or send usage data to an external service.

## Development

```bash
npm test
node --check lib/index.js
node --check lib/client.js
```

## License

MIT. See [LICENSE](LICENSE).
