import React, { Component } from 'react';

/**
 * List
 * A reusable, display-only component. It receives an array through the
 * "items" prop (read-only data from its parent) and renders one <li> per item.
 * It could show products, students or tasks, since it only needs name and type.
 */
class List extends Component {
    render() {
        return (
            <ul className="produce-list">
                {/* map() turns each data object into a JSX element */}
                {this.props.items.map(item => (
                    // key must be unique and stable so React can track each row.
                    // Produce names are unique in this assignment, so name works.
                    <li key={item.name}>
                        <span className="item-name">{item.name}</span>
                        <span className={'item-type ' + item.type.toLowerCase()}>
                            {item.type}
                        </span>
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;
