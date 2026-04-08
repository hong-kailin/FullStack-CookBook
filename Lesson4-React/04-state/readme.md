# Chapter 4: State and Lifecycle

## What is State?

State is similar to props, but it is private and fully controlled by the component. State allows React components to change their output over time in response to user actions, network responses, etc.

## useState Hook

React 16.8 introduced Hooks, allowing you to use state in function components:

```jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

## useState Syntax

```jsx
const [state, setState] = useState(initialValue);
```

- `state`: Current state value
- `setState`: Function to update the state
- `initialValue`: Starting value of the state

## useEffect Hook

Side effects in React components (data fetching, subscriptions, manual DOM manipulations) should be handled in `useEffect`:

```jsx
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // Similar to componentDidMount and componentDidUpdate:
  useEffect(() => {
    // Update the document title
    document.title = `You clicked ${count} times`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
```

## Effect Dependencies

Control when effects run by specifying dependencies:

```jsx
useEffect(() => {
  // This runs only when 'count' changes
}, [count]);

useEffect(() => {
  // This runs only once (on mount)
}, []);
```

## State vs Props

| Props | State |
|-------|-------|
| Passed from parent | Managed by component |
| Read-only | Can be updated |
| External control | Internal control |

## Rules of Hooks

1. Only call Hooks at the top level (not inside loops, conditions, or nested functions)
2. Only call Hooks from React function components or custom Hooks

## Next Steps

In the next chapter, we'll learn about Event Handling.
