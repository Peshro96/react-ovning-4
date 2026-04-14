import type { UserCardProps } from '../types/user-card.types'

// UserCard visar en enskild användare med namn, email, stad och en knapp
function UserCard({ user, onShowInfo, color = 'lightblue' }: UserCardProps) {
    // Kontrollera om användaren bor i en storstad
    const isBigCity = ['Stockholm', 'Göteborg', 'Malmö'].includes(user.city)

    return (
        <div style={{ 
            backgroundColor: color, 
            padding: '10px', 
            margin: '10px', 
            borderRadius: '5px' 
        }}>
            {/* Visa användarens namn */}
            <h2>{user.name}</h2>
            
            {/* Visa email */}
            <p>Email: {user.email}</p>
            
            {/* Visa stad */}
            <p>Stad: {user.city}</p>

            {/* Villkorlig rendering - visa bara om bor i storstad */}
            {isBigCity && <p style={{ color: 'red' }}>Bor i storstad!</p>}

            {/* Knapp som kör onShowInfo-funktionen med användarens namn */}
            <button onClick={() => onShowInfo(user.name)}>Visa info</button>
        </div>
    )
}

export default UserCard