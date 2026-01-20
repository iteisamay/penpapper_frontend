import { createSlice } from '@reduxjs/toolkit'

export const storySlice = createSlice({
  name: 'storySlice',
  initialState:{
    default_templet:[
            { id: 1, type: BlockTypes.Headline, data: {} },
            { id: 2, type: BlockTypes.Subheadline, data: {} },
            { id: 3, type: BlockTypes.Summary, data: {} },
            { id: 4, type: BlockTypes.Image, data: {} },
            { id: 5, type: BlockTypes.Separator, data: {} },
            { id: 6, type: BlockTypes.Paragraph, data: {} },
            { id: 7, type: BlockTypes.Separator, data: {} },
        ]
  },
  reducers: {
    updatePageRenders: (state,action) => {
      state.component =action.payload;
    }
  }
})

export const { updatePageRenders} = storySlice.actions

export default storySlice.reducer