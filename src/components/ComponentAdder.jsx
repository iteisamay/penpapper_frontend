import React, { useEffect, useState } from 'react'
import { IoAddCircleOutline } from "react-icons/io5";
import { BlockTypes } from '../Blocktypes';
import { BsTextParagraph } from "react-icons/bs";
import { FaRegImage } from "react-icons/fa6";
import { FaGripLines } from "react-icons/fa";
import { ImEmbed } from "react-icons/im";


function ComponentAdder({ segment, setBlock }) {
  const [toolView, setToolView] = useState(false)
  const toggleToolView = () => {
    setToolView(!toolView);
  }
  const addSegment = (itemNum, block) => {
    setBlock(prev => {
      const newBlock = [
        { id: itemNum + 1, type: BlockTypes.Separator },
        { id: itemNum + 2, type: block, data: {} },
        { id: itemNum + 3, type: BlockTypes.Separator }
      ];
      toggleToolView();
      const newBlocks = [];
      for (let i = 0; i < prev.length; i++) {
        if (i == itemNum) {
          newBlocks.push(...newBlock);
        }
        else if (i < itemNum) {
          newBlocks.push(prev[i]);
        }
        else {
          newBlocks.push({ ...prev[i], id: i + 3 })
        }
      }
      return newBlocks;
    });
  };
  return (
    <div className='relative'>
      {toolView &&
        <div className='absolute top-[-50px] z-20 bg-slate-600 flex w-full justify-start items-center'>
          <div className='mx-2 my-1' onClick={(e) => addSegment(segment, BlockTypes.SecondaryHeadline)}>
            <abbr title='Secondary Headline'><FaGripLines size={27} color='#fff' /></abbr>
          </div>
          <div className='mx-2 my-1' onClick={(e) => addSegment(segment, BlockTypes.Paragraph)}>
            <abbr title='Paragraph'><BsTextParagraph size={30} color='#fff' /></abbr>
          </div>
          <div className='mx-2 my-1' onClick={(e) => addSegment(segment, BlockTypes.Image)}>
            <abbr title='Image'><FaRegImage size={27} color='#fff' /></abbr>
          </div>
          <div className='mx-2 my-1' onClick={(e) => addSegment(segment, BlockTypes.EmbedPost)}>
            <abbr title='Embed'><ImEmbed size={27} color='#fff' /></abbr>
          </div>
        </div>}
      <div className='w-full bg-[#dedfe1] h-0.5 flex justify-center items-center cursor-pointer'>
        <div className='w-[30px] bg-[#f6f6f6]' onClick={(e) => toggleToolView()}>
          <IoAddCircleOutline size={30} />
        </div>
      </div>
    </div>
  )
}

export default ComponentAdder