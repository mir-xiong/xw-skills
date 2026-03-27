# Diagram Examples

This document provides detailed examples for each diagram type supported by the diagram-generator skill.

## Table of Contents

1. [Flowcharts](#flowcharts)
2. [Sequence Diagrams](#sequence-diagrams)
3. [Class Diagrams](#class-diagrams)
4. [State Diagrams](#state-diagrams)
5. [ER Diagrams](#er-diagrams)
6. [XY Charts](#xy-charts)

---

## Flowcharts

### Basic Process Flow

**Use case:** Simple linear workflow

```mermaid
graph TD
    A[Start] --> B[Process Input]
    B --> C[Validate Data]
    C --> D[Save to Database]
    D --> E[End]
```

### Decision Tree

**Use case:** Conditional logic with branching

```mermaid
graph TD
    A[Receive Request] --> B{Valid Token?}
    B -->|Yes| C{Has Permission?}
    B -->|No| D[Return 401]
    C -->|Yes| E[Process Request]
    C -->|No| F[Return 403]
    E --> G[Return 200]
```

### Complex Workflow with Subgraphs

**Use case:** Multi-stage process with grouped operations

```mermaid
graph TB
    A[User Request] --> B[Load Balancer]

    subgraph Frontend
        B --> C[Web Server]
        C --> D[Cache Check]
    end

    subgraph Backend
        D -->|Cache Miss| E[API Server]
        E --> F[Business Logic]
        F --> G[Database]
    end

    D -->|Cache Hit| H[Return Response]
    G --> H
```

### Different Node Shapes

```mermaid
graph LR
    A[Rectangle] --> B(Rounded)
    B --> C([Stadium])
    C --> D[[Subroutine]]
    D --> E[(Database)]
    E --> F((Circle))
    F --> G>Asymmetric]
    G --> H{Diamond}
```

---

## Sequence Diagrams

### API Request Flow

**Use case:** Client-server interaction

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Auth
    participant DB

    Client->>API: POST /login
    API->>Auth: Verify Credentials
    Auth->>DB: Query User
    DB-->>Auth: User Data
    Auth-->>API: Token
    API-->>Client: 200 OK + Token
```

### Microservices Communication

**Use case:** Multiple services interacting

```mermaid
sequenceDiagram
    participant User
    participant Gateway
    participant OrderService
    participant PaymentService
    participant NotificationService

    User->>Gateway: Create Order
    Gateway->>OrderService: POST /orders
    OrderService->>PaymentService: Process Payment
    PaymentService-->>OrderService: Payment Confirmed
    OrderService->>NotificationService: Send Confirmation
    NotificationService-->>User: Email Sent
    OrderService-->>Gateway: Order Created
    Gateway-->>User: 201 Created
```

### Error Handling

**Use case:** Showing failure scenarios

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant DB

    Client->>Server: Request Data
    Server->>DB: Query

    alt Success
        DB-->>Server: Results
        Server-->>Client: 200 OK
    else Database Error
        DB-->>Server: Error
        Server-->>Client: 500 Internal Error
    else Timeout
        DB--xServer: Timeout
        Server-->>Client: 504 Gateway Timeout
    end
```

### Loops and Conditions

```mermaid
sequenceDiagram
    participant User
    participant System

    User->>System: Start Process

    loop Every 5 seconds
        System->>System: Check Status
    end

    alt Status Complete
        System-->>User: Success
    else Status Failed
        System-->>User: Error
    end
```

---

## Class Diagrams

### Basic Class Structure

**Use case:** Object-oriented design

```mermaid
classDiagram
    class Animal {
        +String name
        +int age
        +makeSound() void
        +eat() void
    }

    class Dog {
        +String breed
        +bark() void
        +fetch() void
    }

    class Cat {
        +String color
        +meow() void
        +scratch() void
    }

    Animal <|-- Dog
    Animal <|-- Cat
```

### Relationships

**Use case:** Showing different relationship types

```mermaid
classDiagram
    class User {
        +String username
        +String email
        +login()
    }

    class Order {
        +int orderId
        +Date orderDate
        +calculate()
    }

    class Product {
        +String name
        +float price
    }

    class ShoppingCart {
        +addItem()
        +removeItem()
    }

    User "1" --> "*" Order : places
    Order "*" --> "*" Product : contains
    User "1" --> "1" ShoppingCart : has
    ShoppingCart o-- Product : aggregates
```

### Interface Implementation

```mermaid
classDiagram
    class Drawable {
        <<interface>>
        +draw() void
    }

    class Shape {
        <<abstract>>
        +String color
        +getArea() float
    }

    class Circle {
        +float radius
        +getArea() float
        +draw() void
    }

    class Rectangle {
        +float width
        +float height
        +getArea() float
        +draw() void
    }

    Drawable <|.. Circle
    Drawable <|.. Rectangle
    Shape <|-- Circle
    Shape <|-- Rectangle
```

---

## State Diagrams

### Simple State Machine

**Use case:** Order status tracking

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Processing : Payment Received
    Processing --> Shipped : Items Packed
    Shipped --> Delivered : Arrived
    Delivered --> [*]

    Processing --> Cancelled : Cancel Request
    Pending --> Cancelled : Timeout
    Cancelled --> [*]
```

### Complex State Transitions

**Use case:** User authentication states

```mermaid
stateDiagram-v2
    [*] --> LoggedOut

    LoggedOut --> LoggingIn : Enter Credentials
    LoggingIn --> LoggedIn : Success
    LoggingIn --> LoggedOut : Failed

    LoggedIn --> Active : Activity Detected
    LoggedIn --> Idle : No Activity

    Idle --> Active : Activity Detected
    Idle --> LoggedOut : Session Timeout

    Active --> LoggedOut : Logout
    Active --> Idle : Inactivity Timer

    LoggedOut --> [*]
```

### Nested States

```mermaid
stateDiagram-v2
    [*] --> Running

    state Running {
        [*] --> Normal
        Normal --> HighLoad : Load > 80%
        HighLoad --> Normal : Load < 60%

        state HighLoad {
            [*] --> Scaling
            Scaling --> Scaled
        }
    }

    Running --> Stopped : Shutdown
    Stopped --> [*]
```

---

## ER Diagrams

### Basic Database Schema

**Use case:** E-commerce database

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    CATEGORY ||--o{ PRODUCT : contains

    CUSTOMER {
        int customer_id PK
        string name
        string email
        string phone
    }

    ORDER {
        int order_id PK
        int customer_id FK
        date order_date
        float total_amount
    }

    PRODUCT {
        int product_id PK
        int category_id FK
        string name
        float price
        int stock
    }

    ORDER_ITEM {
        int order_id FK
        int product_id FK
        int quantity
        float price
    }

    CATEGORY {
        int category_id PK
        string name
    }
```

### User Management System

```mermaid
erDiagram
    USER ||--o{ POST : creates
    USER ||--o{ COMMENT : writes
    POST ||--o{ COMMENT : has
    USER }o--o{ ROLE : has
    ROLE ||--o{ PERMISSION : grants

    USER {
        int user_id PK
        string username
        string email
        datetime created_at
    }

    POST {
        int post_id PK
        int user_id FK
        string title
        text content
        datetime published_at
    }

    COMMENT {
        int comment_id PK
        int post_id FK
        int user_id FK
        text content
        datetime created_at
    }

    ROLE {
        int role_id PK
        string name
    }

    PERMISSION {
        int permission_id PK
        int role_id FK
        string resource
        string action
    }
```

---

## XY Charts

### Bar Chart

**Use case:** Comparing values across categories

```mermaid
xychart-beta
    title "Monthly Sales by Product"
    x-axis [Jan, Feb, Mar, Apr, May, Jun]
    y-axis "Sales ($1000)" 0 --> 100
    bar [45, 52, 38, 65, 72, 68]
```

### Line Chart

**Use case:** Showing trends over time

```mermaid
xychart-beta
    title "Website Traffic"
    x-axis [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
    y-axis "Visitors" 0 --> 5000
    line [2400, 2800, 3200, 3800, 4200, 3600, 2900]
```

### Multiple Series

**Use case:** Comparing multiple metrics

```mermaid
xychart-beta
    title "Revenue vs Expenses"
    x-axis [Q1, Q2, Q3, Q4]
    y-axis "Amount ($M)" 0 --> 150
    bar [80, 95, 110, 125]
    line [60, 70, 85, 90]
```

---

## Tips for Each Diagram Type

### Flowcharts
- Use consistent direction (TD, LR, etc.)
- Group related operations in subgraphs
- Keep decision nodes clear with yes/no labels
- Use appropriate shapes for different node types

### Sequence Diagrams
- Order participants logically (left to right)
- Use solid arrows for requests, dashed for responses
- Include alt/opt/loop for complex flows
- Add notes for important details

### Class Diagrams
- Show only relevant attributes and methods
- Use proper relationship symbols
- Group related classes together
- Include visibility modifiers (+, -, #)

### State Diagrams
- Start with [*] and end with [*]
- Label transitions clearly
- Use nested states for complex behavior
- Keep state names concise

### ER Diagrams
- Define cardinality clearly (||, o{, etc.)
- Include primary and foreign keys
- Show all important attributes
- Use meaningful entity names

### XY Charts
- Label axes clearly
- Choose appropriate scale
- Use multiple series for comparisons
- Keep data points readable

---

## Common Patterns

### Authentication Flow (Sequence)
```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant A as Auth Server
    participant R as Resource Server

    U->>C: Login Request
    C->>A: POST /oauth/token
    A-->>C: Access Token
    C->>R: GET /api/data + Token
    R->>A: Validate Token
    A-->>R: Token Valid
    R-->>C: Protected Data
    C-->>U: Display Data
```

### MVC Architecture (Flowchart)
```mermaid
graph LR
    U[User] --> V[View]
    V --> C[Controller]
    C --> M[Model]
    M --> D[(Database)]
    D --> M
    M --> C
    C --> V
    V --> U
```

### Order Processing (State)
```mermaid
stateDiagram-v2
    [*] --> Created
    Created --> PaymentPending : Submit
    PaymentPending --> PaymentFailed : Payment Error
    PaymentPending --> Confirmed : Payment Success
    PaymentFailed --> Cancelled
    Confirmed --> Preparing
    Preparing --> Shipped
    Shipped --> Delivered
    Delivered --> [*]
    Created --> Cancelled : Cancel
    Confirmed --> Cancelled : Cancel
    Cancelled --> [*]
```
