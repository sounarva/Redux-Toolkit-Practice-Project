import { useDispatch, useSelector } from "react-redux"
import { fetchGIF, fetchPhotos, fetchVideos } from "../Api/FetchData"
import { useEffect } from "react"
import { setError, setLoading, setResults } from "../Redux/Features/SearchSlice"
import ResultCard from "./ResultCard"

const ResultGrid = () => {

    const results = useSelector((state) => state.search.results)
    const query = useSelector((state) => state.search.query)
    const activeTab = useSelector((state) => state.search.activeTab)
    const loading = useSelector((state) => state.search.loading)
    const error = useSelector((state) => state.search.error)
    const dispatch = useDispatch()

    useEffect(() => {
        if (!query) return
        let data = []
        const getData = async () => {
            try {
                dispatch(setLoading())
                if (activeTab === 'photos') {
                    let response = await fetchPhotos(query)
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url: item.links.html
                    }))
                }

                if (activeTab === 'videos') {
                    let response = await fetchVideos(query)
                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user.name || 'video',
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        url: item.url
                    }))
                }

                if (activeTab === 'gif') {
                    let response = await fetchGIF(query)
                    console.log(response)
                    data = response.results.map((item) => ({
                        id: item.id,
                        title: item.title || 'GIF',
                        type: 'gif',
                        thumbnail: item.media_formats.tinygif.url,
                        src: item.media_formats.gif.url,
                        url: item.url
                    }))
                    console.log(data)
                }
                dispatch(setResults(data))
            } catch (error) {
                dispatch(setError(error.message))
            }
        }
        getData()
    }, [activeTab, query, dispatch])

    if (loading) {
        return <div className="loadingText text-center text-2xl mt-10">
            <h2 className="font-semibold tracking-wider absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white/50 italic">Loading...</h2>
        </div>
    }

    if (error) {
        return <div className="text-center text-2xl mt-10 text-red-500">Error: {error}</div>
    }

    if (results.length === 0) {
        return <div className="noResultsText text-center text-2xl mt-10">
            <h2 className="font-semibold tracking-wider absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white/50 italic">Nothing To Show</h2>
        </div>
    }


    return (
        <div className='w-full py-5 px-10 flex flex-wrap gap-10 justify-center'>
            {results.map((item) => (
                <ResultCard key={item.id} item={item} />
            ))}
        </div>
    )
}

export default ResultGrid