
# ⚛️ Basic Redux Project

![Project Banner](./public/banner.png)

## 📋 Table of Contents
- [📖 Introduction](#-introduction)
- [🛠️ Tech Stack](#-tech-stack)
- [⚡ Redux Toolkit vs Context API](#-redux-toolkit-vs-context-api)
- [📁 File Structure](#-file-structure)
- [🚀 Getting Started](#-getting-started)
- [✨ Key Features](#-key-features)
- [🤝 Contributing](#-contributing)

## 📖 Introduction
Welcome to the **Redux Project**! This application is built using **React** to facilitate a dynamic and responsive user interface. 

The primary focus of this project is to demonstrate robust **state management** using **Redux Toolkit**. Unlike many simpler React applications that might rely solely on React's built-in Context API for state sharing, this project leverages the power of Redux to handle complex state logic, asynchronous data fetching across different components, and predictable state updates.

## 🛠️ Tech Stack
This project uses the following technologies:
*   **Frontend Library:** [React](https://react.dev/)
*   **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) & [React-Redux](https://react-redux.js.org/)
*   **Routing:** [React Router DOM](https://reactrouter.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **HTTP Client:** [Axios](https://axios-http.com/)
*   **Icons:** [Remix Icon](https://remixicon.com/)
*   **Notifications:** [React Toastify](https://fkhadra.github.io/react-toastify/)
*   **Build Tool:** [Vite](https://vitejs.dev/)

## ⚡ Redux Toolkit vs Context API

In this project, I deliberately chose **Redux Toolkit (RTK)** over the Context API. Here is a detailed breakdown of why, and how they differ:

| Feature | Redux Toolkit (RTK) | Context API |
| :--- | :--- | :--- |
| **Primary Purpose** | Global State Management (Complex) | Prop Drilling Avoidance (Simple) |
| **Performance** | **High**: Components only re-render when their specific slice of state changes. | **Lower**: All consumers re-render when the context value changes, unless optimized heavily. |
| **Debugging** | **Excellent**: Redux DevTools allows time-travel debugging and state inspection. | **Basic**: Standard React DevTools components view. |
| **Logic Location** | Business logic sits outside UI components (in slices/thunks). | Logic often gets mixed inside UI components or custom hooks. |
| **Middleware** | Built-in support (Thunk) for async logic and side effects. | No built-in middleware; requires custom solutions. |

### 💡 Benefits of using Redux Toolkit in this project:
1.  **Predictable State Updates**: With strict reducers/slices, we know exactly *how* and *where* state changes happen.
2.  **Scalability**: As the app grows, adding new features (slices) doesn't clutter the component tree.
3.  **Performance Optimization**: React Redux internal optimizations ensure minimal re-renders compared to a large context object.
4.  **Async Thunks**: `createAsyncThunk` makes handling API calls (loading, success, error states) seamless and standardized.

## 📁 File Structure

Here is an overview of the project's organization:

```text
/src
├── 📂 Api            # API configuration and endpoints
├── 📂 Components     # Reusable UI components
├── 📂 Pages          # Top-level Page components (Routes)
├── 📂 Redux          # Redux Store, Slices, and Thunks
│   ├── store.js      # Main Redux store configuration
│   └── ...           # Feature slices
├── App.jsx          # Main application component & Routing
├── main.jsx         # Entry point, wrapping App with Provider
├── index.css        # Global styles & Tailwind directives
└── ...
```

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd redux-project
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

The app will start at `http://localhost:5173` (or the port shown in your terminal).

## ✨ Key Features
- **Centralized State**: All application data is managed in a single source of truth.
- **Efficient Routing**: Seamless navigation between Home and other pages using React Router.
- **Responsive Design**: Styled with Tailwind CSS for mobile-first responsiveness.
- **API Integration**: Data fetching handled via Axios and Redux Thunks.

## 🤝 Contributing
Contributions are welcome! If you'd like to improve this project, please feel free to fork the repo and submit a Pull Request.

---
*Made with ❤️ using React & Redux Toolkit*
