import React, { useState } from 'react'
import { BlockTypes } from '../../Blocktypes';
import { BlockComponents } from '../../BLockcomponents';
import Story from '../../utils/TestStory'
import { data } from 'react-router-dom';
import StoryTopMenu from '../../components/StoryTopMenu';
import StoryDesc from '../../components/StoryDesc';
import Toast from '../../components/Toast';

function StoryEdit() {
    const [openDescPanel, setOpenDescPanel] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: '' });
    const [blocks, setBlocks] = useState([
        { id: 1, type: BlockTypes.Headline, data: {} },
        { id: 2, type: BlockTypes.Subheadline, data: {} },
        { id: 3, type: BlockTypes.Summary, data: {} },
        { id: 4, type: BlockTypes.Image, data: {} },
        { id: 5, type: BlockTypes.Separator, data: {} },
        { id: 6, type: BlockTypes.Paragraph, data: {} },
        { id: 7, type: BlockTypes.Separator, data: {} },
    ]);

    // Draft ID state to prevent duplicates
    const [draftId, setDraftId] = useState(null);

    // Lifted state from StoryDesc
    const [storyMetadata, setStoryMetadata] = useState({
        section: ["North", "West"],
        subSection: [],
        slug: "",
        metaDesc: "",
        keywords: "",
        pushDesc: "",
        socialDesc: "",
        socialImage: ""
    });

    const handleMetadataChange = (field, value) => {
        setStoryMetadata(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        // Validation Logic
        const headline = blocks.find(b => b.type === BlockTypes.Headline)?.data?.text || "";
        const summary = blocks.find(b => b.type === BlockTypes.Summary)?.data?.text || "";
        const image = blocks.find(b => b.type === BlockTypes.Image)?.data?.url || "";
        const paragraphs = blocks.filter(b => b.type === BlockTypes.Paragraph);
        const hasValidParagraph = paragraphs.some(p => p.data?.text?.trim().length > 0);

        if (headline.trim().split(/\s+/).length < 1 || headline.trim() === "") {
            setToast({ show: true, message: "Missing Headline! Please add a headline.", type: "error" });
            return;
        }

        if (summary.trim().split(/\s+/).length < 1 || summary.trim() === "") {
            setToast({ show: true, message: "Missing Summary! Please add a summary.", type: "error" });
            return;
        }

        if (!image) {
            setToast({ show: true, message: "Missing Hero Image! Please add an image.", type: "error" });
            return;
        }

        if (!hasValidParagraph) {
            setToast({ show: true, message: "Missing Content! Please add at least one paragraph.", type: "error" });
            return;
        }

        if (storyMetadata.section.length !== 1) {
            setToast({ show: true, message: "Section Missing! Please select exactly one section.", type: "error" });
            return;
        }

        if (storyMetadata.subSection.length !== 1) {
            setToast({ show: true, message: "Subsection Missing! Please select exactly one subsection.", type: "error" });
            return;
        }

        if (!storyMetadata.metaDesc || storyMetadata.metaDesc.trim() === "") {
            setToast({ show: true, message: "Meta Description Missing! Please add a meta description.", type: "error" });
            return;
        }

        if (!storyMetadata.keywords || storyMetadata.keywords.trim() === "") {
            setToast({ show: true, message: "Keywords Missing! Please add at least one keyword.", type: "error" });
            return;
        }

        const payload = {
            content: getOutput(),
            metadata: storyMetadata
        };
        console.log("Submitting Story Payload:", payload);
        setToast({ show: true, message: "Story Submitted Successfully!", type: "success" });
    };

    const handleSaveDraft = () => {
        const payload = {
            content: getOutput(),
            metadata: storyMetadata,
            status: "DRAFT",
            draftId: draftId // Send current draftId (null if new)
        };
        console.log("Saving Draft Payload:", payload);

        // Simulate Backend Response
        if (!draftId) {
            // If it's a first-time save, simulate getting an ID back
            const newDraftId = "draft_" + new Date().getTime();
            setDraftId(newDraftId);
            console.log("Generated new Draft ID from Backend (Simulated):", newDraftId);
        } else {
            console.log("Updated existing Draft ID:", draftId);
        }
        setToast({ show: true, message: "Draft Saved Successfully!", type: "success" });
    };

    const toggleStoryDescPanel = () => {
        setOpenDescPanel(!openDescPanel);
    }
    const removeBlock = (id) => {
        setBlocks(prev => {
            if (prev.length <= 7) return prev;
            const index = prev.findIndex(b => b.id === id);
            if (index === -1) return prev;
            let newBlocks = [...prev];
            if (index > 0 && newBlocks[index - 1].type === BlockTypes.Separator) {
                newBlocks.splice(index - 1, 1);
                newBlocks.splice(index - 1, 1);
            }
            else if (
                index < newBlocks.length - 1 &&
                newBlocks[index + 1].type === BlockTypes.Separator
            ) {
                newBlocks.splice(index, 2);
            }
            else {
                newBlocks.splice(index, 1);
            }
            return newBlocks.map((block, i) => ({
                ...block,
                id: i + 1
            }));
        });
    };


    // const [blocks, setBlocks] = useState(Story);
    const handleChange = (id, newData) => {
        setBlocks(prev =>
            prev.map(block =>
                block.id === id
                    ? { ...block, data: newData, id }
                    : block
            )
        );
    };


    const getOutput = () => {
        return blocks.map(block => ({
            id: block.id,
            type: block.type,
            data: block.data,
        }));
    };
    return (
        <div id='main-back' className='w-full h-screen bg-slate-100'>
            <StoryTopMenu
                toggleStoryDescPanel={toggleStoryDescPanel}
                onSubmit={handleSubmit}
                onSaveDraft={handleSaveDraft}
            />
            <div className='w-1/2 pt-20 mx-auto'>
                {blocks.map((block, i) => {
                    const Component = BlockComponents[block.type];
                    return (
                        <Component
                            key={i}
                            id={block.id}
                            data={block.data}
                            onChange={handleChange}
                            segment={i}
                            setBlock={setBlocks}
                            removeBlock={removeBlock}
                        />
                    );
                })}
            </div>
            <StoryDesc
                openDescPanel={openDescPanel}
                toggleStoryDescPanel={toggleStoryDescPanel}
                storyHeadline={blocks.find(b => b.type === BlockTypes.Headline)?.data?.text || ""}
                heroImage={blocks.find(b => b.type === BlockTypes.Image)?.data?.url || ""}
                storyMetadata={storyMetadata}
                onMetadataChange={handleMetadataChange}
            />
            {toast.show && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ ...toast, show: false })}
                />
            )}
        </div>

    );
}

export default StoryEdit