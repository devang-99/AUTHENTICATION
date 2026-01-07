import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import configureStore from "./app/Store"
import { Provider } from 'react-redux'

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
        <Provider store={configureStore}>
    <App />
  </Provider>,
    </BrowserRouter>
  </React.StrictMode>
);
