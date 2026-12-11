import WorkbenchNav from "./workbench-nav";
import "./workbench.css";

export const metadata = { title: "Engineering workbench · Abdelouahed ID-BOUBRIK" };

export default function Layout({ children }) {
  return <div className="bench container mx-auto"><WorkbenchNav />{children}</div>;
}
