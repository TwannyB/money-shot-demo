import { players } from '../data/players'
import { courts } from '../data/courts'

function Profile() {
    const player = players[0]
    const homeCourt = courts.find(
        court => court.id === player.homeCourtId
    )

    return (
        <>
            <h1>{player.username}</h1>
            <p>Home Court: {homeCourt?.name}</p>
        </>
    )
}

export default Profile