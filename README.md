# Contractly - Contract Management Platform

A modern, frontend-based Contract Management Platform built with React, TypeScript, Tailwind CSS, and Zustand for state management.

## Live Features

- **Blueprint Creation**: Create reusable contract templates with configurable fields
- **Field Types**: Text, Date, Signature, and Checkbox fields with drag-and-drop positioning
- **Contract Generation**: Create contracts from blueprints with inherited fields
- **Contract Lifecycle**: Full state machine implementation (Created → Approved → Sent → Signed → Locked)
- **Dashboard**: Filter and manage contracts by status
- **Persistent Storage**: All data persisted to localStorage

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
cd contract-platform
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Architecture & Design Decisions

### Tech Stack Justification

| Technology | Reason |
|------------|--------|
| **React 18** | Component-based architecture, excellent ecosystem, hooks for state management |
| **TypeScript** | Type safety critical for complex state transitions and contract lifecycle |
| **Vite** | Fast development experience, modern build tooling, instant HMR |
| **Tailwind CSS** | Utility-first CSS for rapid UI development, consistent design system, smaller bundle size |
| **Zustand** | Lightweight state management with persistence middleware. Chosen over Redux for simplicity and reduced boilerplate |
| **React Router v6** | Industry-standard routing with modern data loading patterns |

### Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components (Button, Input, Modal, Badge, Select)
│   ├── contract/        # Contract-specific components (StatusBadge, StatusTimeline)
│   └── layout/          # Layout components (Sidebar, Layout wrapper)
├── pages/               # Route page components
│   ├── Dashboard.tsx    # Main dashboard with contract table
│   ├── Blueprints.tsx   # Blueprint listing page
│   ├── BlueprintBuilder.tsx  # Blueprint creation/editing with field placement
│   ├── Contracts.tsx    # Contract listing page
│   ├── NewContract.tsx  # Contract creation from blueprint
│   └── ContractDetail.tsx    # Contract view with field editing and lifecycle
├── store/               # Zustand stores
│   ├── blueprintStore.ts    # Blueprint CRUD operations
│   └── contractStore.ts     # Contract CRUD + lifecycle transitions
├── types/               # TypeScript type definitions
│   └── index.ts         # All types, interfaces, and constants
└── index.css            # Tailwind CSS imports and custom theme
```

### State Management

Zustand was chosen over Redux for several reasons:

1. **Minimal boilerplate**: No action types, reducers, or action creators needed
2. **Built-in persistence**: `persist` middleware handles localStorage seamlessly
3. **TypeScript-first**: Excellent type inference out of the box
4. **Atomic updates**: Simple, predictable state updates
5. **No providers**: Components can access stores directly

### Styling with Tailwind CSS

The project uses Tailwind CSS v4 with the Vite plugin for optimal performance:

- **Custom Theme**: Extended with custom colors (accent, status colors), fonts (Clash Display, DM Sans)
- **Design Tokens**: Defined using CSS variables in `@theme` block for consistent theming
- **Dark Mode**: Built-in dark theme with carefully chosen contrast ratios
- **Responsive**: Mobile-first responsive design with Tailwind breakpoint utilities

### Contract Lifecycle State Machine

```
                    ┌─────────────┐
                    │   Created   │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            ▼            │
              │     ┌───────────┐       │
              │     │  Approved │       │
              │     └─────┬─────┘       │
              │           │             │
              │           ▼             │
              │     ┌───────────┐       │
              └────►│   Sent    │───────┤
                    └─────┬─────┘       │
                          │             │
                          ▼             ▼
                    ┌───────────┐  ┌─────────┐
                    │  Signed   │  │ Revoked │
                    └─────┬─────┘  └─────────┘
                          │
                          ▼
                    ┌───────────┐
                    │  Locked   │
                    └───────────┘
```

**State Transition Rules:**
- `Created` → `Approved` or `Revoked`
- `Approved` → `Sent`
- `Sent` → `Signed` or `Revoked`
- `Signed` → `Locked`
- `Locked` → (terminal state, no further transitions)
- `Revoked` → (terminal state, no further transitions)

**Enforcement:**
- Transitions are validated in `contractStore.ts` via `canTransition()` function
- UI only displays available actions based on current state
- Locked/Revoked contracts cannot be edited

### Design Philosophy

**Visual Identity:**
- Dark theme with amber accents (legal document feel, modern execution)
- Custom typography: Clash Display for headings, DM Sans for body text
- Subtle grid background on document canvas
- Status-specific colors with semantic meaning

**UX Principles:**
- Clear visual hierarchy
- Obvious state indicators via timeline component
- Confirmation dialogs for destructive actions (revoke)
- Disabled states for read-only contracts

## Assumptions & Limitations

### Assumptions

1. **Single user**: No authentication or multi-user support needed
2. **Browser storage**: localStorage is sufficient for persistence (no backend)
3. **Modern browser**: Targets evergreen browsers with ES2020+ support
4. **Field positioning**: Basic x/y positioning is sufficient (not pixel-perfect document layout)

### Known Limitations

1. **No backend**: All data is stored in localStorage, limited to ~5MB
2. **No export**: Cannot export contracts to PDF or other formats
3. **No search**: Basic filtering only, no full-text search
4. **Single page size**: Blueprint canvas is fixed size, no multi-page support
5. **Basic signatures**: Text-based signatures only, no drawing canvas
6. **No field validation**: No required field enforcement before status transitions

### Future Enhancements (Not Implemented)

- Drag-and-drop field positioning (current: click-and-drag)
- Field validation rules
- Contract PDF export
- Template versioning
- Audit trail / history
- Real signature canvas
- Multi-page documents
- Collaborative editing

## Code Quality

### Conventions

- **Component files**: PascalCase (e.g., `Button.tsx`)
- **Store files**: camelCase with `Store` suffix (e.g., `contractStore.ts`)
- **Types**: Exported from central `types/index.ts`
- **Styling**: Tailwind utility classes directly in components

### Patterns Used

- **Compound components**: Modal with customizable content
- **Render props**: Field input rendering based on type
- **Custom hooks pattern**: Store hooks from Zustand
- **Controlled inputs**: All form fields are controlled components

## Development

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## License

MIT
