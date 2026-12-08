import React, { Component } from 'react';

/**
 * HelloWorld
 * The simplest component: a class component whose render() returns JSX
 * that displays a heading. It has no state or props.
 */
class HelloWorld extends Component {
    render() {
        return (
            // className (not class) is the JSX name for the CSS class attribute
            <h1 className="hello-title">Hello World!</h1>
        );
    }
}

// Default export so other files can write: import HelloWorld from './HelloWorld';
export default HelloWorld;
