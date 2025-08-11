import React from "react";
import ReactDOM from 'react-dom';
import App from './App'; // Fixed the import path

// Mount function to start up the app
const mount = (el) => {
    if (el) {
        ReactDOM.render(
            <App />,
            el
        );
    }
};

// If we are in development and in isolation
console.log("process.env.NODE_ENV ----", process.env.NODE_ENV);
if (process.env.NODE_ENV === 'development') {
    const devRoot = document.querySelector("#_marketing-dev-root");
    if (devRoot) {
        mount(devRoot); // Mount only if the root element exists
    }
}

export { mount };