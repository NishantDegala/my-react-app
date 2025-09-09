import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import StateChange from './StateChange';
import Counter from './Counter';
import Component1 from './Component1';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <Counter></Counter>
    <Component1 />
  </>
);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
