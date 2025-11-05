# ⚛️ React Practice - Hooks Deep Dive

Daily React practice focusing on hooks and modern patterns.

**Project Type:** Single React app with multiple example components

---

## 📚 What I'm Learning

- React Hooks (useState, useEffect, useRef)
- Custom Hooks
- State Management
- Side Effects
- Component Patterns

---

## 📁 Project Structure
```
Practice/
├── day1-Hooks/          # Day 1: useState & useEffect
│   ├── Counter-app.jsx
│   ├── Dark-mode-toggle.jsx
│   └── Simple-form.jsx
│
└── day-2-Hooks/         # Day 2: useRef & Custom Hooks
    ├── focus-input.jsx
    ├── Previous-value.jsx
    ├── use-toggle-hook.jsx
    └── CoustomHooks/
```

---

## 🎯 Examples

### Day 1: useState & useEffect (Oct 27, 2024)

#### 1. Counter App (`day1-Hooks/Counter-app.jsx`)
**Concepts:** useState basics
- Increment, Decrement, Reset buttons
- State management fundamentals
- Event handlers

**Code Highlights:**
```jsx
const [count, setCount] = useState(0);
const increment = () => setCount(count + 1);
```

---

#### 2. Dark Mode Toggle (`day1-Hooks/Dark-mode-toggle.jsx`)
**Concepts:** useState + useEffect + localStorage
- Toggle light/dark theme
- Persist theme in localStorage
- Side effects with useEffect

**Code Highlights:**
```jsx
const [theme, setTheme] = useState('light');

useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);
```

---

#### 3. Simple Form (`day1-Hooks/Simple-form.jsx`)
**Concepts:** Controlled components, multiple state
- Name and Email inputs
- Real-time display
- Form validation basics

**Code Highlights:**
```jsx
const [username, setUsername] = useState('');
const [email, setEmail] = useState('');
```

---

### Day 2: useRef & Custom Hooks (Oct 28, 2024)

#### 4. Focus Input (`day-2-Hooks/focus-input.jsx`)
**Concepts:** useRef for DOM access
- Button to focus input field
- Direct DOM manipulation
- useRef vs useState

**Code Highlights:**
```jsx
const inputRef = useRef(null);
const focusInput = () => inputRef.current.focus();
```

---

#### 5. Previous Value Tracker (`day-2-Hooks/Previous-value.jsx`)
**Concepts:** useRef for storing values
- Track current and previous count
- useRef doesn't trigger re-render
- Storing mutable values

**Code Highlights:**
```jsx
const prevCountRef = useRef();

useEffect(() => {
  prevCountRef.current = count;
});
```

---

#### 6. Custom useToggle Hook (`day-2-Hooks/use-toggle-hook.jsx`)
**Concepts:** Creating custom hooks
- Reusable toggle logic
- Hook naming convention (starts with "use")
- Show/Hide functionality

 Day 6: Revision & Practice (Nov 2, 2024)

#### 7. Todo List Complete (`day6-revision/TodoList.jsx`)
**Concepts:** All hooks combined
- CRUD operations
- State management
- Array methods
- Filtering

#### 8. Data Fetcher (`day6-revision/DataFetcher.jsx`)
**Concepts:** useEffect + API calls
- Async operations
- Loading states
- Error handling

**Code Highlights:**
```jsx
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => setValue(!value);
  return [value, toggle];
}
```

---

## 🚀 How to Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

App runs on http://localhost:3000

---

## 🗺️ Navigation

The app shows all examples. Navigate by clicking buttons or links in the main App component.

Each example is a separate component that can be imported and displayed.

---

## 🧠 Key Learnings

### useState
- Manages component state
- Triggers re-render when updated
- Syntax: `const [state, setState] = useState(initialValue)`

### useEffect
- Handles side effects (API calls, localStorage, subscriptions)
- Runs after render
- Cleanup function prevents memory leaks
- Dependency array controls when it runs

### useRef
- Access DOM elements directly
- Store mutable values without re-rendering
- Persists across renders
- Syntax: `const ref = useRef(initialValue)`

### Custom Hooks
- Extract reusable stateful logic
- Must start with "use"
- Can use other hooks inside
- Makes code cleaner and reusable

# Theme Context Example

Global theme management using Context API.

## What I Learned
- state Management
- useState hook
- useEffect hook
- Creating Context
- Provider pattern
- useContext hook
- Avoiding prop drilling
- Creating Coustom hooks
- UseFetch hook
- UsePrev hook 
- UseForm hook
- Api call (Data fetching)


## Features
- Toggle dark/light theme
- Theme persists across components
- No props passed manually

- Login button (sets mock user data)
- Logout button
- Conditional rendering based on login status
- User data available anywhere in app

- Coustoms hook for the todolist
- Modern Todo app
- Api call with dynamic routes

---

## 📊 Progress

- **Total Examples:** 10
- **Day 1 (Oct 27):** 3 examples (useState, useEffect)
- **Day 2 (Oct 28):** 3 examples (useRef, custom hooks)
- **Day 3 (nov 1):** 2 examples (Context API)
- **Day 4 (nov 5):** 2 examples (Datefetching,list & keys,Coustom hooks)

---

## 🔗 Resources

- [React Documentation](https://react.dev)
- [React Hooks Documentation](https://react.dev/reference/react)

---

## 📝 Notes

This project uses:
- React 18
- Tailwind CSS 
- Modern JavaScript (ES6+)

All examples are built as separate components for modularity and can be reused in other projects.

---

*Last Updated: Nov 5, 2024*