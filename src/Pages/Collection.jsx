import { useDispatch, useSelector } from 'react-redux'
import Navbar from '../Components/Navbar'
import CollectionCard from '../Components/CollectionCard'
import { setOpenModal } from '../Redux/Features/CollectionSlice'
import ClearCollectionModal from '../Components/ClearCollectionModal'

const Collection = () => {
    const collection = useSelector((state) => state.collection.items)
    const dispatch = useDispatch()
    const openModal = useSelector((state) => state.collection.openModal)

    return (
        <div>
            <Navbar />
            <div className='collectionSec py-5 px-15'>
                {collection.length > 0 ? <div className="flex justify-between mb-6">
                    <h2 className="text-2xl tracking-wide font-bold">
                        Your Collection
                    </h2>
                    <button onClick={() => {
                        dispatch(setOpenModal(true))
                    }} className="active:scale-95 transition cursor-pointer bg-red-600 px-5 py-3 text-md font-semibold tracking-wider rounded">Clear Collection</button>
                </div> : <h2 className="text-2xl py-10 text-gray-300 text-center font-semibold tracking-wider italic absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    Collection is Empty
                </h2>}

                <div className='flex flex-wrap gap-10 justify-start'>
                    {collection.map((item) => (
                        <CollectionCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
            {openModal && <ClearCollectionModal />}
        </div>
    )
}

export default Collection