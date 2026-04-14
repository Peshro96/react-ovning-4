import type { User } from './user.types'

export type UserListProps = {
    users: User[]
    onShowInfo: (name: string) => void
    cardColor?: string
}