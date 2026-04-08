# Chapter 3: Components and Props

## What are Components?

Components are independent and reusable pieces of code that work like JavaScript functions. They accept arbitrary inputs (called "props") and return React elements describing what should appear on the screen.

## Function Components

The simplest way to define a component is to write a JavaScript function:

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}
```

## Props (Properties)

- Props are read-only
- They are passed from parent to child components
- Never modify props inside a component

## Composing Components

Components can refer to other components in their output:

```jsx
function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
      <Welcome name="Edite" />
    </div>
  );
}
```

## Extracting Components

Break down large components into smaller, reusable pieces:

```jsx
// Before
function Comment(props) {
  return (
    <div className="Comment">
      <div className="UserInfo">
        <img className="Avatar" src={props.author.avatarUrl} />
        <div className="UserInfo-name">{props.author.name}</div>
      </div>
      <div className="Comment-text">{props.text}</div>
    </div>
  );
}

// After - extract Avatar and UserInfo components
function Avatar(props) {
  return <img className="Avatar" src={props.user.avatarUrl} />;
}

function UserInfo(props) {
  return (
    <div className="UserInfo">
      <Avatar user={props.user} />
      <div className="UserInfo-name">{props.user.name}</div>
    </div>
  );
}
```

## Props are Read-Only

A component must never modify its own props:

```jsx
// Wrong!
function sum(a, b) {
  a = 10; // Don't do this!
  return a + b;
}

// Correct
function sum(a, b) {
  return a + b;
}
```

## Best Practices

1. Start with small components
2. Reuse components when possible
3. Keep components focused on a single responsibility
4. Use descriptive prop names

## Next Steps

In the next chapter, we'll learn about State and Lifecycle.
