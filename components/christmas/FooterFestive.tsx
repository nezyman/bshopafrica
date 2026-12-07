import { FooterSwag, TreeIcon } from "./Svg";

export function FooterGarlandLine() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-9 overflow-hidden">
      <FooterSwag className="h-full w-full" />
    </div>
  );
}

export function FooterTree() {
  return <TreeIcon className="inline-block h-4 w-4 align-text-bottom" />;
}
