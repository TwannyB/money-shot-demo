import { useParams } from 'react-router-dom'

function RunDetails() {
    const { id } = useParams()

    return <h1>Run Details: {id}</h1>

}

export default RunDetails