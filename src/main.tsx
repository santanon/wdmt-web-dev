import ReactDOM from "react-dom/client";
import "./index.css";

import { BrowserRouter } from "react-router-dom";
import Root from "./routers/root";

// import i18n (needs to be bundled ;))
import "./i18n";
import { Provider } from "react-redux";
import { store } from "store/store";

const root = ReactDOM.createRoot(
    document.getElementById("root") as HTMLElement
);

root.render(
    <Provider store={store}>
        <BrowserRouter>
            <Root />
        </BrowserRouter>
    </Provider>
);
       