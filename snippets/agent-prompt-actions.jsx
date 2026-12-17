// Reads the prompt from the code block beside it in agent-prompt.mdx, the only copy of the text.
export const AgentPromptActions = () => {
  const agents = [
    ["Cursor", "cursor://anysphere.cursor-deeplink/prompt?text="],
    ["Claude Code", "claude-cli://open?q="],
    ["Claude Desktop", "claude://code/new?q="],
    ["Codex", "codex://new?prompt="],
    ["VS Code", "vscode://agents/new?prompt="],
  ];
  const root = useRef(null);
  const timer = useRef(null);
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState("");

  const codeElement = () => root.current.closest("[data-agent-prompt]").querySelector("pre code");

  useEffect(() => {
    setPrompt(codeElement().textContent.trim());
  }, []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Copied");
      timer.current = setTimeout(() => setStatus(""), 2000);
    } catch {
      window.getSelection().selectAllChildren(codeElement());
      setStatus("Prompt selected. Copy it with your keyboard.");
    }
  };

  const base = "rounded-lg px-3 py-1.5 text-sm font-medium";

  return (
    <div ref={root} className="not-prose -mt-2 flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className={`${base} bg-primary-dark text-white`}>
        {status === "Copied" ? "Copied" : "Copy prompt"}
      </button>
      <span className="text-sm text-gray-600 dark:text-gray-400">Open in</span>
      {agents.map(([name, url]) => (
        <a
          key={name}
          href={prompt ? url + encodeURIComponent(prompt) : undefined}
          aria-label={`Open in ${name}`}
          className={`${base} border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300`}
        >
          {name}
        </a>
      ))}
      <span role="status" className={status === "Copied" ? "sr-only" : "text-sm text-gray-600 dark:text-gray-400"}>
        {status}
      </span>
    </div>
  );
};
