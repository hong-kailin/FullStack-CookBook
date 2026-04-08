# Chapter 8: Form Handling

## Controlled Components

In HTML, form elements typically maintain their own state. In React, mutable state is typically kept in the state property of components, and only updated with setState().

We can combine the two by making the React state be the single source of truth. The React component that renders a form also controls what happens in that form on subsequent user input. An input form element whose value is controlled by React in this way is called a controlled component.

## Text Input

```jsx
function NameForm() {
  const [value, setValue] = useState('');

  function handleChange(event) {
    setValue(event.target.value);
  }

  function handleSubmit(event) {
    alert('A name was submitted: ' + value);
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" value={value} onChange={handleChange} />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Textarea

In React, a <textarea> uses a value attribute instead of children:

```jsx
function EssayForm() {
  const [value, setValue] = useState('Please write an essay about your favorite DOM element.');

  function handleChange(event) {
    setValue(event.target.value);
  }

  return (
    <textarea value={value} onChange={handleChange} />
  );
}
```

## Select

React uses a value attribute on the root select tag:

```jsx
function FlavorForm() {
  const [value, setValue] = useState('coconut');

  function handleChange(event) {
    setValue(event.target.value);
  }

  return (
    <select value={value} onChange={handleChange}>
      <option value="grapefruit">Grapefruit</option>
      <option value="lime">Lime</option>
      <option value="coconut">Coconut</option>
    </select>
  );
}
```

## Handling Multiple Inputs

Add a name attribute to each element and let the handler function choose what to do based on event.target.name:

```jsx
function Reservation() {
  const [state, setState] = useState({
    isGoing: true,
    numberOfGuests: 2
  });

  function handleChange(event) {
    const value = event.target.type === 'checkbox' 
      ? event.target.checked 
      : event.target.value;
    
    setState({
      ...state,
      [event.target.name]: value
    });
  }
```

## Form Validation

Always validate form data before submission:

```jsx
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
```

## Best Practices

1. Use controlled components for form inputs
2. Validate input on blur or on submit
3. Show clear error messages
4. Disable submit button while processing
5. Handle form submission with preventDefault

## Next Steps

In the next chapter, we'll learn about Component Composition.
