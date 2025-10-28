import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";
import store from "./store/index";
import AppRouter from "./routes/AppRouter";

import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
// import UserProvider from "./context/UserContext";
import AuthProvider from "./context/AuthProvider";
import InterceptorsProvider from "./context/InterceptorsProvider";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
  <Provider store={store}>
    <InterceptorsProvider>
      {/* <AuthProvider> */}
      <AppRouter />
      {/* </AuthProvider> */}
    </InterceptorsProvider>
  </Provider>
  // </React.StrictMode>
);

// refrech token
// cart
// check out
// group title as link to page
// phone and adress for user in schema in backend
// slider in backend
// lunguge
// cameries ?
// filter by price
// filter by ram
// filter by processor
// filter by gen
// login and register style

// start in todo app
