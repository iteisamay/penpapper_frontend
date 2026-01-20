import React, { useRef, useState } from 'react'
import { IoClose } from "react-icons/io5"
import SpecialLable from './SpecialLable'

function StoryDesc({ openDescPanel, toggleStoryDescPanel, storyHeadline = "", heroImage = "", storyMetadata, onMetadataChange }) {
  const inputRef = useRef(null)

  // Destructure metadata from props (with safe defaults if needed, though parent initializes them)
  const {
    section = [],
    subSection = [],
    slug = "",
    metaDesc = "",
    keywords = "",
    pushDesc = "",
    socialDesc = "", // Not explicitly used in UI anymore but kept in state
    socialImage = ""
  } = storyMetadata || {};

  const [sectionDataList] = useState([
    "Section1",
    "Section2",
    "Section3",
    "Section4"
  ])

  const [subSectionDataList] = useState([
    "SubSection1",
    "SubSection2",
    "SubSection3",
    "SubSection4"
  ])

  const subInputRef = useRef(null)

  const addSection = (value) => {
    const v = value.trim()
    if (!v) return
    // if (section.includes(v)) return // No longer needed for single select

    // Enforce single selection: Replace current array with new value
    onMetadataChange('section', [v])
    inputRef.current.value = ""
  }

  const handleInput = (e) => {
    const value = e.target.value

    if (sectionDataList.includes(value)) {
      addSection(value)
    }
  }
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSection(e.target.value)
    }
  }

  const addSubSection = (value) => {
    const v = value.trim()
    if (!v) return
    // if (subSection.includes(v)) return

    // Enforce single selection
    onMetadataChange('subSection', [v])
    subInputRef.current.value = ""
  }

  const handleSubInput = (e) => {
    const value = e.target.value
    if (subSectionDataList.includes(value)) {
      addSubSection(value)
    }
  }

  const handleSubKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSubSection(e.target.value)
    }
  }

  const deleteSection = (indx) => {
    onMetadataChange('section', section.filter((_, i) => i !== indx))
  }

  const deleteSubSection = (indx) => {
    onMetadataChange('subSection', subSection.filter((_, i) => i !== indx))
  }

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')        // Replace spaces with -
      .replace(/[^\w\-]+/g, '')    // Remove all non-word chars
      .replace(/\-\-+/g, '-')      // Replace multiple - with single -
  }

  React.useEffect(() => {
    const sec = section.length > 0 ? slugify(section[0]) : "section"
    const sub = subSection.length > 0 ? slugify(subSection[0]) : "subsection"
    const head = storyHeadline ? slugify(storyHeadline) : "headline"

    onMetadataChange('slug', `${sec}/${sub}/${head}`)
  }, [section, subSection, storyHeadline])

  return (
    <div
      className={`
        fixed top-0 right-0 h-full w-[480px] bg-[#ebe9e9] shadow-xl p-4 z-50
        transform transition-transform duration-300 ease-in-out overflow-y-auto pb-20
        ${openDescPanel ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <div className='flex justify-between'>
        <label className='text-lg uppercase font-semibold'>
          Story Details
        </label>
        <span
          className='text-lg cursor-pointer'
          onClick={toggleStoryDescPanel}
        >
          <IoClose size={30} />
        </span>
      </div>

      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Section</label>
        </div>

        <div className='w-[80%]'>
          <div className='w-[50%] h-auto flex flex-col gap-y-2 mb-2'>
            {section.map((ele, i) => (
              <SpecialLable
                key={i}
                lableText={ele}
                indx={i}
                deleteCB={deleteSection}
              />
            ))}
          </div>

          <input
            ref={inputRef}
            type="text"
            placeholder="Select Section..."
            list="section-list"
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            className="w-full p-2 outline-none border border-gray-300 rounded"
          />

          <datalist id="section-list">
            {sectionDataList.map((ele, i) => (
              <option key={i} value={ele} />
            ))}
          </datalist>
        </div>
      </div>

      {/* Subsection */}
      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Sub Section</label>
        </div>

        <div className='w-[80%]'>
          <div className='w-[50%] h-auto flex flex-col gap-y-2 mb-2'>
            {subSection.map((ele, i) => (
              <SpecialLable
                key={i}
                lableText={ele}
                indx={i}
                deleteCB={deleteSubSection}
              />
            ))}
          </div>

          <input
            ref={subInputRef}
            type="text"
            placeholder="Select Sub Section..."
            list="subsection-list"
            onInput={handleSubInput}
            onKeyDown={handleSubKeyDown}
            className="w-full p-2 outline-none border border-gray-300 rounded"
          />

          <datalist id="subsection-list">
            {subSectionDataList.map((ele, i) => (
              <option key={i} value={ele} />
            ))}
          </datalist>
        </div>
      </div>

      {/* Slug */}
      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Slug</label>
        </div>
        <div className='w-[90%] flex items-center gap-2'>
          <textarea
            rows={2}
            placeholder="unique-slug-url"
            value={slug}
            onChange={(e) => onMetadataChange('slug', e.target.value)}
            className="w-full p-2 outline-none border border-gray-300 rounded resize-none"
          />
          <button className='bg-blue-600 text-white px-3 py-2 rounded text-sm whitespace-nowrap'>
            Check Availability
          </button>
        </div>
      </div>

      {/* Meta Description */}
      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Meta Description</label>
        </div>
        <textarea
          rows={3}
          placeholder="Enter meta description for SEO..."
          value={metaDesc}
          onChange={(e) => onMetadataChange('metaDesc', e.target.value)}
          className="w-full p-2 outline-none border border-gray-300 rounded resize-none"
        />
      </div>

      {/* Keywords */}
      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Keywords</label>
        </div>
        <textarea
          rows={2}
          placeholder="Comma separated keywords..."
          value={keywords}
          onChange={(e) => onMetadataChange('keywords', e.target.value)}
          className="w-full p-2 outline-none border border-gray-300 rounded resize-none"
        />
      </div>

      {/* Push Notification & Social Media */}
      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Push & Social Description</label>
        </div>
        <textarea
          rows={3}
          placeholder="Description for push notifications and social media..."
          value={pushDesc}
          onChange={(e) => {
            onMetadataChange('pushDesc', e.target.value)
            onMetadataChange('socialDesc', e.target.value)
          }}
          className="w-full p-2 outline-none border border-gray-300 rounded resize-none"
        />
        <p className='text-xs text-gray-500 mt-1'>* Updates both Push and Social descriptions currently</p>
      </div>

      <div className='mt-4 p-2 border border-gray-600'>
        <div className='my-2'>
          <label className='text-lg font-semibold uppercase'>Social Media Image</label>
        </div>
        <input
          type="text"
          placeholder="Paste Image URL (defaults to Hero Image)..."
          value={socialImage}
          onChange={(e) => onMetadataChange('socialImage', e.target.value)}
          className="w-full p-2 outline-none border border-gray-300 rounded mb-2"
        />
        {/* Preview */}
        <div className="w-full h-40 bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300">
          {(socialImage || heroImage) ? (
            <img
              src={socialImage || heroImage}
              alt="Social Media Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-500 text-sm">No Image Available</span>
          )}
        </div>
        <p className='text-xs text-gray-500 mt-1'>
          {socialImage ? "Using Custom Image" : (heroImage ? "Using Hero Image (Default)" : "No Image Selected")}
        </p>
      </div>

    </div>
  )
}

export default StoryDesc
