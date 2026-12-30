# 20天辅音组合训练营 · 配套音频站

面向 5–8 岁儿童及家长的独立轻量静态音频站，配合纸质版《辅音组合自然拼读训练营》（UNIT 1 Consonant Digraphs + UNIT 2 Blends，共 20 天）使用，与其他级别音频站完全独立。

## 音频命名规则（放入 `audio/` 目录）
- 推荐规范命名：`day01-1.m4a` ~ `day20-3.m4a`（同时兼容原 `1a/1b`~`10a/10b` 及 `gl pl sl1`、`br cr dr2` 等组合名，支持 `.mp3 / .m4a / .aac / .ogg / .wav`）
- 数字后缀与动态板块适配：
  - **Day 01–10**：`1` = 单词和拼读，`2` = 开口说句子（界面显示 2 张卡片；若后续补录 `day01-3.m4a` 并重跑清单脚本，自动升级为 3 张卡片）
  - **Day 11–20**：`1` = 单词和读音，`2` = 开口说句子，`3` = 单词小火车（界面显示 3 张卡片）

## 更新音频步骤
1. 将新音频放入 `audio/` 目录；
2. 运行清单生成脚本（无需修改任何网页代码）：
   ```bash
   python scripts/generate-manifest.py
   ```
3. 重新推送至 GitHub Pages 即可生效。

## URL 参数直达（一课一码）
- 默认首页 Day 01：`index.html`
- 直达某一天：`index.html?day=1` 至 `index.html?day=20`

## 本地预览
```bash
python -m http.server 8083
```
浏览器打开 `http://localhost:8083`。
