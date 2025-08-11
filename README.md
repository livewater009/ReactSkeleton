# Palm Skeleton

A TypeScript React skeleton project with Redux, React Router, and Tailwind CSS.

## Features

- ⚡ **Vite** - Fast development and build tool
- ⚛️ **React 18** - Latest React with TypeScript
- 🔄 **Redux** - State management with actions, reducers, and store (no slices)
- 🛣️ **React Router** - Client-side routing
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🔥 **Hot Reloading** - Fast development with `npm run dev`
- 📁 **Organized Structure** - Clean project organization

## Project Structure

```
src/
├── components/     # Reusable React components
├── pages/         # Page components
├── store/         # Redux store configuration
├── actions/       # Redux action types
├── reducers/      # Redux reducers
├── services/      # API services
├── routes/        # Route configurations
├── utils/         # Utility functions
└── types/         # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd palm-skeleton
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Redux Setup

This project uses Redux with the traditional approach (no slices):

### Action Types
```typescript
// src/actions/actionTypes.ts
export default {
  SET_USER_HISTORY: 'SET_USER_HISTORY',
  ADD_USER_HISTORY: 'ADD_USER_HISTORY',
  RESET_BOOK: 'RESET_BOOK',
  // ... more action types
};
```

### Reducers
```typescript
// src/reducers/bookReducer.ts
import { createReducer } from 'reduxsauce';
import Types from '../actions/actionTypes';

export const initialState = {
  userHistory: [],
  bookmark: [],
  // ... more state
};

const setUserHistory = (state: any, action: any) => {
  const { userHistories } = action.payload;
  return { ...state, userHistory: userHistories };
};

const actionHandler = {
  [Types.SET_USER_HISTORY]: setUserHistory,
  // ... more handlers
};

export default createReducer(initialState, actionHandler);
```

## Routing

The project uses React Router for navigation:

```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/about'); // Navigate to about page
```

## Styling

The project uses Tailwind CSS with custom CSS classes:

```css
/* Custom component styles */
.btn-primary {
  @apply bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded;
}

.card {
  @apply bg-white shadow-lg rounded-lg p-6;
}
```

## Development

### Adding New Pages

1. Create a new page component in `src/pages/`
2. Add the route in `src/App.tsx` or `src/routes/index.tsx`
3. Update navigation if needed

### Adding New Redux Actions

1. Add action type in `src/actions/actionTypes.ts`
2. Add reducer handler in `src/reducers/bookReducer.ts`
3. Dispatch actions in components using `useDispatch`

### Adding New Components

1. Create component in `src/components/`
2. Import and use in pages or other components

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Redux** - State management
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Reduxsauce** - Redux utilities

## License

This project is open source and available under the [MIT License](LICENSE). 