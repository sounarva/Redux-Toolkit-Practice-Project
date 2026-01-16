import { useDispatch } from "react-redux"
import { removeFromCollection, removeToast } from "../Redux/Features/CollectionSlice"


const CollectionCard = ({ item }) => {

    const dispatch = useDispatch()
    function removeCollection(item){
        dispatch(removeFromCollection(item))
        dispatch(removeToast())
    }

    return (
        <div
            className='collectionCard relative w-80 h-80 rounded-2xl overflow-hidden'>
            {item.type === 'photo' && (
                <img className='w-full h-full object-cover' src={item.src} alt="" />
            )}
            {item.type === 'video' && (
                <video className='w-full h-full object-cover' src={item.src} autoPlay loop muted />
            )}
            {item.type === 'gif' && (
                <img className='w-full h-full object-cover' src={item.src} alt="" />
            )}
            <div className='collectionCard__info px-4 py-3 absolute bottom-0 left-0 right-0 flex items-center gap-5 justify-between'>
                <h3 className='text-sm capitalize font-bold line-clamp-2'>{item.title}</h3>
                <button
                    onClick={() => {
                        removeCollection(item)
                    }}
                    className='bg-red-600 text-white px-4 py-2 rounded-lg active:scale-95 transition-all duration-300 ease-in-out cursor-pointer'>Remove</button>
            </div>
        </div>
    )
}

export default CollectionCard