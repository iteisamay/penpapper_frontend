import React, { useEffect, useRef } from 'react';
const PostRenderer = ({ htmlContent }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;
        containerRef.current.innerHTML = ''; 
        if (htmlContent) {
            containerRef.current.innerHTML = htmlContent;
        }

        if (window.twttr && window.twttr.widgets) {
            window.twttr.widgets.load(containerRef.current);
        }

        if (window.instgrm && window.instgrm.Embeds) {
            window.instgrm.Embeds.process();
        }
        return () => {
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
        };

    }, [htmlContent]);

    return (
        <div 
            ref={containerRef} 
            className="embedded-post-container flex justify-center" 
        />
    );
};

export default PostRenderer;