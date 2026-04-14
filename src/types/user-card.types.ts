import type { User } from './user.types'

export type UserCardProps = {
    user: User
    onShowInfo: (name: string) => void
    color?: string
}