import UserList from './components/UserList'
import type { User } from './types/user.types'

function App() {
    // DATA - App håller all data som skickas ner via props
    const users: User[] = [
        { id: 1, name: 'Anna', email: 'anna@hotmail.com', city: 'Stockholm' },
        { id: 2, name: 'Bertil', email: 'bertil@hotmail.com', city: 'Uppsala' },
        { id: 3, name: 'Hassan', email: 'hassan@hotmail.com', city: 'Göteborg' },
    ]

    // FUNKTION - Denna funktion körs när man klickar "Visa info" knappen
    // Den skickas ner genom UserList till UserCard
    const handleShowInfo = (name: string): void => {
        alert(`Användare: ${name}`)
    }

    // RENDER - Visar rubrik och UserList-komponenten
    // UserList får users-arrayen och handleShowInfo-funktionen som props
    return (
        <div>
            <h1>Användarlista</h1>
            <UserList users={users} onShowInfo={handleShowInfo} cardColor="lightblue" />
        </div>
    )
}

export default App