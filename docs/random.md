# Random Saved

```mermaid
graph TB
    %% Client Applications
    subgraph "🎯 Client Applications"
        WEB[Web App<br/>Next.js + WebSocket]
        DESKTOP[Desktop App<br/>Electron + Local Processing]
        MOBILE[Mobile App<br/>React Native]
    end

    %% Authentication & Authorization
    subgraph "🔐 Auth & Security"
        IDENTITY[Identity Provider<br/>Auth0/Clerk]
        AUTH_SERVICE[Authorization Service<br/>JWT + RBAC + Permissions]
        API_AUTH[API Authorization<br/>Endpoint Protection]
    end

    %% Core Mikan Services
    subgraph "🐕 Mikan Core Services"
        API_GATEWAY[Unified API Gateway<br/>Single Interface for All Clients]
        TASK_MGR[Task Manager<br/>CRUD, Status, Flow]
        CONTENT_CAP[Content Capture<br/>Multimodal Input Processing]
        CONTEXT_ASSOC[Context Associator<br/>AI-Powered Content Linking]
        DRAFT_GEN[Draft Generator<br/>Proactive Task Assistance]
        WS_MANAGER[WebSocket Manager<br/>Real-time Sync + Events]
        SYNC_ENGINE[Sync Engine<br/>Eventual Consistency + Conflicts]
    end

    %% Hybrid Processing Intelligence
    subgraph "🧠 Hybrid AI Processing"
        PROC_ROUTER[Processing Router<br/>Local vs Cloud Decision Engine]

        subgraph "Local Processing"
            LOCAL_AI[Local AI Models<br/>Privacy + Speed + Cost]
            LOCAL_EMBED[Local Embeddings<br/>Content Similarity]
            LOCAL_CACHE[Local Processing Cache<br/>Recent Results]
        end

        subgraph "Cloud Processing"
            CLOUD_AI[Cloud AI Services<br/>Advanced Capabilities]
            CLOUD_EMBED[Cloud Embeddings<br/>Semantic Search]
            FALLBACK[Fallback Handler<br/>When Local Unavailable]
        end
    end

    %% Knowledge & Context Layer
    subgraph "📚 Knowledge & Context"
        KNOWLEDGE_BASE[Personal Knowledge Base<br/>User's Contextual Repository]
        CONTENT_INDEX[Content Search Index<br/>Full-text + Vector Search]
        STYLE_PROFILE[User Style Profile<br/>Writing + Preferences]
        USER_CONFIG[User Configuration<br/>Settings + Integrations]
    end

    %% External Context Management
    subgraph "🔧 External Context Management"
        MCP_MANAGER[MCP Manager<br/>Curated Server Registry]
        INTEGRATION_MGR[Integration Manager<br/>OAuth + API Orchestration]
        PERMISSION_MGR[Permission Manager<br/>Access Control + Scopes]
    end

    %% Data Infrastructure
    subgraph "💾 Data Infrastructure"
        PRIMARY_DB[(PostgreSQL<br/>Tasks, Users, Config)]
        VECTOR_DB[(Vector Database<br/>Embeddings + Similarity)]
        OBJECT_STORE[(Object Storage<br/>Files + Media + Versions)]
        REDIS_CACHE[(Redis Cache<br/>Session + Fast Access)]
        SYNC_LOG[(Sync Log<br/>Change Tracking + Conflicts)]
    end

    %% External Services
    subgraph "🌐 External Services"
        CURATED_MCP[Curated MCP Servers<br/>Git, Files, Dev Tools, Project Context]
        THIRD_PARTY[Third-party APIs<br/>Email, Calendar, Notion, Slack, etc.]
        AI_PROVIDERS[AI Providers<br/>OpenAI, Anthropic, Local Models]
    end

    %% Client Authentication Flow
    WEB --> IDENTITY
    DESKTOP --> IDENTITY
    MOBILE --> IDENTITY
    IDENTITY --> AUTH_SERVICE

    %% Client to API Gateway (Only Entry Point)
    WEB -.->|HTTPS + WSS| API_GATEWAY
    DESKTOP -.->|HTTPS + WSS| API_GATEWAY
    MOBILE -.->|HTTPS + WSS| API_GATEWAY

    %% API Gateway Authorization
    API_GATEWAY --> API_AUTH
    API_AUTH --> AUTH_SERVICE

    %% API Gateway to Core Services (Internal)
    API_GATEWAY --> TASK_MGR
    API_GATEWAY --> CONTENT_CAP
    API_GATEWAY --> WS_MANAGER

    %% Core Service Interactions
    TASK_MGR --> CONTEXT_ASSOC
    TASK_MGR --> DRAFT_GEN
    TASK_MGR --> SYNC_ENGINE
    CONTENT_CAP --> CONTEXT_ASSOC
    CONTENT_CAP --> SYNC_ENGINE
    CONTEXT_ASSOC --> KNOWLEDGE_BASE
    DRAFT_GEN --> STYLE_PROFILE
    WS_MANAGER --> SYNC_ENGINE

    %% Hybrid Processing Decision Flow
    CONTEXT_ASSOC --> PROC_ROUTER
    DRAFT_GEN --> PROC_ROUTER

    PROC_ROUTER -.->|"When: Fast, Private, Cost-effective"| LOCAL_AI
    PROC_ROUTER -.->|"When: Advanced capabilities needed"| CLOUD_AI
    PROC_ROUTER --> FALLBACK

    LOCAL_AI --> LOCAL_EMBED
    LOCAL_AI --> LOCAL_CACHE
    CLOUD_AI --> CLOUD_EMBED
    FALLBACK --> CLOUD_AI

    %% Data Flows
    TASK_MGR --> PRIMARY_DB
    KNOWLEDGE_BASE --> VECTOR_DB
    KNOWLEDGE_BASE --> CONTENT_INDEX
    CONTENT_CAP --> OBJECT_STORE
    CONTENT_INDEX --> REDIS_CACHE
    USER_CONFIG --> PRIMARY_DB

    %% External Context Management
    MCP_MANAGER --> CURATED_MCP
    INTEGRATION_MGR --> THIRD_PARTY
    PERMISSION_MGR --> AUTH_SERVICE

    CONTEXT_ASSOC --> MCP_MANAGER
    CONTEXT_ASSOC --> INTEGRATION_MGR
    USER_CONFIG --> MCP_MANAGER
    USER_CONFIG --> INTEGRATION_MGR
    MCP_MANAGER --> PERMISSION_MGR
    INTEGRATION_MGR --> PERMISSION_MGR

    %% AI Provider Connections
    CLOUD_AI --> AI_PROVIDERS
    LOCAL_AI -.->|"Fallback when needed"| AI_PROVIDERS

    %% Sync and Conflict Resolution
    SYNC_ENGINE --> SYNC_LOG
    SYNC_ENGINE --> PRIMARY_DB

    %% Style: Enhanced visual hierarchy
    classDef clientApps fill:#e1f5fe,stroke:#01579b,stroke-width:3px
    classDef auth fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef coreServices fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
    classDef hybridAI fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef localProcess fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef cloudProcess fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef knowledge fill:#f1f8e9,stroke:#33691e,stroke-width:2px
    classDef external fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef data fill:#f9fbe7,stroke:#689f38,stroke-width:2px
    classDef services fill:#e0f2f1,stroke:#004d40,stroke-width:2px

    class WEB,DESKTOP,MOBILE clientApps
    class IDENTITY,AUTH_SERVICE,API_AUTH auth
    class API_GATEWAY,TASK_MGR,CONTENT_CAP,CONTEXT_ASSOC,DRAFT_GEN,WS_MANAGER,SYNC_ENGINE coreServices
    class PROC_ROUTER,FALLBACK hybridAI
    class LOCAL_AI,LOCAL_EMBED,LOCAL_CACHE localProcess
    class CLOUD_AI,CLOUD_EMBED cloudProcess
    class KNOWLEDGE_BASE,CONTENT_INDEX,STYLE_PROFILE,USER_CONFIG knowledge
    class MCP_MANAGER,INTEGRATION_MGR,PERMISSION_MGR external
    class PRIMARY_DB,VECTOR_DB,OBJECT_STORE,REDIS_CACHE,SYNC_LOG data
    class CURATED_MCP,THIRD_PARTY,AI_PROVIDERS services
```

```mermaid
graph TB
    %% Client Layer
    subgraph "🎯 Client Applications"
        WEB[Web App<br/>Next.js]
        DESKTOP[Desktop App<br/>Electron]
        MOBILE[Mobile App<br/>React Native]
    end

    %% Core Backend
    subgraph "🐕 Mikan Core"
        subgraph "🔐 Auth & API Gateway"
            API_GATEWAY[API Gateway<br/>Unified Entry Point]
            AUTH[Auth Service<br/>Auth0/Clerk + JWT]
        end
        TASK_MGR[Task Manager<br/>CRUD, Status, Flow]
        %% WS_MANAGER[WebSocket Manager<br/>Real-time Events]
        %% SYNC_ENGINE[Sync Engine<br/>Eventual Consistency]
        CONTENT_CAP[Content Capture<br/>Multimodal Processing]
        CONTEXT_ASSOC[Context Associator<br/>AI-Powered Linking]
        DRAFT_GEN[Draft Generator<br/>Proactive Assistance]
    end

    %% Data Storage
    subgraph "💾 Data Layer"
        %% DATA[Data Services<br/>PostgreSQL + Vector + Storage]
        PRIMARY_DB[(PostgreSQL<br/>Tasks, Users, Config)]
        VECTOR_DB[(Vector Database<br/>Embeddings + Similarity)]
        OBJECT_STORE[(Object Storage<br/>Files + Media + Versions)]
        REDIS_CACHE[(Redis Cache<br/>Session + Fast Access)]
        %% SYNC_LOG[(Sync Log<br/>Change Tracking + Conflicts)]
    end

    %% AI Processing
    subgraph "🧠 AI Processing"
        AI[AI Router<br/>Intelligent Routing]
        AI_LOCAL[Local AI<br/>Local Processing]
        AI_CLOUD[Cloud AI<br/>AI Providers]
    end

    %% External Services
    subgraph "🌐 External Services"
        EXTERNAL[Integrations<br/>MCP + Third-party APIs]
    end

    %% Client authentication flow
    %% WEB -.->|Get Access Token| AUTH
    %% DESKTOP -.->|Get Access Token| AUTH
    %% MOBILE -.->|Get Access Token| AUTH

    %% Client to API Gateway with tokens
    WEB -.->|HTTPS/WSS + JWT| API_GATEWAY
    DESKTOP -.->|HTTPS/WSS + JWT| API_GATEWAY
    MOBILE -.->|HTTPS/WSS + JWT| API_GATEWAY

    %% API Gateway JWT validation
    %% API_GATEWAY -.->|Validate JWT| AUTH

    %% API Gateway to Core Services
    API_GATEWAY --> TASK_MGR
    API_GATEWAY --> CONTENT_CAP
    %% API_GATEWAY --> WS_MANAGER

VECTOR_DB
OBJECT_STORE
REDIS_CACHE
SYNC_LOG
    %% Core service interactions
    TASK_MGR <--> CONTEXT_ASSOC
    TASK_MGR <--> PRIMARY_DB
    TASK_MGR <--> DRAFT_GEN
    CONTENT_CAP <--> OBJECT_STORE
    CONTENT_CAP <--> CONTEXT_ASSOC
    CONTEXT_ASSOC <--> VECTOR_DB
    CONTEXT_ASSOC <--> REDIS_CACHE
    CONTEXT_ASSOC <--> EXTERNAL
    CONTEXT_ASSOC <--> AI
    %% WS_MANAGER <--> SYNC_ENGINE
    DRAFT_GEN <--> AI
    %% SYNC_ENGINE <--> DATA

    %% AI Processing
    AI -.->|"When: Fast, Private, Cost"| AI_LOCAL
    AI -.->|"When: Default & Fallback"| AI_CLOUD

    %% Styling
    classDef clients fill:#e1f5fe,stroke:#01579b,stroke-width:3px
    classDef core fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
    classDef ai fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef data fill:#f1f8e9,stroke:#33691e,stroke-width:2px
    classDef external fill:#e0f2f1,stroke:#004d40,stroke-width:2px

    class WEB,DESKTOP,MOBILE clients
    class AUTH,API_GATEWAY,TASK_MGR,CONTENT_CAP,CONTEXT_ASSOC,DRAFT_GEN,WS_MANAGER,SYNC_ENGINE core
    class AI,AI_LOCAL,AI_CLOUD ai
    class DATA data
    class EXTERNAL external
```
