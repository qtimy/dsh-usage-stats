# dsh-usage-stats

English | [简体中文](README.zh-CN.md)

A DeepSeek Harness plugin that reads local session logs and displays per-model
token usage for today, 7 days, 30 days, or all time. It reports input, output,
and cache-read tokens and renders its charts as SVG in the DSH web interface.

## Status

This repository was reconstructed from the plugin installed on one DSH RC.8
deployment and then sanitized. The recovered files had no Git history, author,
repository URL, README, or license file; they declared MIT in `package.json`.
This repository therefore makes no claim about authorship beyond the code and
provenance that can be verified here.

Two unrelated public plugins already use the same package name:
[`Make0209/dsh-usage-stats`](https://github.com/Make0209/dsh-usage-stats) and
[`Ychris12138/dsh-usage-stats`](https://github.com/Ychris12138/dsh-usage-stats).
This code is not a fork of either repository. A normalized source comparison at
recovery time found 2.0% and 4.2% matching distinctive lines respectively; the
small overlap was ordinary JavaScript/UI boilerplate. Those projects retain all
of their own rights and attribution.

## Install

Clone to a persistent path owned by the DSH service account, then add that path:

```bash
git clone https://github.com/qtimy/dsh-usage-stats.git ~/.dsh/plugins/dsh-usage-stats
dsh plugin --profile web add ~/.dsh/plugins/dsh-usage-stats
```

Do not install a local plugin from `/tmp`; DSH records a link to the directory.

## Data boundary

- Reads DSH session logs from the local DSH home directory.
- Does not send usage data to an external service.
- Does not calculate provider cost or inspect API credentials.
- Serves aggregate JSON to the authenticated DSH web client.

The plugin has only been validated against DSH `0.1.0-rc.8`. Review it before
using it with another release.

## Development

```bash
npm test
node --check lib/index.js
node --check lib/client.js
```

## License

MIT. See [LICENSE](LICENSE).
