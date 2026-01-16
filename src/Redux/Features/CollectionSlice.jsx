import { createSlice } from "@reduxjs/toolkit";
import { Slide, toast } from "react-toastify";

const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || [],
    openModal: false
}

export const collectionSlice = createSlice({
    name: "collection",
    initialState,
    reducers: {
        addToCollection: (state, action) => {
            let alreaddyExists = state.items.find(item => item.id == action.payload.id)

            if (!alreaddyExists) {
                state.items.push(action.payload)
                localStorage.setItem('collection', JSON.stringify(state.items))
            }
        },

        removeFromCollection: (state, action) => {
            state.items = state.items.filter(item => item.id != action.payload.id)
            localStorage.setItem('collection', JSON.stringify(state.items))
        },

        clearCollection: (state) => {
            state.items = []
            localStorage.removeItem('collection')
        },

        setOpenModal: (state, action) => {
            state.openModal = action.payload
        },

        addToast: () => {
            toast.success('Added to Collection ✅', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Slide,
            });
        },

        removeToast: () => {
            toast.error('Removed from Collection ❌', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Slide,
            });
        }
    },
});

export const {
    addToCollection,
    removeFromCollection,
    clearCollection,
    addToast,
    removeToast,
    setOpenModal
} = collectionSlice.actions;

export default collectionSlice.reducer;