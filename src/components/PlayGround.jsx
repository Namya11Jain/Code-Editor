import './PlayGround.css';
import { useState, useRef, useEffect } from 'react';
import Output from './Output';
import DropDown from './DropDown';
import { LANGUAGE_CODE } from '../lang';
import Editor, { loader } from '@monaco-editor/react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import {
  FaBookmark,
  FaFolderOpen,
  FaTrash,
  FaTimes,
  FaUndo,
  FaCopy,
  FaCheck,
  FaExpand,
  FaCompress,
  FaAlignLeft,
  FaTerminal,
} from 'react-icons/fa';

// Smart multi-language code formatter
function formatCodeString(code) {
  if (!code || typeof code !== 'string') return code || '';
  const lines = code.split('\n');
  let indent = 0;
  const indentSize = 2;
  const formatted = [];

  for (let line of lines) {
    let trimmed = line.trim();
    if (!trimmed) {
      formatted.push('');
      continue;
    }

    // Decrement indent for closing structural elements
    if (trimmed.startsWith('}') || trimmed.startsWith(']') || trimmed.startsWith(')')) {
      indent = Math.max(0, indent - 1);
    }

    formatted.push(' '.repeat(indent * indentSize) + trimmed);

    // Calculate net opening/closing brackets
    const openBrackets = (trimmed.match(/[\{\[\(]/g) || []).length;
    const closeBrackets = (trimmed.match(/[\}\]\)]/g) || []).length;
    let net = openBrackets - closeBrackets;

    if (trimmed.endsWith(':') && !trimmed.startsWith('#')) {
      net = Math.max(net, 1);
    }

    if (net > 0) {
      indent += net;
    }
  }

  return formatted.join('\n');
}

function PlayGround({ initialLang = "java", boilerplateCode }) {
  const [language, setLanguage] = useState(initialLang);
  const [output, setOutput] = useState("");
  const [value, setValue] = useState(boilerplateCode || LANGUAGE_CODE[initialLang] || "");
  const [fontSize, setFontSize] = useState(15);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [stdinInput, setStdinInput] = useState("");
  const [showStdin, setShowStdin] = useState(false);

  const editorRef = useRef(null);
  const playgroundRef = useRef(null);

  const { token, user } = useAuth();

  // Dynamic Theme Observer
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Snippets modal states
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [snippetTitle, setSnippetTitle] = useState('');
  const [snippets, setSnippets] = useState([]);
  const [saveStatus, setSaveStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const handleClick = (lang) => {
    setLanguage(lang);
    const newCode = LANGUAGE_CODE[lang] || `// Write your ${lang} code here\n`;
    setValue(newCode);
    setOutput("");
    if (editorRef.current) {
      editorRef.current.setValue(newCode);
    }
  };

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleFormatCode = () => {
    const currentCode = editorRef.current ? editorRef.current.getValue() : value;
    const formatted = formatCodeString(currentCode);
    setValue(formatted);
    if (editorRef.current) {
      editorRef.current.setValue(formatted);
      try {
        editorRef.current.getAction('editor.action.formatDocument')?.run();
      } catch (e) {
        // Fallback to formatCodeString
      }
    }
  };

  const handleResetCode = () => {
    const defaultCode = LANGUAGE_CODE[language] || `// Write your ${language} code here\n`;
    setValue(defaultCode);
    setOutput("");
    if (editorRef.current) {
      editorRef.current.setValue(defaultCode);
    }
  };

  const handleCopyCode = () => {
    const currentCode = editorRef.current ? editorRef.current.getValue() : value;
    navigator.clipboard.writeText(currentCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playgroundRef.current?.requestFullscreen().catch((err) => console.error(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.error(err));
      setIsFullscreen(false);
    }
  };

  const fetchSnippets = async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${API_BASE_URL}/api/snippets`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSnippets(res.data.snippets || []);
    } catch (err) {
      console.error('Error fetching snippets:', err);
    }
  };

  const handleSaveSnippet = async (e) => {
    e.preventDefault();
    if (!token) return;
    const currentCode = editorRef.current ? editorRef.current.getValue() : value;
    if (!currentCode.trim()) return;

    setSaving(true);
    setSaveStatus({ type: '', text: '' });

    try {
      await axios.post(
        `${API_BASE_URL}/api/snippets`,
        {
          title: snippetTitle || `${language.toUpperCase()} Snippet`,
          code: currentCode,
          language,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSaveStatus({ type: 'success', text: 'Snippet saved to your account!' });
      setTimeout(() => {
        setIsSaveModalOpen(false);
        setSnippetTitle('');
        setSaveStatus({ type: '', text: '' });
      }, 1200);
      fetchSnippets();
    } catch (err) {
      setSaveStatus({ type: 'error', text: err.response?.data?.error || 'Failed to save snippet.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSnippet = async (id) => {
    if (!token) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/snippets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSnippets(snippets.filter((s) => s._id !== id));
    } catch (err) {
      console.error('Failed to delete snippet:', err);
    }
  };

  const handleLoadSnippet = (snippet) => {
    setLanguage(snippet.language || 'javascript');
    setValue(snippet.code);
    if (editorRef.current) {
      editorRef.current.setValue(snippet.code);
    }
    setIsListModalOpen(false);
  };

  useEffect(() => {
    loader.init().then((monaco) => {
      monaco.editor.defineTheme('leetDark', {
        base: 'vs-dark',
        inherit: true,
        rules: [
          { token: 'comment', foreground: '7f848e', fontStyle: 'italic' },
          { token: 'keyword', foreground: 'c678dd', fontStyle: 'bold' },
          { token: 'number', foreground: 'd19a66' },
          { token: 'string', foreground: '98c379' },
          { token: 'operator', foreground: '56b6c2' },
          { token: 'type', foreground: 'e5c07b' },
          { token: 'function', foreground: '61afef' },
        ],
        colors: {
          'editor.background': '#1e1e2f',
          'editor.foreground': '#abb2bf',
          'editorCursor.foreground': '#528bff',
          'editor.lineHighlightBackground': '#2c313c',
          'editorLineNumber.foreground': '#5c6370',
          'editor.selectionBackground': '#3e4451',
        },
      });
    });
  }, []);

  return (
    <div
      ref={playgroundRef}
      className="min-h-screen bg-white text-gray-900 dark:bg-[#0f1117] dark:text-gray-200 transition-colors duration-300 flex flex-col font-sans"
    >
      {/* Interactive IDE Header Toolbar */}
      <div className="border-b border-gray-200 dark:border-gray-800 px-4 py-2 bg-gray-50 dark:bg-[#161822] flex flex-wrap items-center justify-between gap-3">
        {/* Left: Language Dropdown */}
        <div className="flex items-center gap-3">
          <DropDown lang={language} handleClick={handleClick} />

          <div className="hidden sm:flex items-center gap-1 border border-gray-300 dark:border-gray-700 rounded-lg p-1 text-xs">
            <button
              onClick={() => setFontSize(Math.max(12, fontSize - 1))}
              className="px-2 py-0.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded font-bold"
              title="Decrease Font Size"
            >
              A-
            </button>
            <span className="px-1 text-gray-500 font-mono">{fontSize}px</span>
            <button
              onClick={() => setFontSize(Math.min(24, fontSize + 1))}
              className="px-2 py-0.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded font-bold"
              title="Increase Font Size"
            >
              A+
            </button>
          </div>
        </div>

        {/* Center/Right Actions */}
        <div className="flex items-center gap-2">
          {/* Format Code */}
          <button
            onClick={handleFormatCode}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow transition active:scale-95"
            title="Auto Format Document"
          >
            <FaAlignLeft /> Format
          </button>

          {/* Copy Code */}
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow transition active:scale-95"
            title="Copy Code"
          >
            {isCopied ? <FaCheck className="text-green-500" /> : <FaCopy />}
            {isCopied ? 'Copied' : 'Copy'}
          </button>

          {/* Reset Code */}
          <button
            onClick={handleResetCode}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow transition active:scale-95"
            title="Reset Boilerplate"
          >
            <FaUndo /> Reset
          </button>

          {/* Custom Stdin Toggle */}
          <button
            onClick={() => setShowStdin(!showStdin)}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg shadow transition ${
              showStdin
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200'
            }`}
            title="Toggle Custom Input (stdin)"
          >
            <FaTerminal /> Stdin
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow transition active:scale-95"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <FaCompress /> : <FaExpand />}
          </button>

          {/* Snippet Persistence */}
          {user && (
            <div className="flex items-center gap-2 border-l border-gray-300 dark:border-gray-700 pl-2">
              <button
                onClick={() => setIsSaveModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow transition active:scale-95"
              >
                <FaBookmark /> Save
              </button>
              <button
                onClick={() => {
                  fetchSnippets();
                  setIsListModalOpen(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow transition active:scale-95"
              >
                <FaFolderOpen /> My Snippets
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Optional Custom Input (stdin) Panel */}
      {showStdin && (
        <div className="bg-gray-100 dark:bg-[#181a26] border-b border-gray-200 dark:border-gray-800 p-3 font-mono text-xs">
          <label className="block text-gray-600 dark:text-gray-400 mb-1 font-bold">Standard Input (stdin):</label>
          <textarea
            rows={2}
            value={stdinInput}
            onChange={(e) => setStdinInput(e.target.value)}
            placeholder="Enter command line inputs or scanner lines here..."
            className="w-full p-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded text-gray-900 dark:text-gray-100 focus:outline-none focus:border-purple-500"
          />
        </div>
      )}

      {/* Main Split Grid */}
      <div className="flex flex-col md:flex-row flex-grow h-[calc(100vh-100px)] overflow-hidden">
        {/* Code Editor */}
        <div className="md:w-1/2 w-full h-1/2 md:h-full border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1e1e2f]">
          <Editor
            theme={isDark ? 'leetDark' : 'vs'}
            height="100%"
            language={language}
            value={value}
            onChange={(val) => setValue(val || '')}
            options={{
              fontSize: fontSize,
              lineHeight: fontSize * 1.5,
              minimap: { enabled: false },
              fontFamily: 'Fira Code, monospace',
              automaticLayout: true,
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              tabSize: 2,
              padding: { top: 10, bottom: 10 },
            }}
            onMount={handleEditorDidMount}
          />
        </div>

        {/* Output Console Panel */}
        <div className="md:w-1/2 w-full h-1/2 md:h-full p-4 overflow-auto bg-gray-50 dark:bg-[#141625]">
          <Output
            setoutput={setOutput}
            output={output}
            lang={language}
            editorRef={editorRef}
          />
        </div>
      </div>

      {/* Save Snippet Modal */}
      {isSaveModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full shadow-2xl border dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FaBookmark className="text-purple-600" /> Save Code Snippet
              </h3>
              <button onClick={() => setIsSaveModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <FaTimes />
              </button>
            </div>

            {saveStatus.text && (
              <div className={`mb-3 p-2 text-xs rounded ${saveStatus.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {saveStatus.text}
              </div>
            )}

            <form onSubmit={handleSaveSnippet} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Snippet Title
                </label>
                <input
                  type="text"
                  required
                  value={snippetTitle}
                  onChange={(e) => setSnippetTitle(e.target.value)}
                  placeholder="e.g., Binary Search Algorithm"
                  className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSaveModalOpen(false)}
                  className="px-4 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-1.5 text-xs bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded shadow disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Saved Snippets List Modal */}
      {isListModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-lg w-full max-h-[80vh] flex flex-col shadow-2xl border dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FaFolderOpen className="text-purple-600" /> My Saved Snippets
              </h3>
              <button onClick={() => setIsListModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <FaTimes />
              </button>
            </div>

            <div className="overflow-y-auto flex-grow space-y-3 pr-1">
              {snippets.length === 0 ? (
                <p className="text-sm text-center text-gray-500 dark:text-gray-400 py-8">
                  No saved snippets yet. Click "Save Snippet" to store your code!
                </p>
              ) : (
                snippets.map((snip) => (
                  <div
                    key={snip._id}
                    className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border dark:border-gray-700 flex items-center justify-between hover:border-purple-500 transition"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {snip.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300">
                          {snip.language}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(snip.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleLoadSnippet(snip)}
                        className="px-3 py-1 text-xs bg-purple-600 hover:bg-purple-700 text-white rounded font-medium transition"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleDeleteSnippet(snip._id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 transition"
                        title="Delete Snippet"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PlayGround;
