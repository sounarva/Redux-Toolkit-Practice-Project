import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../Redux/Features/SearchSlice'

const Tabs = () => {

    const tabs = ['photos' , 'videos' , 'gif']

    const activeTab = useSelector((state)=>state.search.activeTab)
    const dispatch = useDispatch()
    

  return (
    <div className='flex gap-5 justify-center py-10 px-10'>
        {tabs.map((tab , idx)=>{
            return (
                <h3 onClick={()=>dispatch(setActiveTab(tab))} key={idx} className={`uppercase font-bold hover:cursor-pointer ${activeTab === tab ? 'bg-white/40' : ''} px-5 py-2 rounded-full`}>{tab}</h3>
            )
        })}
    </div>
  )
}

export default Tabs