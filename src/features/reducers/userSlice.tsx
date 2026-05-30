import {createSlice,createAsyncThunk,createEntityAdapter, createSelector} from "@reduxjs/toolkit"
import { apiSlice } from "../../api/apiSlice"
import type { RootState } from "../store"
import type {IUser} from "../../types/IBlog"

export const userAdaptor= createEntityAdapter<IUser>()
export const userInitialState = userAdaptor.getInitialState()


const usersResult = apiSlice.endpoints.getUsers.select(undefined)
const selectUsersData = createSelector(
    usersResult,
    (usersResult) => usersResult.data ?? userInitialState 
);

const userSlice = createSlice({
    name:"user",
    initialState:[],
    reducers:{}
})


export const {
    selectAll: selectAllUsers,
    selectById: selectUserById,
    selectIds: selectUserIds
} = userAdaptor.getSelectors((state:RootState) => selectUsersData(state));

export default userSlice.reducer