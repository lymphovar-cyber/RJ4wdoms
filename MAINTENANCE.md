# WDOMS 倡议 · 仁济维护手册

温州医科大学仁济学院的学生倡议站，汇总同类院校先例，并提供可编辑的建言信与联署入口。
无需安装依赖；直接双击 [index.html](index.html) 即可离线预览。

## 快速部署

1. 将本目录下的 `index.html`、`css/`、`js/`、`assets/`、`data.json`、`README.md` 提交并推送到**本倡议的目标仓库** `main` 分支根目录。
2. 打开目标仓库 **Settings → Pages**。在 **Build and deployment** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，再保存。
3. 等待部署完成，点击 **Visit site** 并确认 HTTPS 可用。资源使用相对路径，支持 GitHub Pages 项目子目录。
4. 将实际仓库和站点 HTTPS 地址分别填入 `contactInfo.githubUrl` 和 `contactInfo.pageUrl`，再提交推送。可用微信或 QQ 打开正式链接确认外跳、复制和图片保存。

## 启用 Cloudflare 在线签名

在 `worker/` 目录运行 Wrangler。首次部署需要在有 Workers 和 D1 权限的 Cloudflare 账号登录。

```powershell
npx wrangler@4 login
npx wrangler@4 d1 create rj4wdoms-signatures
```

把创建结果中的 `database_id` 写入 `worker/wrangler.toml` 的 D1 绑定，保留绑定名 `DB`。`SITE_ORIGIN` 填写网站的 origin（协议和主机名，无项目路径）。当前仓库已填 `https://lymphovar-cyber.github.io`。

```powershell
npx wrangler@4 d1 migrations apply rj4wdoms-signatures --remote
npx wrangler@4 deploy
```

确认部署输出的 HTTPS 地址可访问，在其后加 `/api/signatures`，将完整接口地址填入站点的 `data.json` → `contactInfo.signatureApiUrl`。推送前确认接口返回有效签名总数。GitHub Pages 更新后，用国内网络的微信、QQ 分别测试带署名提交、总数刷新和撤回。启用在线签名后，页面使用 D1 的当前有效记录数。若停用在线签名，将 `signatureApiUrl` 设回 `null`。

在本地先执行 `npx wrangler@4 d1 migrations apply rj4wdoms-signatures --local`，再运行 `npx wrangler@4 dev --var SITE_ORIGIN:http://127.0.0.1:8080`。将本地静态站通过 `http://127.0.0.1:8080` 打开，测试时把 `signatureApiUrl` 指向 `http://127.0.0.1:8787/api/signatures`。发布前恢复线上 HTTPS 地址或 `null`。

签名表保存身份类别、署名（匿名时为空）、选填留言、时间和撤回码哈希。新版表单在提交前告知留言将公开，并在提交时明确标记公开。历史留言和旧版表单的留言保持私密。仅在参与者同意公开署名时展示署名和身份，其他公开留言以匿名显示。名单不返回签署时间或撤回码。仅授予负责联署的维护人员 D1 访问权限，避免导出或传播签名。有效记录在 180 天后停止计数，Worker 的每日定时任务清理已到期记录。撤回会立即清除活动记录中的身份、署名和留言，短期留存凭证哈希以防止延迟请求恢复已撤回的签名。Cloudflare 的 [D1 恢复历史](https://developers.cloudflare.com/d1/reference/time-travel/) 仍可能短期包含已删除记录。请在生产环境维持请求内容日志关闭。接口按 IP 作基础限流，签名统计按有效提交计数，未验证参与者身份。同一次请求重试沿用同一份凭证。

## 自定义域名统一入口

主接口与公开名单优先使用自定义域名 `contactInfo.signatureApiUrl`（当前配置为 `https://rj4wdoms-api.acretiondisk.top/api/signatures`），以提升国内网络与微信内置浏览器下的连接稳定性；当主接口发生网络超时或不可达时，前端会自动回退至 `contactInfo.backupSignatureApiUrl`（原 `*.workers.dev` 地址）。

代理入口源码与 Service Binding 配置位于 `worker/public-list/`，通过 `npx wrangler@4 pages deploy public --branch main` 发布。Cloudflare Pages 项目绑定 `rj4wdoms-api.acretiondisk.top`，阿里云 DNS 的同名 CNAME 指向 `rj4wdoms-public-list.pages.dev`。代理入口转发 `/api/signatures` 的 `GET / POST / DELETE / OPTIONS` 全部方法，主 Worker 则对读请求启用 15 秒边缘缓存与独立读限流（180 次/分钟），并在写入或撤回时自动清理读缓存。

## 本地预览

- 直接打开 `index.html` 可以查看资料、生成个人签名、复制建言信和生成海报。
- 在 `file://` 下不请求 `data.json`，直接使用 [js/app.js](js/app.js) 的 `FALLBACK_DATA`。HTTP(S) 下先显示快照，随后加载 [data.json](data.json)；请求失败或超时就保留快照。
- 分享使用配置的公开网址。首次访问未缓存的线上页面仍需网络。

## 发布前核验

1. 打开 [WDOMS 官方查询](https://search.wdoms.org/)，按国家、城市、院校英文名和历史校名交叉检索。分别判断本部、独立学院和合作项目是否有各自条目。
2. 在详情页核对院校名称、地址、项目与 FAIMER School ID，再填写 `schoolInfo.*.faimer_id`、`precedents[].faimer_id` 和收录状态。找不到确切条目时使用 `null`。
3. 核对 `peerComparison`。核实豫北医学院与原新乡医学院三全学院的名称沿革，并复查倡议资料所指波兰合作校 `F0001600` 条目是否涉及中波项目。未证实的年份或项目关联不作为公开事实。
4. 对涉及 ECFMG 的表述，另查条目的 **Sponsor Notes** 和适用毕业年份。WDOMS 收录不是 ECFMG 个人认证、国内专业认证或境外执业许可；申请资格、费用和材料以主管机构现行规则为准。
5. 确认该轮院校数据后，将 `metadata.verifiedOn` 写为实际核验日（`YYYY-MM-DD`）。FAIMER ID 仅录入经名录确认的编号。

## 数据维护

| 字段 | 何时更新 |
| --- | --- |
| `stats.currentSignatures` | 按已核对、去重的结果填写整数。没有汇总数据时保持 `null`。 |
| `stats.confirmed` / `metadata.lastUpdated` | 未启用 Worker 时可手动维护经过核对的统计。启用在线签名后，D1 总数优先。 |
| `contactInfo.signatureApiUrl` | 主签名 HTTPS 接口地址（推荐自定义域名），以 `/api/signatures` 结尾。设为 `null` 时保留本机复制签名。 |
| `contactInfo.backupSignatureApiUrl` | 备用签名 HTTPS 接口地址（如原 `workers.dev` 地址），主接口网络不可达时自动回退。 |
| `contactInfo.signUpFormUrl` | 未启用 Worker 时可配置外部收集表。 |
| `contactInfo.deanEmail` / `contactInfo.academicAffairsEmail` | 仅填写学院官方公开邮箱。若提供的是线上信箱，可分别使用 `deanUrl`、`academicAffairsUrl` 设置 HTTPS 地址。地址不从 WDOMS 推断。 |
| `contactInfo.schoolContactsVerified` | 在学院官网核对邮箱或院长信箱用途与地址后改为 `true`。尚未核验的对应字段保持 `null`。 |
| `contactInfo.githubUrl` / `contactInfo.pageUrl` | 填写目标仓库和部署后的页面地址。没有有效仓库地址时，页脚不显示该链接。 |
| `voices` / `voicesConfirmed` | 仅收录经授权公开的匿名留言。设置 `voicesConfirmed: true` 后显示该区。 |
| `letterTemplate` | 更新建言信模板；离线模板一并同步。 |

修改公开数据后，至少核对一次普通加载和本地直开。若维护离线版，同步更新 `FALLBACK_DATA` 对应的公开快照；不要加入非公开联系人、表单响应、姓名、学号或其他联署明细。

## 自查清单

- 在 375px 与 430px 宽度下确认首屏可见状态、标题和主行动按钮；页面没有横向滚动，只有表格区域可横滑。
- 查看浏览器网络面板，确认请求只访问本站和已配置的 Worker。阻断 `data.json`，确认站点仍能渲染。
- 测试编辑后复制、FAQ 展开、锚点跳转、吸底行动条及 750 × 1334 PNG 保存。
- 检查未配置的邮箱、表单、仓库链接及待复核编号没有暴露给访客。正式发布前用微信真机复测。

## 贡献与说明

提交资料修订时请附官方来源、核验日期及适用范围。此站为非官方学生公共倡议，不代表学院，也不提供执业、招生或签证资格认定。

## 许可

此项目采用 Apache-2.0 许可。详见目标仓库的 [LICENSE](https://github.com/lymphovar-cyber/RJ4wdoms/blob/main/LICENSE)。
