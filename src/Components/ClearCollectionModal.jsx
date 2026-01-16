import { useDispatch } from 'react-redux'
import { clearCollection, setOpenModal } from '../Redux/Features/CollectionSlice'

const ClearCollectionModal = () => {
    const dispatch = useDispatch()

    function clearAll() {
        dispatch(clearCollection())
        dispatch(setOpenModal(false))
    }

    return (
        <div className='collectionModal fixed z-20 top-0 left-0 right-0 bottom-0 bg-black/90 flex items-center justify-center'>
            <div className='collectionModal__card bg-gray-500/50 px-10 py-6 rounded-xl shadow-lg'>
                <h2 className='text-2xl font-bold mb-4 tracking-wide'>Clear Collection</h2>
                <p className='mb-4 tracking-wider text-lg'>Are you sure you want to clear your collection?</p>
                <div className='collectionModal__buttons flex justify-end gap-5 mt-8'>
                    <button
                        onClick={() => {
                            dispatch(setOpenModal(false))
                        }}
                        className='bg-gray-200 text-black px-4 py-2 rounded-lg active:scale-95 transition-all duration-300 ease-in-out cursor-pointer text-lg tracking-wider'>Cancel</button>
                    <button
                        onClick={() => {
                            clearAll()
                        }}
                        className='bg-red-500 text-white px-4 py-2 rounded-lg active:scale-95 transition-all duration-300 ease-in-out cursor-pointer text-lg tracking-wider'>Clear</button>
                </div>
            </div>
        </div>
    )
}

export default ClearCollectionModal