# 主站内容核对与更新报告

## 范围与依据

- 核对首页、Projects、Résumé、Timeline、Contact、404，以及 PDF 下载入口和共用页脚。
- 事实依据：[当前中文 PDF 简历](https://assets.zheyucao.com/ZheyuCao_Resume_zh-cn.pdf)。另用保留版面的 PDF 文本确认了竞赛月份与各行对应关系。
- 网站技术栈与托管信息依据 `package.json`、`astro.config.mjs`；不是从个人简历推断。
- PDF 是精选内容，不是完整清单。没有因 PDF 未收录而删除网站上的项目、奖项、兴趣、账户或额外团队贡献。
- 论文测试页及其相关组件不纳入本次主站提交和部署；README 未改。本报告记录内容变更与验证依据，具体提交和部署结果另行报告。

## 1. 首页

| 项目 | 原来 | 最终内容 | 理由 |
| --- | --- | --- | --- |
| 当前身份 | `a student majoring in Computer Science` | `a master’s student in Intelligent Science and Engineering`，学校仍为 Northwestern Polytechnical University | PDF 明确写明自 2026.09 起攻读智能科学与工程硕士。 |
| 本科状态 | 未说明本科已经毕业 | 补充 2026.06 获得 NPU 计算机科学与技术学士学位 | 区分已完成的本科学习与当前硕士阶段。 |
| 研究兴趣 | `Currently, I am exploring the field of AI and Deep Learning, with a specific focus on Multimodal LLMs.` | `My research focuses on multimodal large language models. I also enjoy building software projects.` | 根据最新说明，当前研究方向主要为 MLLM，不再将 embodied AI 列为当前方向；保留软件开发兴趣。 |
| About me 内容边界 | 原简介没有论文列表；更新过程中曾补充论文段落 | 按要求移除新增的 `My work includes…` 段落，最终不列论文 | About me 只保留身份、教育背景和兴趣；论文留在 Publications。 |
| 技术术语大小写 | Keep in touch 正文使用 `Deep Learning`；uniOS 摘要使用 `Operating System`、`Assembly` | 分别改为 `deep learning`、`operating system`、`assembly` | 普通技术术语在正文中使用小写；AI、LLMs、C 等缩写或语言名称保留规范大小写。 |
| TeleAI 动态 | 仅有 October 2025，摘要只提 embodied AI | 显示 October 2025–August 2026，使用 `Completed`，补充 multimodal LLMs、UAVs、embodied AI | PDF 明确提供完整日期和方向；实习已经结束。 |
| 毕业荣誉 | `NPU Excellent Graduate Student` | `NPU Outstanding Graduate` | PDF 是“优秀毕业生”；graduate student 容易被理解为研究生。 |
| 精选四条 | 原有四条为论文发表、毕业荣誉、TeleAI 实习、国家奖学金；新增硕士动态时曾挤掉国家奖学金 | 最终仍保留 Panel2Protocol 发表、TeleAI 科研实习、NPU 优秀毕业生、China National Scholarship，按既有时间规则显示 | 按要求优先保留重要成果。硕士入学仅在 About me 和完整时间线保留，不占首页精选。 |

## 2. Projects

| 项目 | 原来 | 更新后 | 理由 |
| --- | --- | --- | --- |
| uniOS 项目结束月份 | February 2025 | January 2025 | PDF 写明 2024.09–2025.01；网页简历原有 uniOS 日期也已经是 January 2025。 |
| uniOS 内核功能 | 列出 bootloader、paging、scheduling、system calls，没有列中断处理 | 增加 interrupt handling | PDF 明确列出了中断处理，补全项目功能说明。 |

Angine Sans、个人网站项目、uniOS 的双人图形子系统、渲染和窗口管理等额外描述保留；不因 PDF 省略而删减。

## 3. Résumé

| 项目 | 原来 | 更新后 | 理由 |
| --- | --- | --- | --- |
| Profile 当前身份 | `a student at Northwestern Polytechnical University` | 明确为 Intelligent Science and Engineering 硕士生，并说明当前研究聚焦 multimodal large language models | 与首页和最新研究方向说明一致。原有开发、语言学、技术与美学兴趣保留。 |
| 硕士专业与状态 | `Master of Engineering in Intelligence Science and Technology`，`Admitted`，只显示 September 2026 | `Master’s student in Intelligent Science and Engineering`，September 2026–Present | 修正专业名称中的 Technology，并将已入学状态与“自 2026.09”对齐；不虚构毕业时间。 |
| TeleAI 日期 | November 2025–Present | October 2025–August 2026 | PDF 明确给出实习起止日期。 |
| TeleAI 研究内容 | `Focus: Embodied AI, Vision-Language Models.` | multimodal large language models、UAVs、embodied AI；补充无人机指代表达多目标追踪项目的数据集构建与方法研究 | 用 PDF 中的具体研究内容替代过于宽泛的旧说明，不扩大职责。 |
| 西湖大学实习内容 | `Focus: LLM Prompting, Reasoning, Chain of Thought.` | 明确为 deep learning 与 large language models 的科研训练，并保留 prompting、reasoning、chain of thought | PDF 强调基础理论与研究方法训练；网页独有的具体方向不因此删除。导师与原有日期保留。 |
| V5++ 队长任期及团队 | May 2023–July 2025；团队未注明 UAV | May 2023–June 2024；团队注明 UAV | PDF 明确给出无人机团队队长任期。没有把更晚的团队活动全部当作队长任期。 |
| V5++ 职责说明 | 主要是团队运营、Technical Director、招新、技术考核和 DevOps | 补充系统架构、技术选型、服务器管理、计算机视觉；招新、2023–2025 技术考核、DevOps 和既有团队荣誉放在额外团队贡献中保留 | 对齐 PDF 的队长职责，同时保留网站独有、可能覆盖更长时期的团队工作。 |
| 国家奖学金强调 | Résumé 中 `China National Scholarship` 为普通字重 | 标题加粗，继续位于 Honors & Awards 首位 | 按要求突出最重要的荣誉；沿用现有荣誉标题的加粗方式，不修改全局字重。 |
| 毕业荣誉名称 | `NPU Excellent Graduate Student` | `NPU Outstanding Graduate` | 与“优秀毕业生”及首页、时间线的表达一致。 |
| 三项校级奖励 | 2024.11 仅写 First-Class Scholarship；2023.11、2025.11 仅写 Second-Class Scholarship | 分别补充 `NPU Outstanding Student & … Scholarship` | PDF 对应各年均同时列出“优秀大学生”与奖学金。 |
| 第二项机器人大赛一等奖月份 | November 2024 | October 2024 | PDF 原始行列版面列出的三次机器人大赛日期为 2023.10、2024.05、2024.10；2023.10 为二等奖，另外两次为一等奖。条目文件名同步修正，避免继续携带错误月份。 |
| 机器学习工具 | 技能栏没有 PyTorch、vLLM | 新增 Machine Learning 分类，列出 PyTorch、vLLM | PDF 明确写明熟练使用；采用产品规范大小写。 |
| Linux | 技能栏未列出 | 加入 Tools & DevOps | PDF 明确写明熟悉 Linux。既有工具保留。 |
| RViz 大小写 | `Rviz` | `RViz` | 使用产品名称的规范写法。 |
| uniOS 功能说明 | `Bootloader, Paging, Process Scheduling, Syscalls, etc.` | 明确列出 bootloader development、interrupt handling、paging、process scheduling、system calls | 补充 PDF 中的中断处理，并统一正文技术术语写法。 |
| 网站技术栈 | 没有列 UnoCSS；托管写作 `Github Pages` | 补充 UnoCSS，托管改为 Cloudflare Pages | 当前依赖含 UnoCSS，Astro 配置包含 Cloudflare Pages 的重定向集成；旧托管说明已过期。 |
| 科研邮箱 | 只有 `hi@zheyucao.com` | 增加 `zheyu@zheyucao.com`，同时保留 `hi@zheyucao.com` | 对齐 PDF 使用的邮箱，但不据此认定原邮箱失效。 |
| 在投论文 | 原 Publications 仅有 Panel2Protocol | 已按前一轮要求加入 PanelSims，列完整标题和五位作者，标注 `Submitted to CVPR 2027` | PDF 明确列为在投，不写成录用，不虚构投稿日期或论文链接。 |

本科成绩、CET-4、其他奖项、创新训练项目、语言学兴趣、JavaScript、Web 技术及其他原有内容保留。Panel2Protocol 的已有完整期刊信息及 DOI 保留，不因 PDF 仅写期刊名而删减。

## 4. Timeline

| 项目 | 原来 | 更新后 | 理由 |
| --- | --- | --- | --- |
| V5++ 队长时间 | August 2024 的单次就任事件 | May 2023–June 2024 的任期记录 | PDF 明确给出队长起止时间；与 Résumé 同步。 |
| V5++ 队长内容 | 泛泛描述运营及技术方向 | 注明 UAV 团队，补充团队管理、系统架构、技术选型、服务器管理、计算机视觉及团队竞赛获奖 | 均来自 PDF，不将后续其他贡献强行归入队长任期。 |
| 加入 V5++ 的描述 | 未注明 UAV，正文写 `Robotic Vision` | 注明 UAV，正文改为 `robotic vision` | 补充团队方向并统一普通术语大小写；原加入日期保留。 |
| 西湖大学实习日期 | 仅显示 September 2024 | July 2024–September 2024 | 补全 PDF 给出的实习区间，不再只有结束月份。 |
| 西湖大学实习内容 | 主要提 prompting、reasoning | 补充 deep learning、LLM 的基础理论与研究方法训练，保留 prompting、reasoning | 与 PDF 的科研训练定位一致，同时保留网页已有具体内容。 |
| 第二项机器人大赛一等奖 | November 2024 | October 2024 | 与 PDF 和 Résumé 同步。与同月的 China Robot Championship 一等奖仍是两条不同记录，没有合并。 |
| 2025 年校级荣誉 | 时间线只有 2023 年的同类二等奖学金记录 | 新增 November 2025 的 Outstanding Student & Second-Class Scholarship，非首页精选 | PDF 和原网页版简历均已有该奖项；补齐时间线，不影响首页四条。 |
| 2024.05 机器人大赛 | 仅写国家级一等奖 | 补充 UAV Challenge 的技术选型、无人机控制、视觉算法职责 | 来自 PDF 的对应项目描述。 |
| 2023.10 机器人大赛 | 仅写国家级二等奖 | 补充先进视觉 3D 识别项目中的 Qt 应用、相机 SDK、模型微调、识别策略 | 来自 PDF 的对应项目描述。 |
| 硕士入学与近期动态 | 原缺少硕士入学事件；TeleAI 和毕业荣誉已在上一轮更新 | 硕士入学保留为非精选事件；既有 TeleAI 完整日期、毕业荣誉、论文发表和国家奖学金保持一致 | 补齐经历，但不让普通入学动态替代重要首页成果。 |
| PanelSims 在投动态 | 只有 Résumé 的 Publications 条目，Timeline 未收录 | 新增 `November 2026 — PanelSims submitted to CVPR 2027`，非首页精选，列完整标题及作者 | 起初按年份记录；本人随后明确投稿月份为 11 月，现按确认信息更新为 `2026-11`，不将投稿写成录用。 |

PanelSims 投稿日期按本人确认更新为 `2026-11`。其他 PDF 未列出的历史记录保留。

## 5. Contact 与共用页脚

| 项目 | 原来 | 更新后 | 理由 |
| --- | --- | --- | --- |
| Contact 科研邮箱 | 页面没有 `zheyu@zheyucao.com`，已有 `hi@zheyucao.com` 和 `me@angine.tech` | 新增 Research email：`zheyu@zheyucao.com`；原邮箱、GitHub 账户和 WeChat 保留 | PDF 提供了明确的科研联系地址，但不能据此认定旧邮箱或旧账户已失效。新增项不增加首页及页脚邮箱图标。 |
| 共用页脚身份 | `Currently a senior undergraduate student at Northwestern Polytechnical University, learning Computer Science and AI.` | `A master’s student in Intelligent Science and Engineering at Northwestern Polytechnical University, researching multimodal large language models.` | 所有页面共用的本科身份已过期；当前方向按最新说明聚焦 MLLM，历史实习和论文中的具身方向不删除。 |

## 6. 检查后不需要修改的入口

| 页面或入口 | 检查结果 | 处理 |
| --- | --- | --- |
| 404 | 原说明文字及 Go back / Home 入口有效，没有个人经历的过期事实 | 不修改 404 的正文、动画或布局；只随共用页脚更新身份。 |
| Résumé 的 PDF 按钮 | 指向当前中文 PDF | 保留。 |
| `/pdf`、`/resume/pdf`、`/resume.pdf` | 线上实际请求均返回 301，并指向当前 PDF 地址 | 保留。 |
| PDF 文件 | 已成功下载并提取版面文本 | 不修改 PDF。 |

## 7. 验证记录

- 实际浏览首页、Projects、Résumé、Timeline、Contact、404，逐页核对日期、身份、论文状态、邮箱及保留内容。
- 验证 Timeline 的 Honors、Experiences、All 实际筛选：新增荣誉可见，修正后的实习和队长区间可见，切回 All 后恢复完整事件。
- 6 个页面 × 深浅两种主题 × 320、390、768、1440px 四种屏宽，共 48 组布局检查，无页面横向溢出；查看了桌面教育/荣誉和手机实习段落的实际截图。
- 首页仍为四条精选，China National Scholarship 在内；硕士入学不占首页位置；About me 没有论文列表。
- `pnpm check`：0 errors、0 warnings、0 hints。
- `pnpm build`：通过。论文测试路由未输出生产页面。
- `pnpm test:run`：24 个测试文件、238 项测试全部通过。
- 发布范围仅包含主站更新；部署需从已提交的干净副本构建，不使用含论文测试代码的工作区产物。

## 8. 年份级日期精度修复

| 项目 | 原来 | 更新后 | 理由 |
| --- | --- | --- | --- |
| 只填年份的日期 | 数据允许 `YYYY`，但 `2026` 会显示为 `January 2026` | `2026` 显示为 `2026`；有月份的数据仍显示月份 | 不给模糊日期添加并不存在的月份；Timeline、Résumé、Projects 和首页共用同一个格式化函数。 |
| 混合精度区间 | 年份端也被补成 January | `2024` 至 `2026-09` 显示为 `2024 – September 2026`；两端分别保留原精度 | 修正日期显示，不改变既有排序规则。 |
| 日期回归覆盖 | 旧用例把年份补成 January 的行为写死 | 删除这些旧断言，新增六项覆盖年份、混合精度、同年区间与 Present 的回归用例 | 修复前六项失败，修复后通过，避免重新引入虚假的月份精度。 |
| 筛选测试中的实现断言 | 某旧用例只断言 requestAnimationFrame / cancelAnimationFrame 的调用次数，全量测试中失败 | 删除这个实现计数用例及其无用清理钩子；保留筛选可见性与末项标记的行为用例，未修改筛选生产逻辑 | 不将内部调度次数作为产品契约；另在真实浏览器中验证了连续切换后最终选择生效。 |

实际浏览 Timeline 的 Publications 分类，确认 PanelSims 状态为 submitted、完整作者显示正常，手机无横向溢出；后续按本人确认将日期从年份 `2026` 更新为 `November 2026`。首页仍保留原四条精选，不加入这条在投动态。
