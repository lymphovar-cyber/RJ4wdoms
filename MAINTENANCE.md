# WDOMS 倡议 · 仁济维护手册

温州医科大学仁济学院的学生倡议站，汇总同类院校先例，并提供可编辑的建言信与联署入口。
无需安装依赖；直接双击 [index.html](index.html) 即可离线预览。

## 快速部署

1. 将本目录下的 `index.html`、`css/`、`js/`、`data.json`、`README.md` 提交并推送到**本倡议的目标仓库** `main` 分支根目录。无需构建命令或后端。
2. 打开目标仓库 **Settings → Pages**。在 **Build and deployment** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，再保存。
3. 等待部署完成，点击 **Visit site** 并确认 HTTPS 可用。资源使用相对路径，支持 GitHub Pages 项目子目录。
4. 将实际仓库和站点 HTTPS 地址分别填入 `contactInfo.githubUrl` 和 `contactInfo.pageUrl`，再提交推送。可用微信或 QQ 打开正式链接确认外跳、复制和图片保存。

## 本地预览

- 直接打开 `index.html` 可以查看先例、对照表、心声、FAQ，也可以编辑和复制建言信、生成海报。
- 在 `file://` 下不请求 `data.json`，直接使用 [js/app.js](js/app.js) 的 `FALLBACK_DATA`。HTTP(S) 下先显示快照，随后加载 [data.json](data.json)；请求失败或超时就保留快照。
- 离线且未配置公开网址时，分享文案不包含本地文件路径。海报提示部署后显示公开网址。首次访问未缓存的线上页面仍需网络；本站不注册 Service Worker。

## 发布前核验

1. 打开 [WDOMS 官方查询](https://search.wdoms.org/)，按国家、城市、院校英文名和历史校名交叉检索。分别判断本部、独立学院和合作项目是否有各自条目。
2. 在详情页核对院校名称、地址、项目与 FAIMER School ID，再填写 `schoolInfo.*.faimer_id`、`precedents[].faimer_id` 和收录状态。找不到确切条目时保留 `TODO`，不从相近校名推断 ID；不以母校或合作校条目替代独立条目。
3. 核对 `peerComparison`。核实豫北医学院与原新乡医学院三全学院的名称沿革，并复查倡议资料所指波兰合作校 `F0001600` 条目是否涉及中波项目。未证实的年份或项目关联不作为公开事实。
4. 对涉及 ECFMG 的表述，另查条目的 **Sponsor Notes** 和适用毕业年份。WDOMS 收录不是 ECFMG 个人认证、国内专业认证或境外执业许可；申请资格、费用和材料以主管机构现行规则为准。
5. 确认该轮院校数据后，将 `metadata.verifiedOn` 写为实际核验日（`YYYY-MM-DD`）。这与联署人数更新时间不同，未核验时页面不公开候选 ID。

## 数据维护

| 字段 | 何时更新 |
| --- | --- |
| `stats.currentSignatures` | 按已核对、去重的结果填写整数。默认 `328` 只是示例。 |
| `stats.targetSignatures` | 填写公开目标人数，必须为正整数。 |
| `stats.confirmed` / `metadata.lastUpdated` | 拿到可靠统计后将 `confirmed` 改为 `true`，并填写统计更新时间。每次更新提交并推送，计数不随表单实时变化。 |
| `contactInfo.signUpFormUrl` | 填写可在微信内打开的正式 HTTPS 表单地址。发布前确认匿名选项、数据最小化和隐私说明。 |
| `contactInfo.deanEmail` / `contactInfo.academicAffairsEmail` | 仅填写学院官方公开邮箱。若提供的是线上信箱，可分别使用 `deanUrl`、`academicAffairsUrl` 设置 HTTPS 地址。地址不从 WDOMS 推断。 |
| `contactInfo.schoolContactsVerified` | 在学院官网核对各入口的用途与地址后改为 `true`；尚未核验的对应字段保留 `TODO`。 |
| `contactInfo.githubUrl` / `contactInfo.pageUrl` | 填写目标仓库和部署后的页面地址。没有有效仓库地址时，页脚不显示该链接。 |
| `voices` / `voicesConfirmed` | 示例寄语不视为真实引述。替换为经许可的匿名留言后，设置 `voicesConfirmed: true`。 |
| `letterTemplate` | 更新建言信模板；离线模板一并同步。 |

修改公开数据后，至少核对一次普通加载和本地直开。若维护离线版，同步更新 `FALLBACK_DATA` 对应的公开快照；不要加入非公开联系人、表单响应、姓名、学号或其他联署明细。

## 自查清单

- 在 375px 与 430px 宽度下确认首屏可见状态、标题和主行动按钮；页面没有横向滚动，只有表格区域可横滑。
- 查看浏览器网络面板，确认首载只请求站内文件；阻断 `data.json`，确认站点仍能渲染。
- 测试编辑后复制、FAQ 展开、锚点跳转、吸底行动条及 750 × 1334 PNG 保存。
- 检查未配置的邮箱、表单、仓库链接及待复核编号没有暴露给访客。正式发布前用微信真机复测。

## 贡献与说明

提交资料修订时请附官方来源、核验日期及适用范围。此站为非官方学生公共倡议，不代表学院，也不提供执业、招生或签证资格认定。

## 许可

此项目采用 Apache-2.0 许可。详见目标仓库的 [LICENSE](https://github.com/lymphovar-cyber/RJ4wdoms/blob/main/LICENSE)。
