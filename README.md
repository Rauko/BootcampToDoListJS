# Interactive Todo List

Starter files for a pure JavaScript todo application.

## Assignment

Build a Todo application without frameworks or libraries.

Functional requirements:

- Add a task using an input field and a button, or by pressing Enter.
- Toggle task status with the `done` class.
- Delete tasks using an `x` button in each item.
- Mark important tasks with color labels from 2 to 5.
- Persist the task list in `localStorage` after page reload.

Technical restrictions:

- Use only `querySelector` or `querySelectorAll` to find elements.
- Create DOM elements with `createElement` and `appendChild`.
- Handle deleting and status changes through event delegation on the parent `ul`.
- Bind events only with `addEventListener` in the JavaScript file.

Suggested data format:

```js
[
  {
    id: 17156789,
    text: "Learn JavaScript",
    done: false
  }
]
```
