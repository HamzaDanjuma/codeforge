import { useState, useRef, useEffect } from "react";
import { basicSetup, EditorView } from "codemirror";
import { Compartment } from "@codemirror/state";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import type { FileTab, StarterFiles } from "../types/course";

interface SandboxProps {
  initialFiles: StarterFiles;
  defaultTab: FileTab;
}

interface ConsoleLog {
  id: number;
  level: "info" | "error";
  message: string;
}
type TabOption = {
  label: string;
  value: FileTab;
};

function getLanguageExtension(tab: FileTab) {
  switch (tab) {
    case "html":
      return html();
    case "css":
      return css();
    case "js":
      return javascript();
  }
}
const TABS: TabOption[] = [
  { label: "index.html", value: "html" },
  { label: "style.css", value: "css" },
  { label: "main.js", value: "js" },
];
function buildSrcDoc(files: StarterFiles): string {
  const userCode = `
  <style>${files.css}</style>
  ${files.html}
  <script> ${files.js} </script>
  `;
  const interceptorScript = `
  <script>
  (function(){
    const _log = console.log;
    const _error = console.error;
    console.log = function(...args){
      const message = args.map(a =>(
        typeof a ===  "object" ? JSON.stringify(a) : String(a))
      ).join(' ');

      window.parent.postMessage({type: "CONSOLE_LOG",level:'info', log : message }, '*');

      _log.apply(console, args);
    };

    console.error = function(...args){
      const message = args.map(a =>( typeof a === 'object' ? JSON.stringify(a) : String(a))).join(" ");

      window.parent.postMessage({type: 'CONSOLE_LOG', level: "error", log: message}, "*");

      _error.apply(console, args);
    }
    window.onerror = function(msg, url, line){
      window.parent.postMessage({type:"CONSOLE_LOG", level:"error", log: msg + "(Line " + line + " )"}, "*")
    };
  })();
  </script>
  `;
  return interceptorScript + userCode;
}

export function Sandbox({ initialFiles, defaultTab }: SandboxProps) {
  const [activeTab, setActiveTab] = useState<FileTab>(defaultTab);
  const [srcDoc, setSrcDoc] = useState<string>(() => buildSrcDoc(initialFiles));
  const [runCount, setRunCount] = useState(0);
  const [logs, setLogs] = useState<ConsoleLog[]>([]);
  const editorContainerRef = useRef<HTMLDivElement | null>(null);
  const editorViewRef = useRef<EditorView | null>(null);
  const languageConfRef = useRef(new Compartment());
  const filesRef = useRef<StarterFiles>({ ...initialFiles });
  const logIdRef = useRef(0);

  useEffect(() => {
    if (!editorContainerRef.current) return;
    const view = new EditorView({
      doc: filesRef.current[defaultTab],
      extensions: [
        basicSetup,
        languageConfRef.current.of(getLanguageExtension(defaultTab)),
        oneDark,
      ],
      parent: editorContainerRef.current,
    });
    editorViewRef.current = view;

    return () => {
      view.destroy();
      editorViewRef.current = null;
    };
  }, [defaultTab]);

  //window use effect
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (!event.data || event.data.type !== "CONSOLE_LOG") return;
      const newLog: ConsoleLog = {
        id: ++logIdRef.current,
        level: event.data.level === "error" ? "error" : "info",
        message: String(event.data.log),
      };
      setLogs((prevLogs) => [...prevLogs, newLog]);
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);
  //No. 6 :Tab switching Handler
  function handleTabChange(nextTab: FileTab) {
    if (nextTab === activeTab) return;
    const view = editorViewRef.current;
    if (!view) return;
    filesRef.current[activeTab] = view.state.doc.toString();
    view.dispatch({
      changes: {
        from: 0,
        to: view.state.doc.length,
        insert: filesRef.current[nextTab],
      },
      effects: languageConfRef.current.reconfigure(
        getLanguageExtension(nextTab)
      ),
    });
    setActiveTab(nextTab);
  }
  //the handle Run button
  function handleRunCode() {
    const view = editorViewRef.current;
    if (!view) return;
    filesRef.current[activeTab] = view.state.doc.toString();
    setLogs([]);
    setSrcDoc(buildSrcDoc(filesRef.current));
    setRunCount((c) => c + 1);
  }
  return (
    <>
      <div className="sandbox-header">
        <div className="window-controls">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>
        <div className="sandbox-tabs">
          {TABS.map((sandboxTab) => (
            <button
              type="button"
              className={
                sandboxTab.value === activeTab ? "btn-tab active" : "btn-tab"
              }
              key={sandboxTab.value}
              onClick={() => handleTabChange(sandboxTab.value)}
            >
              {sandboxTab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn-run"
          id="run-btn"
          onClick={handleRunCode}
        >
          &#9654; Run
        </button>
      </div>
      <div className="sandbox-body">
        <div ref={editorContainerRef} id="editor-container"></div>
        <div className="sandbox-preview">
          <iframe
            id="preview-frame"
            title="CodeForge Live Preview"
            sandbox="allow-scripts"
            key={runCount}
            srcDoc={srcDoc}
          ></iframe>
        </div>
        <div className="sandbox-output">
          <span className="output-label">Console:</span>
          <div className="output-text" id="console-output">
            {logs.length === 0 ? (
              <div className="log-line"> &gt; Ready... </div>
            ) : (
              logs.map((log) => (
                <div
                  className={
                    log.level === "error" ? "log-line error" : "log-line"
                  }
                  key={log.id}
                >
                  {" "}
                  &gt; {log.message}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
