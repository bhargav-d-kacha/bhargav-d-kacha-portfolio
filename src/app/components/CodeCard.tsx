type Line = { key: string; value: string; list?: boolean };

const lines: Line[] = [
  { key: "name", value: "'Bhargav D. Kacha'" },
  { key: "role", value: "'Senior Software Developer'" },
  { key: "company", value: "'EsparkBiz Technologies'" },
  { key: "experience", value: "'7+ years'" },
  { key: "location", value: "'Ahmedabad, India'" },
  { key: "core", value: "['PHP', 'Laravel', 'MySQL', 'Redis']", list: true },
  { key: "frontend", value: "['React', 'Next.js', 'Vue 3']", list: true },
  { key: "cloud", value: "['AWS', 'Azure']", list: true },
];

const pad = Math.max(...lines.map((l) => l.key.length)) + 2;

export function CodeCard() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-border bg-background shadow-lift"
    >
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-input" />
          <span className="size-2.5 rounded-full bg-input" />
          <span className="size-2.5 rounded-full bg-input" />
        </div>
        <span className="font-mono text-xs text-muted-foreground">config/developer.php</span>
        <span className="w-10" />
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 text-foreground">
        <code>
          <span className="text-muted-foreground">{"<?php"}</span>
          {"\n\n"}
          <span className="text-primary">return</span> {"[\n"}
          {lines.map((line) => (
            <span key={line.key} className="block">
              {"    "}
              <span className="text-accent-foreground">{`'${line.key}'`}</span>
              {" ".repeat(pad - line.key.length)}
              <span className="text-muted-foreground">{"=> "}</span>
              <span className={line.list ? "text-navy" : "text-navy font-medium"}>{line.value}</span>
              <span className="text-muted-foreground">,</span>
            </span>
          ))}
          {"    "}
          <span className="text-accent-foreground">{"'available'"}</span>
          {" ".repeat(pad - 9)}
          <span className="text-muted-foreground">{"=> "}</span>
          <span className="text-primary">true</span>
          <span className="text-muted-foreground">,</span>
          {"\n];"}
        </code>
      </pre>
    </div>
  );
}
