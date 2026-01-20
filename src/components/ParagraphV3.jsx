import React, { useRef, useEffect, useState } from "react";

function wrapSelectionReturnNode(tag, attrs = {}) {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;

    const range = sel.getRangeAt(0);

    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));

    const extracted = range.extractContents();
    el.appendChild(extracted);

    range.insertNode(el);
    el.normalize();

    return el;
}

function placeCaretAfter(node) {
    if (!node) return;
    const sel = window.getSelection();
    const range = document.createRange();
    range.setStartAfter(node);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
}

function ParagraphV3({ id, data, onChange }) {
    const editorRef = useRef(null);
    const isTypingRef = useRef(false);
    const [linkFound, setLinkFound] = useState(null);
    const [toolbar, setToolbar] = useState({
        visible: false,
        x: 0,
        y: 0,
    });

    const update = () => {
        const html = editorRef.current.innerHTML;
        onChange(id, { text: html });
    };

    const resize = () => {
        const el = editorRef.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
    };

    const handleInput = () => {
        isTypingRef.current = true;
        update();
        resize();
        setTimeout(() => (isTypingRef.current = false), 0);
    };

    const handleSelection = () => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
            setToolbar((t) => ({ ...t, visible: false }));
            return;
        }

        // ⭐ Detect if selection is inside <a>
        let node = sel.anchorNode;
        let foundLink = null;

        while (node && node !== editorRef.current) {
            if (node.nodeType === 1 && node.tagName === "A") {
                foundLink = node;
                break;
            }
            node = node.parentNode;
        }

        if (foundLink) {
            console.log("User selected inside a LINK:", foundLink.href);
            setLinkFound(foundLink.href);
            // Example: show link edit toolbar instead of default
            // setLinkTools({ visible: true, anchorNode: foundLink, ... });

        }

        console.log(sel);

        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.x === 0 && rect.y === 0)) {
            setToolbar((t) => ({ ...t, visible: false }));
            return;
        }

        setToolbar({
            visible: true,
            x: rect.left + rect.width / 2,
            y: rect.top - 50,
        });
    };


    useEffect(() => {
        if (!isTypingRef.current && editorRef.current) {
            editorRef.current.innerHTML = data?.text || "";
            resize();
        }
    }, [data?.text]);

    const doWrapAndKeepCaret = (tag, attrs = {}) => {
        isTypingRef.current = true;

        const node = wrapSelectionReturnNode(tag, attrs);

        placeCaretAfter(node);

        update();

        setTimeout(() => {
            isTypingRef.current = false;
        }, 0);

        setToolbar((t) => ({ ...t, visible: false }));
    };


    

    // inside handleSelection
    const linkNode = findParentTag(sel.anchorNode, "a");
    if (linkNode) {
        console.log("Selection inside link:", linkNode.href);
        // you can show Edit Link UI
    }



    const doBold = () => doWrapAndKeepCaret("strong");
    const doItalic = () => doWrapAndKeepCaret("em");
    const doUnderline = () => doWrapAndKeepCaret("u");
    const doLink = () => {
        const url = prompt("Enter URL");
        if (!url) return;
        doWrapAndKeepCaret("a", { href: url, target: "_blank", rel: "noopener" });
    };
    const doEditLink = () => {

    }

    return (
        <div className="relative">
            {/* Floating toolbar */}
            {toolbar.visible && (
                <div
                    className="fixed z-50 flex space-x-2 bg-black text-white text-sm px-3 py-2 rounded-lg shadow-lg"
                    style={{
                        top: toolbar.y,
                        left: toolbar.x,
                        transform: "translate(-50%, -100%)",
                    }}
                >
                    {/* prevent mouseDown from blurring selection */}
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doBold}>
                        <b>B</b>
                    </button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doItalic}>
                        <i>I</i>
                    </button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doUnderline}>
                        <u>U</u>
                    </button>
                    {linkFound ? <div> <button onMouseDown={(e) => e.preventDefault()} onClick={doEditLink}>edit</button><button onMouseDown={(e) => e.preventDefault()}>remove</button></div> : <button onMouseDown={(e) => e.preventDefault()} onClick={doLink}>
                        🔗
                    </button>}

                </div>
            )}

            {/* Editor */}
            <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={handleInput}
                onMouseUp={handleSelection}
                onKeyUp={handleSelection}
                className="
          w-full border-l-2 border-black outline-none text-lg px-2 py-2
          overflow-hidden bg-transparent text-[#333] whitespace-pre-wrap min-h-[40px] editor
        "
            />
        </div>
    );
}

export default ParagraphV3;
