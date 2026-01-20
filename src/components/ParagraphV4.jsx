import React, { useRef, useEffect, useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
function wrapSelectionReturnNode(tag, attrs = {}, savedRange) {
    let sel = window.getSelection();
    // Restore only if collapsed AND savedRange exists
    console.log(sel);
    if (sel && sel.isCollapsed && savedRange.current) {
        sel.removeAllRanges();
        sel.addRange(savedRange.current);
    }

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

function unwrapNode(node) {
    if (!node || !node.parentNode) return;

    const parent = node.parentNode;
    const next = node.nextSibling;

    while (node.firstChild) {
        parent.insertBefore(node.firstChild, node);
    }

    parent.removeChild(node);

    // Put caret properly after unwrapped content
    placeCaretAfter(next || parent);
}


function ParagraphV4({ id, data, onChange,removeBlock }) {
    const editorRef = useRef(null);
    const isTypingRef = useRef(false);
    const savedRangeRef = useRef(null);
    const [toolbar, setToolbar] = useState({ visible: false, x: 0, y: 0 });
    const [linkTools, setLinkTools] = useState({ visible: false, node: null });
    const [showLinkInput, setShowLinkInput] = useState(false);
    const [linkInputValue, setLinkInputValue] = useState("");
    const [linkInputPos, setLinkInputPos] = useState({ x: 0, y: 0 });
    const [deleteiIcon, setDeleteiIcon] = useState(true)
    const update = () => {
        onChange(id, { text: editorRef.current.innerHTML });
    };

    const resize = () => {
        const el = editorRef.current;
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
    };

    const handleSelection = () => {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
            savedRangeRef.current = sel.getRangeAt(0).cloneRange();
        }
        if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
            setToolbar({ ...toolbar, visible: false });
            setLinkTools({ visible: false, node: null });
            return;
        }

        let node = sel.anchorNode;
        let linkNode = null;

        while (node && node !== editorRef.current) {
            if (node.nodeType === 1 && node.tagName === "A") {
                linkNode = node;
                break;
            }
            node = node.parentNode;
        }

        if (linkNode) {
            const rect = linkNode.getBoundingClientRect();
            setLinkTools({
                visible: true,
                node: linkNode,
                x: rect.left + rect.width / 2,
                y: rect.top - 40,
            });
            return;
        } else {
            setLinkTools({ visible: false, node: null });
        }
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        setToolbar({
            visible: true,
            x: rect.left + rect.width / 2,
            y: rect.top - 50,
        });
    };

    useEffect(() => {
        if(id===6){
            setDeleteiIcon(false);
        }
        if (!isTypingRef.current && editorRef.current) {
            editorRef.current.innerHTML = data?.text || "";
            resize();
        }
    }, [data?.text]);

    const toggleTag = (tag) => {
        const sel = window.getSelection();
        console.log(sel);
        if (!sel.rangeCount) return;

        const selectedRange = sel.getRangeAt(0);
        const common = selectedRange.commonAncestorContainer;

        let targetNode = sel.anchorNode;

        while (targetNode && targetNode !== editorRef.current) {
            if (targetNode.nodeType === 1 && targetNode.tagName === tag.toUpperCase()) {
                unwrapNode(targetNode);
                update();
                return;
            }
            targetNode = targetNode.parentNode;
        }


        const wrapped = wrapSelectionReturnNode(tag, {}, savedRangeRef.current);
        placeCaretAfter(wrapped);
        update();
    };


    const doBold = () => toggleTag("strong");
    const doItalic = () => toggleTag("em");
    const doUnderline = () => toggleTag("u");

    const doInsertLink = () => {
        const sel = window.getSelection();
        if (!sel.rangeCount) return;
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        setLinkInputPos({
            x: rect.left + rect.width / 2,
            y: rect.top - 40
        });

        setShowLinkInput(true);
        console.log("123");
        setToolbar({ ...toolbar, visible: false });
    };


    const confirmInsertLink = () => {
        console.log(linkInputValue);
        if (!linkInputValue.trim()) {
            setShowLinkInput(false);
            return;
        }

        const a = wrapSelectionReturnNode("a", {
            href: linkInputValue,
            target: "_blank",
            rel: "noopener",
            class: "underline text-blue-500"
        },savedRangeRef);
        console.log(a);
        placeCaretAfter(a);
        update();

        setShowLinkInput(false);
        setLinkInputValue("");
    };

    const removeLink = () => {
        unwrapNode(linkTools.node);
        update();
        setLinkTools({ visible: false, node: null });
    };

    const editLink = () => {
        const rect = linkTools.node.getBoundingClientRect();

        setLinkInputPos({
            x: rect.left + rect.width / 2,
            y: rect.top - 40
        });

        setLinkInputValue(linkTools.node.href);
        setShowLinkInput(true);
        setLinkTools({ visible: false, node: null });
    };


    const confirmEditLink = () => {
        linkTools.node.setAttribute("href", linkInputValue);
        update();
        setShowLinkInput(false);
        setLinkTools({ visible: false, node: null });
    };

    return (
        <div className="relative">

            {/* ----------------------  
                Main Toolbar 
            -----------------------*/}
            {toolbar.visible && (
                <div
                    className="fixed z-50 flex space-x-3 bg-black text-white px-3 py-2 rounded-lg shadow-lg"
                    style={{ top: toolbar.y, left: toolbar.x, transform: "translate(-50%, -100%)" }}
                >
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doBold}><b>B</b></button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doItalic}><i>I</i></button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doUnderline}><u>U</u></button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={doInsertLink}>🔗</button>
                </div>
            )}

            {/* ----------------------  
                Link Tools (Edit / Remove)
            -----------------------*/}
            {linkTools.visible && (
                <div
                    className="fixed z-50 bg-black text-white px-3 py-2 rounded-lg flex space-x-2"
                    style={{ top: linkTools.y, left: linkTools.x, transform: "translate(-50%, -100%)" }}
                >
                    <button onMouseDown={(e) => e.preventDefault()} onClick={editLink}>Edit</button>
                    <button onMouseDown={(e) => e.preventDefault()} onClick={removeLink}>Remove</button>
                </div>
            )}
            {deleteiIcon && <div className="absolute bottom-0 right-[-40px] cursor-pointer" onClick={(e)=>removeBlock(id)}>
                    <MdDelete size={25}/>
                </div>}

            {/* ----------------------  
                Custom Link Input Box
            -----------------------*/}
            {showLinkInput && (
                <div
                    className="fixed z-50 bg-white border border-gray-400 rounded p-3 shadow-lg"
                    style={{
                        top: linkInputPos.y,
                        left: linkInputPos.x,
                        // transform: "translate(-50%, -110%)"
                    }}
                >
                    <input
                        className="border px-2 py-1 w-64"
                        placeholder="Enter URL…"
                        value={linkInputValue}
                        onChange={(e) => setLinkInputValue(e.target.value)}
                    />

                    <div className="flex space-x-3 mt-2">
                        <button
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={linkTools.node ? confirmEditLink : confirmInsertLink}
                            className="bg-blue-600 text-white px-3 py-1 rounded"
                        >
                            Save
                        </button>

                        <button
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setShowLinkInput(false)}
                            className="bg-gray-300 px-3 py-1 rounded"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}


            {/* ----------------------  
                Content Editable Area
            -----------------------*/}
            <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={() => { isTypingRef.current = true; update(); resize(); setTimeout(() => (isTypingRef.current = false), 0); }}
                onMouseUp={handleSelection}
                onKeyUp={handleSelection}
                className="w-full min-h-[200px] border-l-2 border-black outline-none text-[30px] px-2 py-2 bg-transparent text-[#333] whitespace-pre-wrap bg-[#dddde1] my-4"
            />
        </div>
        
    );
}

export default ParagraphV4;
