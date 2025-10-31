# AI Test Case Generator - Frontend Implementation Plan

## 📋 Project Overview

Building a React 19 + Vite + Shadcn/UI + Tailwind v4 application for QA testers to generate structured test cases using AI.

## 🏗️ Tech Stack Confirmation

- **Frontend**: React 19, Vite, TypeScript
- **UI Components**: Shadcn/UI (already configured)
- **Styling**: Tailwind CSS v4 (already configured)
- **Forms**: React Hook Form + Zod validation
- **State Management**: React Query for server state
- **HTTP Client**: Axios (already configured)

## 📄 Page-by-Page Implementation Plan

### 1. Login Page (`/login`)

**File**: `src/pages/LoginPage.tsx`

**Components Needed**:

- `LoginForm` - Main login form with email/password
- `LoadingButton` - Submit button with loading state
- `ErrorAlert` - Display authentication errors

**Features**:

- Email and password validation
- Form submission with loading states
- Error handling for invalid credentials
- Redirect to dashboard after successful login
- Integration with existing auth service

**Types**:

- Uses existing `LoginRequest` from `src/types/user.ts`
- Uses existing `AuthResponse` from `src/types/user.ts`

**API Integration**:

- Uses existing `authService.login()` from `src/services/auth.ts`
- Integrates with existing token management in `src/lib/api.ts`

### 2. Dashboard/Home Page (`/`)

**File**: `src/pages/Dashboard.tsx`

**Components Needed**:

- `ProjectInfoForm` - Project metadata input
- `ScenarioInput` - Large textarea for test scenario
- `GenerateButton` - Main CTA button
- `TestCaseTable` - Display generated test cases
- `ExportButtons` - Download as Excel/PDF

**Utils/Services**:

- `src/services/testCaseService.ts` - API calls to backend
- `src/utils/exportHelpers.ts` - File download utilities
- `src/utils/tableFormatters.ts` - Format data for display

**Types**:

- `src/types/testCase.ts` - TestCase, ProjectInfo interfaces
- `src/types/export.ts` - Export format types

**API Endpoints**:

- `POST /api/generate-test-cases` - Generate test cases from scenario
- `POST /api/export/excel` - Export to Excel
- `POST /api/export/pdf` - Export to PDF

### 2. Test Case Editor Page (`/editor/:id`)

**File**: `src/pages/TestCaseEditor.tsx`

**Components Needed**:

- `EditableTestCaseTable` - Inline editing table
- `TestCaseRow` - Individual editable row component
- `SaveButton` - Save changes
- `UndoRedoButtons` - Version control

**Utils/Services**:

- `src/utils/tableValidation.ts` - Validate test case data
- `src/hooks/useTestCaseEditor.ts` - Custom hook for editing logic

**Types**:

- `src/types/editor.ts` - Editor state, validation types

**API Endpoints**:

- `GET /api/test-cases/:id` - Fetch specific test case set
- `PUT /api/test-cases/:id` - Update test case set

### 3. History/Library Page (`/history`)

**File**: `src/pages/History.tsx`

**Components Needed**:

- `TestCaseLibrary` - List of saved test case sets
- `SearchFilter` - Filter by project/module
- `HistoryCard` - Individual test case set card
- `DeleteConfirmation` - Delete modal

**Utils/Services**:

- `src/utils/dateHelpers.ts` - Format dates
- `src/hooks/useHistory.ts` - History management hook

**Types**:

- `src/types/history.ts` - History item types

**API Endpoints**:

- `GET /api/test-cases` - List all saved test cases
- `DELETE /api/test-cases/:id` - Delete test case set

## 🧩 Shared Components & Layout

### Layout Components

- `src/components/layout/AppLayout.tsx` - Main app wrapper
- `src/components/layout/Header.tsx` - Top navigation
- `src/components/layout/Sidebar.tsx` - Side navigation (if needed)
- `src/components/layout/Footer.tsx` - Footer component

### Common Components

- `src/components/common/LoadingSpinner.tsx` - Loading states
- `src/components/common/ErrorBoundary.tsx` - Error handling
- `src/components/common/Toast.tsx` - Notifications (using Sonner)
- `src/components/common/ConfirmDialog.tsx` - Confirmation modals

### Form Components

- `src/components/forms/ProjectInfoForm.tsx` - Project metadata form
- `src/components/forms/ScenarioTextarea.tsx` - Enhanced textarea
- `src/components/forms/FormField.tsx` - Reusable form field wrapper

### Test Case Components

- `src/components/testcase/TestCaseTable.tsx` - Main table component
- `src/components/testcase/TestCaseHeader.tsx` - STM-style table header
- `src/components/testcase/TestCaseRow.tsx` - Individual row
- `src/components/testcase/ExportButtons.tsx` - Export functionality
- `src/components/testcase/GenerateButton.tsx` - AI generation trigger

## 🔧 Utilities & Services

### Core Services

- `src/services/api.ts` - Base API configuration
- `src/services/testCaseService.ts` - Test case CRUD operations
- `src/services/exportService.ts` - File export handling
- `src/services/aiService.ts` - AI generation requests

### Utility Functions

- `src/utils/testCaseHelpers.ts` - Test case formatting, validation
- `src/utils/exportHelpers.ts` - File download, blob creation
- `src/utils/formatters.ts` - Data formatting utilities
- `src/utils/validators.ts` - Form validation helpers
- `src/utils/constants.ts` - App constants, test case templates

### Custom Hooks

- `src/hooks/useTestCaseGeneration.ts` - AI generation logic
- `src/hooks/useExport.ts` - Export functionality
- `src/hooks/useLocalStorage.ts` - Persist draft data
- `src/hooks/useDebounce.ts` - Debounce user input

## 📁 Types & Interfaces

### Core Types (`src/types/`)

```typescript
// testCase.ts
interface ProjectInfo {
    projectName: string;
    moduleName: string;
    createdBy: string;
    date: string;
    version?: string;
}

interface TestCase {
    id: string;
    testCaseId: string;
    testScenario: string;
    testCase: string;
    preCondition: string;
    testSteps: string[];
    testData: string;
    expectedResult: string;
    postCondition: string;
    actualResult?: string;
    status?: 'PASS' | 'FAIL' | '';
}

interface TestCaseSet {
    id: string;
    projectInfo: ProjectInfo;
    testCases: TestCase[];
    createdAt: string;
    updatedAt: string;
}
```

## 🎨 Styling & Theme

### Theme Configuration

- Extend existing Tailwind config for STM-style colors
- Custom CSS classes for table styling
- Blue headers (#1e3a8a), white backgrounds
- Professional fonts and spacing

### Component Styling

- `src/styles/components/table.css` - STM table styles
- `src/styles/components/forms.css` - Form-specific styles
- Color variables for consistency with STM template

## 🚀 Implementation Phases

### Phase 1: Core Dashboard

1. Set up routing with React Router
2. Create basic layout components
3. Implement ProjectInfoForm with validation
4. Build ScenarioInput component
5. Set up API service structure

### Phase 2: AI Integration & Table Display

1. Integrate AI service for test case generation
2. Build TestCaseTable with STM styling
3. Implement loading states and error handling
4. Add basic export functionality

### Phase 3: Advanced Features

1. Build TestCaseEditor for inline editing
2. Implement History/Library page
3. Add local storage for drafts
4. Enhanced export with custom formatting

### Phase 4: Polish & Optimization

1. Add responsive design
2. Implement advanced validation
3. Performance optimization
4. Testing and bug fixes

## 📦 New Dependencies to Add

```bash
# Export functionality
pnpm add file-saver xlsx jspdf jspdf-autotable

# Advanced form handling
pnpm add react-select

# Dev dependencies
pnpm add -D @types/file-saver
```

## 🔄 API Integration Points

- Backend will be Python FastAPI
- All API calls through axios with React Query
- Error handling with proper user feedback
- Loading states for all async operations

## 📋 Key Features Implementation

1. **STM Template Styling**: Exact replication of SoftwareTestingMaterial format
2. **AI Generation**: Seamless integration with GPT API through backend
3. **Export Functionality**: Excel/PDF with proper formatting
4. **Inline Editing**: Editable table cells with validation
5. **Data Persistence**: Local storage + backend storage
6. **Responsive Design**: Mobile-friendly interface
