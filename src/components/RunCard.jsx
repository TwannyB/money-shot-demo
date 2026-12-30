function RunCard({run, court}) {
    const availableSpots = run.capacity - run.participantIds.length;

    return (
        <div>
            <h2>{run.teamSize}v{run.teamSize}</h2>
            <p>Available spots: {availableSpots}</p>
            <p>Date and Time: {run.date} at {run.time}</p>
            <p>Skill Level: {run.skillLevel}</p>
            <p>Game Type: {run.gameType}</p>
            <p>Court Name: {court?.name}</p>
        </div>
    )

}

export default RunCard