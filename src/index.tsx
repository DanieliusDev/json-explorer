/* @refresh reload */
import "./index.css";
import { render } from "solid-js/web";
import { Main } from "./windows/Main";
import { MetaProvider } from "@solidjs/meta";

render(
  () => (
    <MetaProvider>
      <Main />
    </MetaProvider>
  ),
  document.getElementById("root")!,
);
