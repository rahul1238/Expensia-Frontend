import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import {store} from "./app/store.ts";
import I18nProvider from "./providers/I18nProvider.tsx";
import "./i18n";
import  AppNew from "./AppNew.tsx";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <I18nProvider>
      <BrowserRouter>
        <App />
        <AppNew name="John" age={30} mobile="123-456-7890" />
      </BrowserRouter>
    </I18nProvider>
  </Provider>
);
