# TypeScript Restaurant Order System

A small TypeScript practice project built to learn **TypeScript types, arrays, objects, functions, and type safety**.

## What I Built

* Created a restaurant menu using TypeScript.
* Created a `MenuItem` type to define the structure of menu items.
* Used `MenuItem[]` to type the menu array.
* Added new items to the menu with a function.
* Created a cash register to track restaurant income.
* Created an orders array to store customer orders.
* Created an `Order` type to define the structure of an order.
* Added a system for placing orders.
* Used `.find()` to search for menu items.
* Added the selected item's price to the cash register.
* Created unique order IDs using `nextId`.
* Added order statuses such as `ordered` and `complete`.
* Created a function to complete an order.
* Added checks for missing menu items and orders.

## TypeScript Concepts Practiced

### Types

```ts
type MenuItem = {
    name: string
    prix: number
}
```

### Typed Arrays

```ts
const menu: MenuItem[] = []
```

### Function Parameters

```ts
function addnewitem(item: MenuItem) {
    menu.push(item)
}
```

### Type Safety

TypeScript helps detect problems such as passing the wrong type of data or trying to access a property that may not exist.

## Example

The project starts with menu items such as:

* Margaritha — 10
* Burger — 50
* Tajin — 30

New items can be added:

```ts
addnewitem({
    name: 'chiken',
    prix: 30
})
```

An order can then be placed:

```ts
placeOrder('chiken')
```

And completed:

```ts
CommpletOrder(1)
```

## Goal

The main goal of this project is to practice TypeScript fundamentals and understand how **types make JavaScript code safer and easier to maintain**.
