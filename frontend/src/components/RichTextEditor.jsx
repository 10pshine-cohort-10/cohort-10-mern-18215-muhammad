import { useEffect, useRef } from 'react'
import { sanitizeRichText } from '../utils/richText'
import './RichTextEditor.css'

const toolbarItems = [
  { command: 'bold', label: 'Bold', text: 'B' },
  { command: 'italic', label: 'Italic', text: 'I' },
  { command: 'underline', label: 'Underline', text: 'U' },
  { command: 'insertUnorderedList', label: 'Bullet list', text: '• List' },
]

function RichTextEditor({ value, onChange, placeholder }) {
  const editorRef = useRef(null)

  useEffect(() => {
    if (editorRef.current) {
      const safeHtml = sanitizeRichText(value)
      if (editorRef.current.innerHTML !== safeHtml) {
        editorRef.current.innerHTML = safeHtml
      }
    }
  }, [value])

  function handleInput() {
    const editor = editorRef.current
    if (!editor) {
      return
    }

    const safeHtml = sanitizeRichText(editor.innerHTML)
    if (editor.innerHTML !== safeHtml) {
      editor.innerHTML = safeHtml
    }
    onChange(safeHtml)
  }

  function applyCommand(command) {
    const editor = editorRef.current
    if (!editor) {
      return
    }

    editor.focus()
    document.execCommand(command, false)
    handleInput()
  }

  return (
    <div className="rich-text-editor">
      <div className="rich-text-editor__toolbar" aria-label="Text formatting">
        {toolbarItems.map((item) => (
          <button
            aria-label={item.label}
            className={`rich-text-editor__tool rich-text-editor__tool--${item.command}`}
            key={item.command}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => applyCommand(item.command)}
            title={item.label}
            type="button"
          >
            {item.text}
          </button>
        ))}
      </div>
      <div
        aria-label="Note content"
        aria-multiline="true"
        className="rich-text-editor__content"
        contentEditable
        data-placeholder={placeholder}
        onInput={handleInput}
        ref={editorRef}
        role="textbox"
        suppressContentEditableWarning
      />
    </div>
  )
}

export default RichTextEditor
