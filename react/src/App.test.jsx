import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

beforeEach(() => {
  global.fetch = () => Promise.resolve({ ok: true });
});

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
