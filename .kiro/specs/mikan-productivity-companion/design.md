# Design Document

## Overview

Mikan is designed as a cross-platform productivity companion that leverages AI to proactively assist users with task completion. The system architecture follows a monorepo structure with shared packages and platform-specific applications (web, desktop, mobile). The core design philosophy centers around three key interactions: "Train Mikan" (configuration), "Feed Mikan" (content input), and "Vibe with Mikan" (task iteration).

The system uses a microservices architecture with a shared UI component library, centralized state management, and AI-powered context processing. All platforms share core business logic while providing platform-optimized user experiences.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Applications"
        WEB[Web App - Next.js]
        DESKTOP[Desktop App - Electron]
        MOBILE[Mobile App - React Native/Expo]
    end

    subgraph "Shared Packages"
        UI[@mikan/ui]
        API[@mikan/api]
        UTILS[@mikan/utils]
        TOKENS[@mikan/design-tokens]
    end

    subgraph "Backend Services"
        CORE[Core API - FastAPI]
        AI[AI Processing Service]
        CONTEXT[Context Management Service]
        INTEGRATION[Integration Service]
    end

    subgraph "Data Layer"
        DB[(PostgreSQL + Drizzle)]
        VECTOR[(Vector Database)]
        CACHE[(Redis Cache)]
        FILES[(File Storage)]
    end

    subgraph "External Services"
        MCP[MCP Servers]
        INTEGRATIONS[Third-party APIs]
        AI_PROVIDERS[AI Providers]
    end

    WEB --> UI
    DESKTOP --> UI
    MOBILE --> UI

    UI --> API
    API --> CORE

    CORE --> AI
    CORE --> CONTEXT
    CORE --> INTEGRATION

    AI --> VECTOR
    CONTEXT --> DB
    CONTEXT --> CACHE
    INTEGRATION --> MCP
    INTEGRATION --> INTEGRATIONS

    AI --> AI_PROVIDERS
    CORE --> FILES
```

### Data Flow Architecture

```mermaid
sequenceDiagram
    participant User
    participant Client
    participant API
    participant Context
    participant AI
    participant External

    User->>Client: Create task "Cook dinner"
    Client->>API: POST /tasks
    API->>Context: Store task
    Context->>AI: Analyze task context
    AI->>External: Query MCP/integrations
    External-->>AI: Return relevant data
    AI->>Context: Store enriched context
    Context-->>API: Return task with context
    API-->>Client: Return enriched task
    Client-->>User: Show task with suggestions

    User->>Client: Provide additional context
    Client->>API: PUT /tasks/:id/context
    API->>AI: Process new context
    AI->>Context: Update associations
    AI->>AI: Generate draft
    AI-->>API: Return draft
    API-->>Client: Return updated task + draft
    Client-->>User: Show draft for review
```

## Components and Interfaces

### Core Components

#### 1. Task Management System

- **TaskManager**: Central orchestrator for task lifecycle
- **TaskProcessor**: Handles task analysis and context association
- **DraftGenerator**: Creates initial drafts and suggestions
- **VersionManager**: Manages draft versions and rollback functionality

#### 2. Context Management System

- **ContextCapture**: Handles multimodal input processing
- **ContextAssociator**: AI-powered content association engine
- **KnowledgeBase**: Manages user's personal knowledge repository
- **IntegrationManager**: Handles MCP and third-party integrations

#### 3. AI Processing Pipeline

- **ContentAnalyzer**: Processes and categorizes input content
- **TaskUnderstanding**: Interprets user intent and task requirements
- **DraftCreator**: Generates contextual drafts and suggestions
- **StyleLearner**: Learns and applies user writing style

#### 4. User Interface Components

- **QuickCapture**: Unified input interface for all content types
- **TaskView**: Main task display and interaction interface
- **DraftEditor**: Review and iteration interface for AI-generated content
- **TrainingPanel**: Configuration interface for integrations and preferences

### API Interfaces

#### Task API

```typescript
interface TaskAPI {
  // Task CRUD operations
  createTask(task: CreateTaskRequest): Promise<Task>
  updateTask(id: string, updates: UpdateTaskRequest): Promise<Task>
  deleteTask(id: string): Promise<void>
  getTasks(filters?: TaskFilters): Promise<Task[]>

  // Context operations
  addContext(taskId: string, context: ContextInput): Promise<Task>
  removeContext(taskId: string, contextId: string): Promise<Task>

  // Draft operations
  generateDraft(taskId: string, type: DraftType): Promise<Draft>
  updateDraft(draftId: string, content: string): Promise<Draft>
  rollbackDraft(draftId: string, version: number): Promise<Draft>
}
```

#### Context API

```typescript
interface ContextAPI {
  // Content capture
  captureContent(input: MultimodalInput): Promise<ContentItem>
  processFile(file: File): Promise<ContentItem>
  processUrl(url: string): Promise<ContentItem>

  // Content management
  searchContent(query: string): Promise<ContentItem[]>
  associateContent(taskId: string, contentIds: string[]): Promise<void>
  getAssociations(taskId: string): Promise<ContentItem[]>
}
```

#### Integration API

```typescript
interface IntegrationAPI {
  // MCP management
  addMCPServer(config: MCPServerConfig): Promise<MCPServer>
  removeMCPServer(serverId: string): Promise<void>
  testMCPConnection(serverId: string): Promise<ConnectionStatus>

  // Third-party integrations
  connectIntegration(type: IntegrationType, credentials: any): Promise<Integration>
  syncIntegration(integrationId: string): Promise<SyncResult>

  // Data retrieval
  queryIntegration(integrationId: string, query: IntegrationQuery): Promise<any>
}
```

## Data Models

### Core Entities

#### Task Model

```typescript
interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: Date
  updatedAt: Date
  dueDate?: Date

  // AI-related fields
  context: ContextAssociation[]
  drafts: Draft[]
  aiSuggestions: AISuggestion[]

  // User preferences
  mode: 'autonomous' | 'on-demand'
  stylePreferences: StylePreferences
}
```

#### Content Model

```typescript
interface ContentItem {
  id: string
  type: ContentType
  title: string
  content: string
  metadata: ContentMetadata
  source: ContentSource
  createdAt: Date

  // Processing results
  embeddings: number[]
  extractedEntities: Entity[]
  summary: string
  tags: string[]
}
```

#### Draft Model

```typescript
interface Draft {
  id: string
  taskId: string
  type: DraftType
  content: string
  version: number
  status: DraftStatus
  createdAt: Date

  // Version history
  previousVersions: DraftVersion[]

  // User feedback
  userFeedback: UserFeedback[]
  iterationHistory: IterationStep[]
}
```

#### Integration Model

```typescript
interface Integration {
  id: string
  type: IntegrationType
  name: string
  config: IntegrationConfig
  status: IntegrationStatus
  lastSync: Date

  // MCP-specific fields
  mcpServerUrl?: string
  mcpCapabilities?: MCPCapability[]

  // Authentication
  credentials: EncryptedCredentials
  refreshToken?: string
}
```

### Database Schema

```sql
-- Core tables
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status task_status NOT NULL DEFAULT 'todo',
  priority task_priority NOT NULL DEFAULT 'medium',
  mode task_mode NOT NULL DEFAULT 'autonomous',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  due_date TIMESTAMP WITH TIME ZONE,
  user_id UUID NOT NULL REFERENCES users(id)
);

CREATE TABLE content_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type content_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB,
  source_type VARCHAR(50) NOT NULL,
  source_id VARCHAR(255),
  embeddings vector(1536),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID NOT NULL REFERENCES users(id)
);

CREATE TABLE task_content_associations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  content_id UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
  association_type VARCHAR(50) NOT NULL DEFAULT 'automatic',
  confidence_score FLOAT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  type draft_type NOT NULL,
  content TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  status draft_status NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID NOT NULL REFERENCES users(id)
);

CREATE TABLE integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type integration_type NOT NULL,
  name VARCHAR(255) NOT NULL,
  config JSONB NOT NULL,
  status integration_status NOT NULL DEFAULT 'active',
  credentials_encrypted TEXT,
  last_sync TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID NOT NULL REFERENCES users(id)
);
```

## Error Handling

### Error Categories

1. **User Input Errors**
   - Invalid task format
   - Unsupported file types
   - Missing required fields

2. **Integration Errors**
   - MCP server connection failures
   - Third-party API rate limits
   - Authentication failures

3. **AI Processing Errors**
   - Context analysis failures
   - Draft generation timeouts
   - Embedding generation errors

4. **System Errors**
   - Database connection issues
   - File storage failures
   - Network connectivity problems

### Error Handling Strategy

```typescript
interface ErrorHandler {
  // Graceful degradation
  handleIntegrationFailure(error: IntegrationError): FallbackStrategy
  handleAIProcessingError(error: AIError): RetryStrategy

  // User communication
  formatUserError(error: SystemError): UserFriendlyMessage
  suggestRecoveryActions(error: SystemError): RecoveryAction[]

  // Logging and monitoring
  logError(error: SystemError, context: ErrorContext): void
  reportCriticalError(error: CriticalError): void
}
```

### Fallback Mechanisms

1. **AI Processing Fallbacks**
   - Use cached results when AI services are unavailable
   - Provide basic text analysis when advanced AI fails
   - Allow manual context association when automatic fails

2. **Integration Fallbacks**
   - Cache recent data for offline access
   - Provide manual input options when integrations fail
   - Queue operations for retry when connectivity returns

3. **Cross-Platform Fallbacks**
   - Sync data when connectivity is restored
   - Provide offline-first functionality
   - Graceful degradation of features

## Testing Strategy

### Testing Pyramid

#### Unit Tests (70%)

- Component logic testing
- API endpoint testing
- Utility function testing
- Data model validation

#### Integration Tests (20%)

- API integration testing
- Database operation testing
- Third-party service mocking
- MCP server integration testing

#### End-to-End Tests (10%)

- User workflow testing
- Cross-platform functionality
- Performance testing
- Security testing

### Testing Implementation

```typescript
// Example test structure
describe('TaskManager', () => {
  describe('createTask', () => {
    it('should create task with AI context analysis', async () => {
      // Test AI-powered task creation
    })

    it('should handle AI service failures gracefully', async () => {
      // Test fallback mechanisms
    })
  })

  describe('generateDraft', () => {
    it('should create contextual draft based on task and user style', async () => {
      // Test draft generation
    })

    it('should maintain version history', async () => {
      // Test version management
    })
  })
})
```

### Testing Tools and Frameworks

- **Unit Testing**: Jest, React Testing Library
- **Integration Testing**: Supertest, Test Containers
- **E2E Testing**: Playwright, Detox (mobile)
- **Performance Testing**: Artillery, Lighthouse
- **Security Testing**: OWASP ZAP, Snyk

### Continuous Testing

- Automated testing on all pull requests
- Performance regression testing
- Security vulnerability scanning
- Cross-platform compatibility testing
- Integration health monitoring

This design provides a robust foundation for building Mikan as a comprehensive productivity companion while maintaining scalability, security, and user experience across all platforms.
