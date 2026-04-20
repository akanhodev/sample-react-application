# React Debugging Report

## 1. Application Setup

A simple React application was created with multiple components:

- App (parent component)
- Child (displays counter)
- List (displays items)

React Developer Tools was installed and used for debugging.

---

## 2. Issues Identified

### Issue 1: Incorrect Prop Usage

- The Child component was trying to access `count.value`
- However, `count` is a number, not an object

### Issue 2: Missing Key in List Rendering

- List items were rendered without a `key` prop
- This caused warnings in React

---

## 3. Debugging Process

- Opened React Developer Tools
- Inspected component tree:
  - Verified props in Child component
  - Confirmed that `count` is a primitive value
- Checked console for warnings
- Identified missing `key` in list rendering

---

## 4. Solutions Implemented

### Fix 1: Corrected Child Component

Before:

```jsx
<h3>{count.value}</h3>
```
