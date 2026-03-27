# xw-skills

English | [中文说明](#中文说明)

A Claude Code plugin and marketplace-ready repository for reusable skills.

`xw-skills` means **Xia Wan Skills (虾丸 SKILL)**. This repository is designed to host multiple Claude Code skills in one place and make them easier to install, maintain, and publish.

## Overview

This repository is structured as both:

- a **Claude Code plugin repository**
- a **Claude Code marketplace source repository**

That means after publishing it to GitHub, users can install it through Claude Code's plugin / marketplace flow, or manually install individual skills for local development.

## Repository Structure

```text
xw-skills/
├── .claude-plugin/
│   ├── marketplace.json
│   └── plugin.json
├── .gitignore
├── README.md
└── skills/
    └── diagram-generator/
        ├── SKILL.md
        ├── README.md
        ├── package.json
        ├── package-lock.json
        ├── scripts/
        ├── references/
        └── evals/
```

## Skill Catalog

### 1. `diagram-generator`
Path: `skills/diagram-generator`

**Purpose**
- Generate diagrams from natural language descriptions.

**Supported outputs**
- ASCII diagrams
- Mermaid source code
- SVG output

**Supported diagram types**
- Flowchart
- Sequence diagram
- Class diagram
- State diagram
- ER diagram
- XY chart

**Typical use cases**
- Explain a business workflow
- Visualize API or microservice interactions
- Draw database ER diagrams
- Describe system states and transitions
- Quickly turn requirements into diagrams

---

## Installation

## Option 1: Install through Claude Code Plugin / Marketplace

This is the recommended installation method for public users.

After this repository is published to GitHub, users can:

1. Add this repository as a Claude Code marketplace source
2. Install the `xw-skills` plugin from that marketplace
3. Use the included skills directly in Claude Code

### Metadata files used by Claude Code

Marketplace definition:

```text
.claude-plugin/marketplace.json
```

Plugin definition:

```text
.claude-plugin/plugin.json
```

Configured repository:

```json
"repository": "git@github.com:mir-xiong/xw-skills.git"
```

### Marketplace commands

After the repository is available on GitHub, the public installation flow in Claude Code can be documented like this:

```bash
# Add this repository as a marketplace source
/plugin marketplace add xw-skills git@github.com:mir-xiong/xw-skills.git

# List configured marketplaces
/plugin marketplace list

# Install the plugin from the marketplace
/plugin install xw-skills@xw-skills

# Browse available plugins
/plugin
```

> Note: the exact marketplace source you use should match the published repository you expose to Claude Code.

### Recommended public install flow

1. Publish this repository to GitHub
2. Ensure `.claude-plugin/plugin.json` points to the correct repository URL
3. Run `/plugin marketplace add xw-skills git@github.com:mir-xiong/xw-skills.git`
4. Run `/plugin install xw-skills@xw-skills`
5. Start using the included skills

### How to verify installation

Open a new Claude Code session and try a prompt such as:

```text
Help me draw a user registration flowchart.
```

If the plugin is installed and the skill is discovered correctly, Claude Code should trigger `diagram-generator` and generate a diagram.

---

## Option 2: Manual Installation

This method is useful for local development, debugging, or testing before publishing.

### Method A: Symlink a skill into `~/.claude/skills` (recommended for development)

Pros:
- Changes in this repository are reflected immediately
- Best workflow for active iteration

```bash
mkdir -p ~/.claude/skills
rm -rf ~/.claude/skills/diagram-generator
ln -s \
  "/Users/mirxiong/works/aiworks/ai-skill/xw-skills/skills/diagram-generator" \
  ~/.claude/skills/diagram-generator
```

### Method B: Copy the skill manually

Pros:
- Simple and explicit

Cons:
- Future updates in this repository will not sync automatically

```bash
mkdir -p ~/.claude/skills
rm -rf ~/.claude/skills/diagram-generator
cp -R \
  "/Users/mirxiong/works/aiworks/ai-skill/xw-skills/skills/diagram-generator" \
  ~/.claude/skills/diagram-generator
```

### Manual installation for future skills

When you add more skills later, use the same pattern:

```bash
ln -s \
  "/Users/mirxiong/works/aiworks/ai-skill/xw-skills/skills/<skill-name>" \
  ~/.claude/skills/<skill-name>
```

---

## Development Notes

### Recommended workflow

1. Develop and maintain skills inside this repository
2. Keep public installation metadata in `.claude-plugin/`
3. Test locally through `~/.claude/skills/`
4. Publish to GitHub when stable

### Maintenance rules

- Keep all skills under `skills/<skill-name>/`
- Each skill must include `SKILL.md`
- Keep scripts, references, and evals next to the skill they belong to
- Do not commit `node_modules/`
- Do not mix temporary test outputs into the formal skill directory
- If the repository URL changes, update `.claude-plugin/plugin.json`

### Adding a new skill

Create a new directory under `skills/`, for example:

```text
skills/
  my-new-skill/
    SKILL.md
    references/
    scripts/
```

Minimum recommended structure:
- `SKILL.md`
- optional `README.md`
- optional `references/`
- optional `scripts/`
- optional `evals/`

---

## 中文说明

`xw-skills` 表示 **虾丸 SKILL**。

这是一个用于维护多个 Claude Code skill 的仓库，同时兼容：

- **Claude Code plugin 仓库**
- **Claude Code marketplace 源仓库**

也就是说，这个仓库发布到 GitHub 后，既可以通过 Claude Code 的 plugin / marketplace 方式安装，也可以手动安装单个 skill。

### 当前已包含的 Skill

#### 1. `diagram-generator`
路径：`skills/diagram-generator`

功能概览：
- 根据自然语言描述生成图表
- 支持 ASCII / Mermaid / SVG 输出
- 支持流程图、时序图、类图、状态图、ER 图、XY 图表

适用场景：
- 画业务流程图
- 画微服务/接口时序图
- 画数据库 ER 图
- 画状态流转图
- 把需求快速转换成图表表达

### 安装方式一：通过 Claude Code Plugin / Marketplace 安装

这是面向公开用户的推荐方式。

发布到 GitHub 后，用户可以：

1. 把这个仓库添加为 Claude Code 的 marketplace 源
2. 从 marketplace 安装 `xw-skills` 插件
3. 直接使用插件中包含的 skill

关键文件：
- `.claude-plugin/marketplace.json`
- `.claude-plugin/plugin.json`

推荐命令示例：

```bash
# 添加 marketplace 源
/plugin marketplace add xw-skills git@github.com:mir-xiong/xw-skills.git

# 查看已配置的 marketplace
/plugin marketplace list

# 从 marketplace 安装插件
/plugin install xw-skills@xw-skills

# 浏览可用插件
/plugin
```

### 安装方式二：手动安装

适合本地开发、调试、发布前测试。

#### 软链接安装（推荐）

```bash
mkdir -p ~/.claude/skills
rm -rf ~/.claude/skills/diagram-generator
ln -s \
  "/Users/mirxiong/works/aiworks/ai-skill/xw-skills/skills/diagram-generator" \
  ~/.claude/skills/diagram-generator
```

#### 复制安装

```bash
mkdir -p ~/.claude/skills
rm -rf ~/.claude/skills/diagram-generator
cp -R \
  "/Users/mirxiong/works/aiworks/ai-skill/xw-skills/skills/diagram-generator" \
  ~/.claude/skills/diagram-generator
```

### 验证是否安装成功

打开新的 Claude Code 会话，输入例如：

```text
帮我画一个用户注册流程图
```

如果能触发 `diagram-generator` 并输出图表，说明安装成功。

### 维护建议

- 所有 skill 统一放在 `skills/` 下
- 每个 skill 至少要有 `SKILL.md`
- 脚本、示例、评测文件尽量跟 skill 放在一起
- 不要把 `node_modules/` 和临时测试文件提交进去
- 如果 GitHub 仓库地址变化，记得更新 `.claude-plugin/plugin.json`
