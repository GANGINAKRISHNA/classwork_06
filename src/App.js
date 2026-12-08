import React, { Component } from 'react';
import './App.css'; // global styles; no variable needed
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Sample data. Names are unique because List uses them as React keys.
const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Mango', type: 'Fruit' },
    { name: 'Tomato', type: 'Fruit' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' }
];

/**
 * App
 * Root component. It composes the other components and passes the produce
 * data to FilteredList through the "items" prop.
 * Data flow: App -> FilteredList -> List
 */
class App extends Component {
    render() {
        return (
            <div className="App">
                <HelloWorld />
                <Counter />
                <FilteredList items={produce} />
            </div>
        );
    }
}

export default App;
