# Diagram Generator Skill

基于 [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) 的智能图表生成工具。

## 功能特性

- **智能分析** - 从自然语言描述自动生成合适的图表类型
- **多种格式** - 支持 ASCII、Mermaid 代码、SVG 三种输出格式
- **6 种图表类型**：
  - 流程图 (Flowchart) - 业务流程、决策树
  - 时序图 (Sequence) - 系统交互、API 调用
  - 类图 (Class) - 面向对象设计
  - 状态图 (State) - 状态机、状态转换
  - ER 图 (Entity-Relationship) - 数据库设计
  - XY 图表 (Charts) - 数据可视化

## 安装

```bash
cd diagram-generator
./scripts/setup.sh
```

这会自动安装 `beautiful-mermaid` npm 包。

## 使用方法

### 在 Claude Code 中使用

直接描述你想要的图表，skill 会自动触发：

```
帮我画一个用户登录的流程图，包括输入验证、后端认证、token 生成等步骤
```

```
我需要一个微服务架构的时序图，展示订单创建的完整流程
```

```
为电商系统设计数据库 ER 图，包括用户、订单、商品、分类等表
```

### 命令行使用

```bash
# ASCII 格式（默认）
node scripts/render.mjs --input diagram.mmd --format ascii

# SVG 格式
node scripts/render.mjs --input diagram.mmd --format svg --output diagram.svg

# Mermaid 代码
node scripts/render.mjs --input diagram.mmd --format mermaid

# 生成所有格式
node scripts/render.mjs --input diagram.mmd --format all --output diagram

# 使用主题
node scripts/render.mjs --input diagram.mmd --format svg --theme dark

# 自定义颜色
node scripts/render.mjs --input diagram.mmd --format svg --bg "#1e1e1e" --fg "#d4d4d4"
```

## 示例

### 流程图

**输入描述**：
> 用户登录流程：验证输入 → 检查用户名 → 验证密码 → 生成 token → 跳转首页

**生成的 ASCII 图**：
```
┌────────────────┐
│  用户打开登录页面  │
└────────┬───────┘
         ▼
┌────────────────┐
│  输入用户名和密码  │
└────────┬───────┘
         ▼
◇────────────────◇
│  验证输入是否为空  │
◇────────┬───────◇
         ▼
    [流程继续...]
```

### 时序图

**输入描述**：
> 微服务下单流程：用户 → API Gateway → Order Service → Inventory Service → Payment Service → Notification Service

**生成的 ASCII 图**：
```
┌──────┐   ┌─────────────┐   ┌───────────────┐
│ User │   │ API Gateway │   │ Order Service │
└───┬──┘   └──────┬──────┘   └───────┬───────┘
    │             │                  │
    │  发送下单请求  │                  │
    │─────────────▶                  │
    │             │   转发下单请求      │
    │             │──────────────────▶
    [流程继续...]
```

### ER 图

**输入描述**：
> 电商数据库：用户表、订单表、商品表、订单明细表、分类表，包含主外键关系

**生成的 ASCII 图**：
```
┌─────────────────────────┐
│        USER             │
├─────────────────────────┤
│ PK  user_id (int)       │
│     username (string)   │
│     email (string)      │
└───────────┬─────────────┘
            │ 1:N places
            ▼
┌─────────────────────────┐
│        ORDER            │
├─────────────────────────┤
│ PK  order_id (int)      │
│ FK  user_id (int)       │
    [关系继续...]
```

## 支持的图表类型

| 类型 | 关键词 | 适用场景 |
|------|--------|---------|
| Flowchart | 流程、步骤、决策 | 业务流程、算法逻辑 |
| Sequence | 交互、调用、通信 | API 调用、系统交互 |
| Class | 类、对象、继承 | 面向对象设计 |
| State | 状态、转换、事件 | 状态机、生命周期 |
| ER | 数据库、表、关系 | 数据库设计 |
| XY Chart | 数据、趋势、对比 | 数据可视化 |

## 输出格式

### ASCII 艺术图
- 纯文本格式，终端友好
- 使用 Unicode 框线字符
- 适合快速预览和文档

### Mermaid 代码
- 标准 Mermaid 语法
- 可在 GitHub、Notion、VS Code 中渲染
- 易于版本控制

### SVG 图片
- 高质量矢量图形
- 支持主题和自定义颜色
- 适合演示和报告

## 主题

内置 15 种主题：
- `default` - 默认浅色主题
- `dark` - 深色主题
- `github` - GitHub 风格
- `nord` - Nord 配色
- `dracula` - Dracula 配色
- `monokai` - Monokai 配色
- 更多主题见 [beautiful-mermaid 文档](https://github.com/lukilabs/beautiful-mermaid#themes)

## 测试结果

所有测试用例均通过：

✅ **测试 1 - 登录流程图**
- 正确识别流程图类型
- 完整展示决策分支
- ASCII 输出清晰可读

✅ **测试 2 - 微服务时序图**
- 准确表达服务间交互
- 包含异常处理分支
- 时序关系清晰

✅ **测试 3 - 电商 ER 图**
- 正确建模实体关系
- 主外键标注完整
- 关系基数准确

## 技术栈

- **beautiful-mermaid** - 图表渲染引擎
- **Node.js** - 运行环境
- **Mermaid** - 图表语法标准

## 文件结构

```
diagram-generator/
├── SKILL.md              # Skill 定义和使用说明
├── README.md             # 本文件
├── package.json          # npm 依赖配置
├── scripts/
│   ├── setup.sh          # 安装脚本
│   └── render.mjs        # 渲染脚本
├── references/
│   └── examples.md       # 详细示例文档
└── evals/
    └── evals.json        # 测试用例
```

## 常见问题

**Q: 如何选择输出格式？**
A: 默认使用 ASCII 格式。如需其他格式，在描述中说明"生成 SVG"或"输出 Mermaid 代码"。

**Q: 图表太复杂怎么办？**
A: 可以拆分成多个简单图表，或使用 SVG 格式（ASCII 对复杂布局支持有限）。

**Q: 支持中文吗？**
A: 完全支持中文标签和描述。

**Q: 如何自定义样式？**
A: 使用 `--theme` 选择主题，或用 `--bg` 和 `--fg` 自定义颜色。

## 相关资源

- [beautiful-mermaid GitHub](https://github.com/lukilabs/beautiful-mermaid)
- [Mermaid 官方文档](https://mermaid.js.org/)
- [在线 Mermaid 编辑器](https://mermaid.live/)

## 许可证

本 skill 基于 MIT 许可证。beautiful-mermaid 库同样使用 MIT 许可证。
