---
name: diagram-generator
description: Generate beautiful diagrams from natural language descriptions. Use this skill when the user wants to visualize workflows, processes, system architecture, data flows, state machines, class structures, entity relationships, or any other concept that benefits from visual representation. Trigger when the user mentions creating diagrams, flowcharts, sequence diagrams, class diagrams, state diagrams, ER diagrams, visualizing processes, showing relationships, or asks "how does X work" where a diagram would help. Also trigger when the user provides a description of a system/process and wants to see it visually, or when they mention Mermaid, ASCII art diagrams, or visual documentation. Use this skill proactively whenever visual representation would clarify complex concepts, even if the user doesn't explicitly ask for a diagram.
---

# Diagram Generator

Generate beautiful, professional diagrams from natural language descriptions using the beautiful-mermaid library.

## What This Skill Does

Analyzes user descriptions and automatically generates appropriate diagrams in multiple formats:
- **ASCII art** - Terminal-friendly box-drawing characters
- **Mermaid code** - Standard Mermaid syntax for embedding in docs
- **SVG images** - High-quality vector graphics

Supports 6 diagram types:
1. **Flowcharts** - Processes, workflows, decision trees
2. **Sequence diagrams** - Interactions between actors/systems over time
3. **Class diagrams** - Object-oriented structures and relationships
4. **State diagrams** - State machines and transitions
5. **ER diagrams** - Database entity relationships
6. **XY Charts** - Data visualization (bar, line, combined)

## When to Use This Skill

Use this skill whenever the user:
- Describes a process, workflow, or system architecture
- Asks "how does X work" where a diagram would clarify
- Mentions creating/generating diagrams, flowcharts, or visualizations
- Wants to document system interactions or data flows
- Needs to visualize state transitions or decision logic
- Describes class hierarchies or database schemas
- Provides requirements that would benefit from visual representation

## Workflow

### Step 1: Understand the User's Intent

Ask clarifying questions if needed:
- What type of diagram best fits their description?
- What level of detail do they want?
- Are there specific elements or relationships to highlight?

### Step 2: Choose the Right Diagram Type

**Flowchart** - Use when:
- Describing sequential steps or processes
- Showing decision points and branching logic
- Mapping workflows or algorithms

**Sequence Diagram** - Use when:
- Showing interactions between multiple actors/systems
- Describing API calls or message flows
- Illustrating time-ordered events

**Class Diagram** - Use when:
- Describing object-oriented design
- Showing inheritance and composition
- Documenting class structures

**State Diagram** - Use when:
- Describing state machines
- Showing state transitions and triggers
- Modeling system states

**ER Diagram** - Use when:
- Describing database schemas
- Showing entity relationships
- Documenting data models

**XY Chart** - Use when:
- Visualizing numerical data
- Comparing metrics over time
- Showing trends or distributions

### Step 3: Generate Mermaid Code

Based on the user's description, write clean Mermaid syntax. Follow these patterns:

**Flowchart Example:**
```mermaid
graph TD
    A[Start] --> B{Check Condition}
    B -->|Yes| C[Process Data]
    B -->|No| D[Skip]
    C --> E[End]
    D --> E
```

**Sequence Diagram Example:**
```mermaid
sequenceDiagram
    participant User
    participant API
    participant DB

    User->>API: Request Data
    API->>DB: Query
    DB-->>API: Results
    API-->>User: Response
```

**Class Diagram Example:**
```mermaid
classDiagram
    class Animal {
        +String name
        +int age
        +makeSound()
    }
    class Dog {
        +String breed
        +bark()
    }
    Animal <|-- Dog
```

**State Diagram Example:**
```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Processing: Start
    Processing --> Success: Complete
    Processing --> Error: Fail
    Success --> [*]
    Error --> Idle: Retry
```

**ER Diagram Example:**
```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
    PRODUCT ||--o{ LINE_ITEM : "ordered in"
```

### Step 4: Ask About Output Format

Present the user with format options:

"I've analyzed your description. Which output format would you like?
1. **ASCII art** (default) - View directly in terminal
2. **Mermaid code** - Copy/paste into docs or GitHub
3. **SVG file** - High-quality image file
4. **All formats** - Generate everything"

If the user doesn't specify, default to ASCII art.

### Step 5: Render the Diagram

Use the bundled rendering script:

```bash
node diagram-generator/scripts/render.mjs \
  --input diagram.mmd \
  --format ascii \
  --output diagram.txt
```

**Format options:**
- `ascii` - ASCII art with box-drawing characters
- `mermaid` - Just output the Mermaid code (no rendering needed)
- `svg` - SVG vector image
- `all` - Generate all formats

**Additional options:**
- `--theme <name>` - Use a built-in theme (default, dark, github, etc.)
- `--bg <color>` - Background color (hex or CSS color)
- `--fg <color>` - Foreground color (hex or CSS color)

### Step 6: Present the Result

Show the rendered diagram to the user. For ASCII output, display it directly in the conversation. For SVG, save to a file and tell the user where it is.

If the diagram doesn't match their expectations, ask what needs to change and iterate.

## Best Practices

### Writing Clear Mermaid Code

1. **Use descriptive labels** - `A[User Login]` not `A[Step 1]`
2. **Keep it simple** - Start with core elements, add detail if needed
3. **Consistent naming** - Use camelCase or snake_case throughout
4. **Logical flow** - Top-to-bottom or left-to-right
5. **Group related items** - Use subgraphs in flowcharts

### Choosing Diagram Types

- **Process with decisions?** → Flowchart
- **Interactions over time?** → Sequence diagram
- **Object structure?** → Class diagram
- **State changes?** → State diagram
- **Data relationships?** → ER diagram
- **Numerical data?** → XY chart

### Handling Complex Descriptions

If the user's description is very complex:
1. Break it into multiple diagrams
2. Start with a high-level overview
3. Create detailed diagrams for subsystems
4. Ask the user which parts to focus on

## Troubleshooting

**Syntax errors in Mermaid code:**
- Check for missing quotes around labels with spaces
- Verify arrow syntax (`-->`, `->>`, `-->>`, etc.)
- Ensure proper indentation in sequence diagrams

**ASCII rendering issues:**
- Some complex diagrams may not render well in ASCII
- Suggest SVG format for intricate layouts
- Simplify the diagram structure if needed

**Unclear requirements:**
- Ask the user to describe the main components
- Request examples or similar diagrams
- Clarify relationships between elements

## Examples

See `references/examples.md` for detailed examples of each diagram type with various use cases.

## Technical Details

This skill uses the beautiful-mermaid library (https://github.com/lukilabs/beautiful-mermaid), which provides:
- Fast, synchronous rendering
- 15 built-in themes
- High-quality ASCII output with Unicode box-drawing
- Professional SVG generation
- Support for 6 diagram types

The rendering script is a Node.js wrapper around the library, making it easy to use from the command line.
