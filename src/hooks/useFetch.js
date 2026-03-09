import { useEffect, useState } from "react";

export function useFetch(fetchFunction, dependencies = []){
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        // Création du contrôleur d'annulation
        const controller = new AbortController()

        // Reset les états au debut de l'appel
        setLoading(null)
        setError(null)

        const fetchData = async () => {
            try {
                // On passe le signal à la fonction de service
                const result = await fetchFunction(controller.signal)
                setData(result)
            } catch (err) {
                // On ignore l'erreur si c'est une annulation volontaire
                if(err.name !== "AbortError"){
                    setError(err)
                }
            } finally {
                // On arrête le loading que si ce n'est pas annulé
                if(!controller.signal.aborted){
                    setLoading(false)
                }
            }
        }

        fetchData()

        // Cleanup function : Annule la requête si le composant meurt
        // Ou si les dépendances changent
        return () => { controller.abort() }
    }, dependencies) // /useEffect

    return { data, loading, error }
}