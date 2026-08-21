# dsh-usage-stats

[English](README.md) | 简体中文

这是一个 DeepSeek Harness 插件，用于读取本地 session 日志，并在 DSH Web
界面中显示 token 用量。

## 功能

- 今日、7 天、30 天和全部时间范围。
- 输入、输出和缓存读取 token 统计。
- 按 provider 和模型分类统计。
- 每日汇总与 SVG 图表。
- 全部数据在本地处理，不依赖外部分析服务。

## 兼容性

已在 DSH `0.1.1-rc.1` 和 Node.js 22 上测试。

本项目与另外两个独立项目
[`Make0209/dsh-usage-stats`](https://github.com/Make0209/dsh-usage-stats) 和
[`Ychris12138/dsh-usage-stats`](https://github.com/Ychris12138/dsh-usage-stats)
没有关联。

## 安装

将插件克隆到 DSH 服务账户拥有的持久路径：

```bash
git clone https://github.com/qtimy/dsh-usage-stats.git ~/.dsh/plugins/dsh-usage-stats
dsh plugin --profile web add ~/.dsh/plugins/dsh-usage-stats
```

重启 DSH，然后在 Web 界面中打开用量页面。不要从 `/tmp` 安装本地插件；
DSH 会记录指向源码目录的链接。

## 数据访问

插件从本地 DSH home 目录读取 session 日志，并向 DSH Web 客户端提供聚合
统计。它不会读取 API 凭据、计算 provider 账单，也不会把用量数据发送到外部
服务。

## 开发

```bash
npm test
node --check lib/index.js
node --check lib/client.js
```

## 许可证

MIT。参见 [LICENSE](LICENSE)。
