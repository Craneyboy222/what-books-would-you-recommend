import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const getContentAsRaw = () => {
    return JSON.stringify(convertToRaw(editorState.getCurrentContent()));
  };

  return (
    <div className="border p-4 rounded-lg">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        plugins={[toolbarPlugin]}
        placeholder="Type your content here..."
      />
      <button className="mt-2 bg-blue-500 text-white p-2 rounded" onClick={() => console.log(getContentAsRaw())}>
        Log Content
      </button>
    </div>
  );
};

export default RichTextEditor;