"use client";

import UnicornScene from "unicornstudio-react/next";

const PROJECT_ID = "Yl4IvbjLq51j1hMYewBv";
const SDK_URL =
  "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.5/dist/unicornStudio.umd.js";

export function UnicornHeroBackground() {
  return (
    <div className="absolute inset-0 h-full min-h-screen w-full">
      <UnicornScene
        projectId={PROJECT_ID}
        sdkUrl={SDK_URL}
        width="100%"
        height="100%"
        lazyLoad
        production
        scale={0.75}
        ariaLabel="Hero achtergrond animatie"
        className="h-full min-h-full w-full min-w-full [&>*]:!min-h-full [&>*]:!min-w-full [&>*]:!object-cover"
      />
    </div>
  );
}
