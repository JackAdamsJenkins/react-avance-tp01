import { useCallback, useMemo, useState } from "react"
import { useFetch } from "../hooks/useFetch"
import { api } from "../services/api"
import { useUserStore } from "../store/useUserStore"
import UserItem from "./userItem"

function UserList(){
    const { data: users, loading, error } = useFetch((signal) => api.getUsers(signal), [])
    const selectedUserId = useUserStore((state) => state.selectedUserId)
    const setSelectedUserId = useUserStore((state) => state.setSelectedUserId)
    const cacheUser = useUserStore((state) => state.cacheUser)
    const [search, setSearch] = useState("")

    const filteredUsers = useMemo(() => {
        if (!users) return []
        return users.filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search])

    const handleSelect = useCallback((id) => {
        const user = users.find(u => u.id === id)
        if (user) cacheUser(user)
        setSelectedUserId(id)
    }, [users, cacheUser, setSelectedUserId])

    if (loading) return <div>Chargement en cours...</div>
    if (error) return <div>Erreur : {error.message}</div>

    return (
        <div>
            <h2>Users</h2>
            <input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                style={{ marginBottom: 20}}
            />

            {filteredUsers.map((user) => (
                <UserItem
                    key={user.id}
                    user={user}
                    isSelected={user.id === selectedUserId}
                    onSelect={handleSelect}
                />
            ))}
        </div>
    )
}

export default UserList