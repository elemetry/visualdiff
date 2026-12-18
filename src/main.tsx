import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { AfterStory } from "../stories/AfterStory";
import { BeforeStory } from "../stories/BeforeStory";

type Hue = "red" | "purple" | "blue";

type StoryModule = {
  meta: {
    slug: string;
    title: string;
    hue?: Hue;
    hues?: readonly Hue[];
    width: number;
    height: number;
  };
  Before: ComponentType;
  After: ComponentType;
};

const modules = import.meta.glob(
  ["../examples/simple/*/*/story.tsx", "../examples/pages/*/story.tsx"],
  { eager: true },
) as Record<string, StoryModule>;

function exampleId(path: string): string {
  const match = path.match(/examples\/(.+)\/story\.tsx$/);
  return match?.[1] ?? path;
}

const catalog = Object.entries(modules)
  .map(([path, mod]) => ({ id: exampleId(path), mod }))
  .sort((a, b) => a.id.localeCompare(b.id));

const groups = [
  { heading: "Simple", items: catalog.filter((entry) => entry.id.startsWith("simple/")) },
  { heading: "Pages", items: catalog.filter((entry) => entry.id.startsWith("pages/")) },
];

function Index() {
  return (
    <div style={{ font: "14px system-ui, sans-serif", padding: 16, background: "#fff" }}>
      <h1 style={{ fontSize: 18, margin: "0 0 12px" }}>Examples</h1>
      {groups.map((group) => (
        <section key={group.heading}>
          <h2 style={{ fontSize: 16, margin: "16px 0 8px" }}>{group.heading}</h2>
          <ul>
            {group.items.map(({ id, mod }) => (
              <li key={id}>
                <a href={`/?example=${id}&side=before`}>{mod.meta.title}</a>
                {" \u00b7 "}
                <a href={`/?example=${id}&side=after`}>{mod.meta.title}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function App() {
  const params = new URLSearchParams(location.search);
  const example = params.get("example");
  const side = params.get("side");
  const story = params.get("story");

  if (example === "index") return <Index />;
  if (example) {
    const found = catalog.find((entry) => entry.id === example);
    if (!found) return <div>{example}</div>;
    const View = side === "after" ? found.mod.After : found.mod.Before;
    return <View />;
  }
  if (story === "after") return <AfterStory />;
  return <BeforeStory />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
