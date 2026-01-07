import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    user:[]
  },
  reducers: {
    register:(username,password)=>{
        users.filter((user)=>{
          user.includes(username)
        })
        users.filter((pass)=>{
          pass.includes(password)
        })

      addUser:(state,action)=>{
        state.username+=
}
    }
}})