import React, { useRef, useEffect, useState } from "react";

function ParagraphV2({ id, data, onChange }) {
  const editorRef = useRef(null);
  const isTypingRef = useRef(false);

  const update = () => {
    const value = editorRef.current.innerHTML;
    onChange(id, { text: value });
  };

  const handleInput = () => {
    isTypingRef.current = true;
    update();
    resizeEditor();
    setTimeout(() => { isTypingRef.current = false; }, 0);
  };

  const resizeEditor = () => {
    const el = editorRef.current;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  };

  // ⛔ FIX: do NOT overwrite innerHTML while user is typing
  useEffect(() => {
    if (!isTypingRef.current) {
      editorRef.current.innerHTML = data.text || "";
      resizeEditor();
    }
  }, [data.text]);

  return (
    <div className="bg-[#f1f1f4] py-2 px-4 my-4 rounded">
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        className="
          w-full 
          border-l-2 border-black 
          outline-none 
          text-lg font-normal 
          px-2 py-2 
          overflow-hidden 
          bg-transparent 
          text-[#3a3636f6]
          whitespace-pre-wrap
          min-h-[40px]
        "
      />
    </div>
  );
}

export default ParagraphV2;
