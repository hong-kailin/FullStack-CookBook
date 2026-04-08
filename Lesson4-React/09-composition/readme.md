# Chapter 9: Component Composition

## What is Component Composition?

Component composition is a pattern where you build components by combining smaller components together. This is one of the most powerful features of React.

## Containment

Some components don't know their children ahead of time. This is especially common for components like Sidebar or Dialog that represent generic boxes.

Use the special `children` prop to pass children elements directly:

```jsx
function FancyBorder(props) {
  return (
    <div className={'FancyBorder FancyBorder-' + props.color}>
      {props.children}
    </div>
  );
}

function WelcomeDialog() {
  return (
    <FancyBorder color="blue">
      <h1 className="Dialog-title">Welcome</h1>
      <p className="Dialog-message">
        Thank you for visiting our spacecraft!
      </p>
    </FancyBorder>
  );
}
```

## Multiple Slots

Sometimes you need multiple "slots" in a component:

```jsx
function SplitPane(props) {
  return (
    <div className="SplitPane">
      <div className="SplitPane-left">
        {props.left}
      </div>
      <div className="SplitPane-right">
        {props.right}
      </div>
    </div>
  );
}

function App() {
  return (
    <SplitPane
      left={<Contacts />}
      right={<Chat />}
    />
  );
}
```

## Specialization

Sometimes we think about components as being "special cases" of other components:

```jsx
function Dialog(props) {
  return (
    <FancyBorder color="blue">
      <h1 className="Dialog-title">{props.title}</h1>
      <p className="Dialog-message">{props.message}</p>
    </FancyBorder>
  );
}

function WelcomeDialog() {
  return (
    <Dialog
      title="Welcome"
      message="Thank you for visiting our spacecraft!"
    />
  );
}
```

## Composition vs Inheritance

React recommends using composition instead of inheritance to reuse code between components:

### Why Composition?

1. **More flexible** - Components can be composed in various ways
2. **Easier to reason about** - Data flow is explicit
3. **No tight coupling** - Components remain independent
4. **Better for UI** - UIs are naturally compositional

## Best Practices

1. Use `children` prop for flexible content
2. Create reusable container components
3. Use prop spreading for cleaner code
4. Compose components at the right level of abstraction
5. Keep components focused and single-purpose

## Patterns

### Container/Presentational Pattern

Separate data fetching (container) from rendering (presentational):

```jsx
// Container
function UserContainer() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetchUser().then(setUser);
  }, []);

  return <UserProfile user={user} />;
}

// Presentational
function UserProfile({ user }) {
  return <div>{user?.name}</div>;
}
```

## Summary

- Composition is preferred over inheritance in React
- Use `children` for flexible content
- Create reusable layout components
- Separate concerns with container/presentational pattern
- Build complex UIs from simple, reusable pieces

Congratulations on completing the React Basics course!
