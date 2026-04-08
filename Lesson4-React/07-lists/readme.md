# Chapter 7: Lists and Keys

## Rendering Multiple Components

You can build collections of elements and include them in JSX using curly braces {}.

```jsx
function NumberList(props) {
  const numbers = props.numbers;
  const listItems = numbers.map((number) =>
    <li>{number}</li>
  );
  
  return (
    <ul>{listItems}</ul>
  );
}

const numbers = [1, 2, 3, 4, 5];
ReactDOM.render(
  <NumberList numbers={numbers} />,
  document.getElementById('root')
);
```

## Keys

Keys help React identify which items have changed, are added, or are removed. Keys should be given to the elements inside the array to give the elements a stable identity:

```jsx
const listItems = numbers.map((number) =>
  <li key={number.toString()}>
    {number}
  </li>
);
```

## Rules for Keys

1. **Keys must be unique among siblings** - Keys used in arrays should be unique among their siblings. However, they don't need to be globally unique.

2. **Keys should be stable** - Don't use array indices as keys if the order of items may change. This can negatively impact performance and may cause issues with component state.

3. **Keys help React identify changes** - When a key changes, React will create a new component instance rather than update the existing one.

## Where to Get Keys

- **Data from a database**: Use the unique ID from your data
- **Locally generated data**: Use a counter or UUID library

## Example with IDs

```jsx
function TodoList(props) {
  const todos = props.todos;
  
  return (
    <ul>
      {todos.map((todo) =>
        <li key={todo.id}>
          {todo.text}
        </li>
      )}
    </ul>
  );
}
```

## Embedding map() in JSX

You can embed the map() result directly in JSX:

```jsx
function NumberList(props) {
  const numbers = props.numbers;
  
  return (
    <ul>
      {numbers.map((number) =>
        <ListItem key={number.toString()}
                  value={number} />
      )}
    </ul>
  );
}
```

## Best Practices

1. Always use keys when rendering lists
2. Don't use array index as key if the list can be reordered
3. Keys must be unique among siblings only
4. Extract list items into components when they become complex

## Next Steps

In the next chapter, we'll learn about Form Handling.
