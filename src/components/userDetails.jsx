import { useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import { api } from "../services/api";
import { useUserStore } from "../store/useUserStore";

function UserDetails(){
    const selectedUserId = useUserStore((state) => state.selectedUserId)
    const usersCache = useUserStore((state) => state.usersCache)
    const postsCache = useUserStore((state) => state.postsCache)
    const cachePosts = useUserStore((state) => state.cachePosts)

    const cachedUser = selectedUserId ? usersCache[selectedUserId] : null
    const cachedPosts = selectedUserId ? postsCache[selectedUserId] : null

    const { data: posts, loading, error } = useFetch(
        (signal) => cachedPosts ? Promise.resolve(cachedPosts) : api.getPostsByUser(selectedUserId, signal),
        [selectedUserId, cachedPosts]
    )

    useEffect(() => {
        if(posts && selectedUserId && !cachedPosts){
            cachePosts(selectedUserId, posts)
        }
    }, [posts, selectedUserId, cachedPosts, cachePosts])

    if(!selectedUserId) return <div>Sélectionnez un utilisateur</div>
    if (loading) return <div>Chargement des détails</div>
    if (error) return <div>Erreur de chargement de données</div>

    return (
        <div style={{ padding: 20, border: '1px solid #ccc'}}>
            <h2>{cachedUser?.name}</h2>
            <p>Email: {cachedUser?.email}</p>
            <hr />
            <h3>Posts :</h3>
            <ul>
                {posts?.map((post) => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    )
}

export default UserDetails