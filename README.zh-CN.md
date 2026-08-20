# dsh-usage-stats

[English](README.md) | 简体中文

这是一个 DeepSeek Harness 插件，用于读取本地 session 日志，并在 DSH Web
界面中显示今日、7 天、30 天或全部时间的分模型 token 用量。它分别统计输入、
输出和缓存读取 token，并使用 SVG 绘制图表。

## 状态

本仓库从一台 DSH RC.8 部署中已经安装的插件文件恢复并完成脱敏。恢复出的文件
没有 Git 历史、作者、仓库 URL、README 或许可证文件；`package.json` 声明了
MIT。因此，本仓库只陈述当前代码和可以验证的来源事实，不作更强的作者身份主张。

另有两个无关联的公开插件使用相同包名：
[`Make0209/dsh-usage-stats`](https://github.com/Make0209/dsh-usage-stats) 与
[`Ychris12138/dsh-usage-stats`](https://github.com/Ychris12138/dsh-usage-stats)。
本代码不是这两个仓库的 fork。恢复时进行的规范化源码对比分别只发现 2.0% 和
4.2% 的特征行相同，少量重合属于常规 JavaScript/UI 样板。上述项目保留各自的
全部权利与署名。

## 安装

克隆到 DSH 服务账户拥有的持久路径，再添加该路径：

```bash
git clone https://github.com/qtimy/dsh-usage-stats.git ~/.dsh/plugins/dsh-usage-stats
dsh plugin --profile web add ~/.dsh/plugins/dsh-usage-stats
```

不要从 `/tmp` 安装本地插件；DSH 会记录指向该目录的链接。

## 数据边界

- 从本地 DSH home 目录读取 DSH session 日志。
- 不向外部服务发送用量数据。
- 不计算提供方费用，也不读取 API 凭据。
- 向已经认证的 DSH Web 客户端提供聚合 JSON。

本插件只在 DSH `0.1.0-rc.8` 上验证过。用于其他版本前请自行审查与测试。

## 开发

```bash
npm test
node --check lib/index.js
node --check lib/client.js
```

## 许可证

MIT。参见 [LICENSE](LICENSE)。
