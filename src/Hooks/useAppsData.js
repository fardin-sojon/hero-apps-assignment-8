import axios from "axios"
import { useEffect, useState } from "react"

const useAppsData = ()=>{
    const [apps, setApps] = useState([])
    const [loading, setLoading] = useState(true)
    const [errer, setError] = useState(null)

    useEffect(()=>{
        setLoading(true)
        axios('../apps.json').then(data=>setApps(data.data))
        .catch(errer=>setError(errer))
        .finally(()=>setLoading(false))
    }, [])

    return {apps, loading, errer}
}

export default useAppsData