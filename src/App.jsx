import UserList from "./components/userList"
import UserDetails from "./components/userDetails"

function App(){
  return (
    <div style={{display:"flex", gap: 40}}>
        <UserList />
        <UserDetails />
    </div>
  )
}

export default App