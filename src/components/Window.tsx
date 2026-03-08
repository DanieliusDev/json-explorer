import { Title } from "@solidjs/meta";
import { window } from "@tauri-apps/api";
import {
  VsChromeMaximize,
  VsChromeMinimize,
  VsChromeRestore,
  VsClose,
} from "solid-icons/vs";
import { createSignal, JSX, onMount } from "solid-js";

export interface WindowProps {
  children?: JSX.Element;
  title?: string;
}

const currentWindow = window.getCurrentWindow();

export function Window(props: WindowProps) {
  const [maximised, setMaximized] = createSignal(false);

  onMount(() => {
    currentWindow.onResized(onResized);
    onResized(); // Set initial state
  });

  async function onResized() {
    const isMaximized = await currentWindow.isMaximized();
    setMaximized(isMaximized);
  }

  return (
    <div class="text-white h-screen flex flex-col">
      <Title>JSON Explorer{props.title ? ` - ${props.title}` : ""}</Title>
      <div
        class="bg-zinc-800 flex justify-between items-center"
        data-tauri-drag-region
      >
        <div class="ml-4">
          <h1 class="text-md cursor-default" data-tauri-drag-region>
            JSON Explorer{props.title ? ` - ${props.title}` : ""}
          </h1>
        </div>
        <div class="flex items-center">
          <button
            class="hover:bg-zinc-600 h-10 w-12 flex items-center justify-center"
            onClick={currentWindow.minimize}
          >
            <VsChromeMinimize class="size-5" />
          </button>
          <button
            class="hover:bg-zinc-600 h-10 w-12 flex items-center justify-center"
            onClick={currentWindow.toggleMaximize}
          >
            {maximised() ? (
              <VsChromeRestore class="size-4" />
            ) : (
              <VsChromeMaximize class="size-4" />
            )}
          </button>
          <button
            class="hover:bg-red-700 h-10 w-12 flex items-center justify-center"
            onClick={currentWindow.close}
          >
            <VsClose class="size-5" />
          </button>
        </div>
      </div>
      <div class="bg-zinc-700 grow p-4">{props.children}</div>
    </div>
  );
}
