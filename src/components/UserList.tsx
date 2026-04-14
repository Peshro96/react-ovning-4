import UserCard from './UserCard'
import type { UserListProps } from '../types/user-list.types'

// UserList loopar igenom users-arrayen och renderar en UserCard för varje
function UserList({ users, onShowInfo, cardColor = 'lightblue' }: UserListProps) {
    return (
        <div>
            {/* .map() går igenom varje user och returnerar en UserCard */}
            {users.map(user => (
                // key är viktigt - React använder det för att hålla koll på listan
                <UserCard 
                    key={user.id} 
                    user={user} 
                    onShowInfo={onShowInfo}
                    color={cardColor}
                />
            ))}
        </div>
    )
}

export default UserList