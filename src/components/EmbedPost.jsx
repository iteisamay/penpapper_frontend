import React, { useRef, useState, useCallback, useEffect } from 'react';
import PostRenderer from './PostRenderer'; // Import the new rendering component
import { MdDelete } from 'react-icons/md';

function EmbedPost({ id, data, onChange, removeBlock }) {
    const [embeddedHtml, setEmbeddedHtml] = useState(null);
    const [deleteiIcon, setDeleteiIcon] = useState(true)

    const inputRef = useRef();
    const handleGetEmbed = useCallback(() => {
        const rawInput = inputRef.current.value.trim();
        if (rawInput) {
            setEmbeddedHtml(rawInput);
            onChange(id, { embed: rawInput })
        } else {
            setEmbeddedHtml(null);
            onChange(id, {})
        }
    }, []);

    const handleReset = () => {
        setEmbeddedHtml(null);
        onChange(id, {})
        if (inputRef.current) {
            console.log("In current");
            inputRef.current.value = '';
        }
    }

    useEffect(() => {
        if (data.embed && data.embed != "") {
            const rawInput = data.embed.trim();
            if (rawInput) {
                setEmbeddedHtml(rawInput);
            }
        }
    }, [data?.embed]);

    return (
        <div className="p-4 max-w-2xl mx-auto relative">
            {!embeddedHtml ? (
                <div className='my-4'>
                    <div className='my-2'>
                        <label htmlFor="embed_link" className='text-xl font-semibold block'>
                            Paste Embed Code (Twitter or Instagram)
                        </label>
                    </div>
                    <div className='mb-8 flex flex-col sm:flex-row justify-start items-center sm:items-end gap-4'>
                        <div className='w-full'>
                            <textarea
                                className='w-full outline-none p-2 border border-gray-400 rounded focus:border-blue-500'
                                ref={inputRef}
                                id='embed_link'
                                rows="5"
                                placeholder="E.g., <blockquote class='twitter-tweet'>...</blockquote><script async src='...'></script>"
                            />
                        </div>
                        <div>
                            <button
                                type='button'
                                className='text-xl bg-blue-600 hover:bg-blue-700 transition duration-150 text-white px-6 py-2 rounded-lg shadow-md w-full sm:w-auto'
                                onClick={handleGetEmbed}
                            >
                                Get Embed
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='border border-gray-300 p-4 rounded-lg shadow-lg'>
                    <div className='flex justify-between items-center mb-4'>
                        <h3 className='text-2xl font-bold'>Embedded Post</h3>
                        <button
                            type='button'
                            className='text-md bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded'
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                    </div>
                </div>
            )}
            <PostRenderer htmlContent={embeddedHtml} />
            {deleteiIcon && <div className="absolute bottom-0 right-[-40px] cursor-pointer" onClick={(e) => removeBlock(id)}>
                <MdDelete size={25} />
            </div>}
        </div>
    );
}

export default EmbedPost;