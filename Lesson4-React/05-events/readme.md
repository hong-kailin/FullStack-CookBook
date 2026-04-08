# Chapter 5: Event Handling

## Handling Events in React

React events are named using camelCase, rather than lowercase. With JSX you pass a function as the event handler, rather than a string.

## Basic Event Handling

```jsx
function Button() {
  function handleClick() {
    alert('Button clicked!');
  }

  return <button onClick={handleClick}>Click me</button>;
}
```

## Event Object

React passes a synthetic event object to handlers:

```jsx
function Form() {
  function handleSubmit(event) {
    event.preventDefault(); // Prevent default form submission
    console.log('Form submitted');
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Common Events

- **Mouse Events**: onClick, onDoubleClick, onMouseEnter, onMouseLeave
- **Form Events**: onChange, onSubmit, onFocus, onBlur
- **Keyboard Events**: onKeyDown, onKeyPress, onKeyUp

## Passing Arguments to Event Handlers

```jsx
function List() {
  function handleDelete(id) {
    console.log('Deleting item:', id);
  }

  return (
    <button onClick={() => handleDelete(1)}>
      Delete Item 1
    </button>
  );
}
```

## Event Pooling (React < 17)

In older React versions, event objects were pooled for performance. If you need to access event properties asynchronously, call `event.persist()`.

In React 17+, this is no longer necessary.

## Preventing Default Behavior

Always call `event.preventDefault()` to prevent default browser behavior:

```jsx
function Link() {
  function handleClick(event) {
    event.preventDefault();
    console.log('Link clicked but not navigated');
  }

  return <a href="#" onClick={handleClick}>Click me</a>;
}
```

## Best Practices

1. Use arrow functions for inline handlers with arguments
2. Extract complex handlers to separate functions
3. Always handle form submission with preventDefault
4. Consider event delegation for lists with many items

## Next Steps

In the next chapter, we'll learn about Conditional Rendering.
