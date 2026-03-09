import React from "react"

const UserItem = React.memo(function UserItem({user, onSelect, isSelected}) {
    return (
        <div
            onClick={() => onSelect(user.id)}
            style={{
                cursor:"pointer",
                marginBottom: 8,
                fontWeight: isSelected ? "bold" : "normal"
            }}>
            {user.name}
        </div>
    )
})

export default UserItem