import { useDispatch } from 'react-redux'
import { addToast, addToCollection } from '../Redux/Features/CollectionSlice'

const ResultCard = ({ item }) => {
    const dispatch = useDispatch()

    function addCollection(items){
        dispatch(addToCollection(items))
        dispatch(addToast())
    }

    return (
        <div
            className='resultCard relative w-80 h-80 rounded-2xl overflow-hidden'>
            {item.type === 'photo' && (
                <img className='w-full h-full object-cover' src={item.src} alt="" />
            )}
            {item.type === 'video' && (
                <video className='w-full h-full object-cover' src={item.src} autoPlay loop muted />
            )}
            {item.type === 'gif' && (
                <img className='w-full h-full object-cover' src={item.src} alt="" />
            )}
            <div className='resultCard__info px-4 py-3 absolute bottom-0 left-0 right-0 flex items-center gap-5 justify-between'>
                <h3 className='text-sm capitalize font-bold line-clamp-2'>{item.title}</h3>
                <button
                onClick={()=>{
                    addCollection(item)
                }}
                 className='bg-blue-600 text-white px-4 py-2 rounded-lg active:scale-95 transition-all duration-300 ease-in-out cursor-pointer'>Save</button>
            </div>
        </div>
    )
}

export default ResultCard