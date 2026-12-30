import { runs } from '../data/runs'
import { courts } from '../data/courts'
import RunCard from '../components/RunCard'

function Home() {
    return(
        <>
            <h1>Money Shot Home</h1>

            {runs.map(run => {
                const court = courts.find(
                    court => court.id === run.courtId
                )

                return <RunCard key={run.id} run={run} court={court}/>
                })}
        </>
    )
}

export default Home