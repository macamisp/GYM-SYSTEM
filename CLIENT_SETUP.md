# Client Setup & Configuration

## Installation

### 1. Install Dependencies

```bash
cd client
npm install
```

This will install:
- **react** - UI library
- **react-dom** - React rendering
- **react-router-dom** - Routing
- **axios** - HTTP client
- **react-scripts** - Build tools

### 2. Configure API Endpoint

The API endpoint is configured in `src/api/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

Change this if your backend runs on a different URL.

### 3. Start Development Server

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Project Structure

```
client/
├── public/
│   └── index.html             # HTML template
├── src/
│   ├── api/
│   │   └── api.js             # API client with Axios
│   ├── pages/
│   │   ├── Login.jsx          # Login/Register page
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   ├── Members.jsx        # Members list
│   │   └── Trainers.jsx       # Trainers list
│   ├── components/
│   │   └── PrivateRoute.jsx   # Protected route wrapper
│   ├── App.js                 # Main app component
│   └── index.js               # React entry point
├── package.json
└── node_modules/
```

## Features

### Authentication Flow

1. **Login/Register Page** (`Login.jsx`)
   - Email and password input
   - Toggle between login and register
   - Token stored in localStorage
   - Redirect to dashboard on success

2. **Private Routes** (`PrivateRoute.jsx`)
   - Protects pages requiring authentication
   - Redirects to login if no token

3. **API Integration** (`api.js`)
   - Axios instance with base URL
   - Automatic token injection in headers
   - Response interceptors for error handling

### Pages

#### Login (`src/pages/Login.jsx`)
- **Route**: `/login`
- **Features**:
  - User registration
  - User login
  - Form validation
  - Error messages
  - Loading states

#### Dashboard (`src/pages/Dashboard.jsx`)
- **Route**: `/dashboard` (protected)
- **Features**:
  - User profile display
  - Quick navigation links
  - Logout functionality

#### Members (`src/pages/Members.jsx`)
- **Route**: `/members` (protected)
- **Features**:
  - List all members
  - Display member info
  - Action buttons (View, Edit)
  - Data loading states

#### Trainers (`src/pages/Trainers.jsx`)
- **Route**: `/trainers` (protected)
- **Features**:
  - List all trainers
  - Display trainer info (hourly rate, rating)
  - Action buttons

## API Client (`src/api/api.js`)

Pre-configured API calls for each resource:

### Authentication
```javascript
auth.register(email, password, role)
auth.login(email, password)
auth.getMe()
```

### Members
```javascript
members.getAll()
members.getById(id)
members.create(data)
members.update(id, data)
members.delete(id)
members.assignTrainer(memberId, trainerId)
```

### Trainers
```javascript
trainers.getAll()
trainers.getById(id)
trainers.create(data)
trainers.update(id, data)
trainers.delete(id)
```

### Schedules
```javascript
schedules.getAll()
schedules.getByMember(memberId)
schedules.getByTrainer(trainerId)
schedules.create(data)
schedules.update(id, data)
schedules.cancel(id)
```

### Payments
```javascript
payments.getAll()
payments.getByMember(memberId)
payments.create(data)
payments.updateStatus(id, status)
payments.refund(id)
```

## Example Usage

### Login and Store Token
```javascript
import { auth } from './api/api';

const handleLogin = async (email, password) => {
  try {
    const response = await auth.login(email, password);
    localStorage.setItem('token', response.data.token);
    // Redirect to dashboard
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

### Fetch Data with Token
```javascript
import { members } from './api/api';

const fetchMembers = async () => {
  try {
    const response = await members.getAll();
    setMembersList(response.data);
  } catch (error) {
    console.error('Failed to fetch members:', error);
  }
};
```

### Create New Resource
```javascript
import { members } from './api/api';

const createMember = async (memberData) => {
  try {
    const response = await members.create(memberData);
    console.log('Member created:', response.data);
  } catch (error) {
    console.error('Failed to create member:', error);
  }
};
```

## Routing

```javascript
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
  <Route path="/members" element={<PrivateRoute><Members /></PrivateRoute>} />
  <Route path="/trainers" element={<PrivateRoute><Trainers /></PrivateRoute>} />
  <Route path="/" element={<Navigate to="/dashboard" />} />
</Routes>
```

## Components

### PrivateRoute Component
Protects routes that require authentication:

```javascript
export default function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
```

## Styling

The application uses inline CSS styles for simplicity. For production:

1. **Option 1: CSS Modules**
   ```javascript
   import styles from './Component.module.css';
   <div className={styles.container}>
   ```

2. **Option 2: Styled Components**
   ```bash
   npm install styled-components
   ```

3. **Option 3: Tailwind CSS**
   ```bash
   npm install -D tailwindcss
   ```

## State Management

Currently uses React hooks (`useState`, `useEffect`). For complex applications, consider:

- **Redux**: `npm install redux react-redux`
- **Context API**: Built-in React feature
- **Zustand**: `npm install zustand`
- **Recoil**: `npm install recoil`

## Error Handling

Errors are caught and displayed:

```javascript
try {
  const response = await api.call();
} catch (error) {
  setError(error.response?.data?.message || 'An error occurred');
}
```

## Common Issues & Solutions

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**: Ensure backend has CORS enabled and API URL is correct

### Token Expires
```
401 Unauthorized - Invalid token
```
**Solution**: Implement token refresh or automatic login redirect

### Component Not Rendering
```
Error: Cannot read property 'data' of undefined
```
**Solution**: Add loading state and null checks before rendering

## Build for Production

```bash
npm run build
```

Creates optimized production build in `build/` folder.

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop build folder to Netlify
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json: "homepage": "https://yourusername.github.io/gym-management"
```

## Environment Variables

Create `.env` file in client directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Usage in code:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL;
```

## Performance Optimization

1. **Code Splitting**
   ```javascript
   const Members = React.lazy(() => import('./pages/Members'));
   ```

2. **Memoization**
   ```javascript
   const Component = React.memo(YourComponent);
   ```

3. **useCallback Hook**
   ```javascript
   const memoizedCallback = useCallback(() => {
     // function
   }, [dependencies]);
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

1. **Install React DevTools Browser Extension** for debugging
2. **Use VS Code** with extensions:
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter
   - Thunder Client (or Postman) for API testing

3. **Hot Reload**: Changes auto-reload in development

4. **Debugging**: Open browser DevTools (F12)

## Next Steps

1. Enhance styling with CSS/Tailwind
2. Add form validation
3. Implement state management
4. Add more pages and features
5. Implement payment processing UI
6. Add data export functionality
7. Mobile responsiveness
8. Dark mode toggle

---

For more information, see the main [README.md](../README.md)
