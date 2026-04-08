# Chapter 2: JSX Basics

## What is JSX?

JSX (JavaScript XML) is a syntax extension for JavaScript that looks similar to HTML. It allows you to write HTML-like code in your JavaScript files.

## Why JSX?

- Combines markup and logic in one place
- Makes code more readable
- Prevents XSS (Cross-Site Scripting) attacks

## JSX Rules

1. **Must return a single root element**
   - Wrap multiple elements in a parent div or fragment

2. **Use className instead of class**
   - `class` is a reserved word in JavaScript

3. **Use camelCase for attributes**
   - `onClick` instead of `onclick`
   - `tabIndex` instead of `tabindex`

4. **Expressions in curly braces**
   - `{variable}` to embed JavaScript expressions

## Embedding Expressions

```jsx
const name = 'React';
const element = <h1>Hello, {name}!</h1>;
```

## JSX is JavaScript

After compilation, JSX becomes regular JavaScript function calls:

```jsx
// JSX
const element = <h1>Hello</h1>;

// Compiles to
const element = React.createElement('h1', null, 'Hello');
```

## Specifying Attributes

```jsx
// String literals
const element = <div className="container">Hello</div>;

// JavaScript expressions
const image = <img src={user.avatarUrl} />;

// Boolean attributes
const input = <input disabled={true} />;
```

## Conditional Rendering in JSX

```jsx
const greeting = isLoggedIn ? <h1>Welcome back</h1> : <h1>Please sign in</h1>;
```

## Next Steps

In the next chapter, we'll learn about Components and Props.
