# Chapter 1: React Introduction and Setup

## What is React?

React is a JavaScript library for building user interfaces. It was developed by Facebook and is now maintained by Meta and the community.

## Key Features

- **Component-Based**: Build encapsulated components that manage their own state
- **Declarative**: Design simple views for each state in your application
- **Learn Once, Write Anywhere**: Develop for web, mobile (React Native), and desktop

## Why React?

1. **Virtual DOM**: Efficient updates and rendering
2. **Unidirectional Data Flow**: Predictable code behavior
3. **Rich Ecosystem**: Large community and extensive libraries
4. **JSX**: Write HTML-like syntax in JavaScript

## Basic Setup

To use React in the browser without build tools, we include these scripts:

- `react.development.js` - React core library
- `react-dom.development.js` - React DOM renderer
- `babel.min.js` - JSX compiler for the browser

## Hello World Example

The simplest React application renders a single element to the DOM:

```jsx
ReactDOM.render(
  <h1>Hello, React!</h1>,
  document.getElementById('root')
);
```

## How It Works

1. React creates a Virtual DOM representation
2. ReactDOM renders to the actual DOM
3. React efficiently updates only changed elements

## Next Steps

In the next chapter, we'll explore JSX - the syntax extension that makes React powerful.
