import { useEffect, useState } from 'react'
import axios from "axios"
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

const Feed = () => {
    const [posts, setPosts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [hasLoadError, setHasLoadError] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        const fetchPosts = async () => {
            try {
                const response = await axios.get("http://localhost:3000/posts", {
                    signal: controller.signal,
                })

                if (!Array.isArray(response.data.posts)) {
                    throw new Error("The posts response is invalid.")
                }

                setPosts(response.data.posts)
            } catch (error) {
                if (!axios.isCancel(error)) {
                    setHasLoadError(true)
                    toast.error("Unable to load posts. Please try again.")
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        fetchPosts()
        return () => controller.abort()
    }, [])

    return (
        <main className="feed-page">
            <header className="feed-header">
                <div>
                    <span className="feed-eyebrow">YOUR SPACE, YOUR STORIES</span>
                    <h1>Community feed</h1>
                    <p>Little moments, shared together.</p>
                </div>
                <Link className="feed-create-button" to="/create-post">
                    Create a post
                </Link>
            </header>

            {isLoading ? (
                <p className="feed-message" role="status">Loading posts...</p>
            ) : hasLoadError ? (
                <section className="feed-empty-state" role="alert">
                    <h2>We could not load the feed</h2>
                    <p>Please check your connection and refresh the page.</p>
                </section>
            ) : posts.length > 0 ? (
                <section className="feed-grid" aria-label="Recent posts">
                    {posts.map((post) => (
                        <article key={post._id} className="feed-post-card">
                            <img
                                className="feed-post-image"
                                src={post.image}
                                alt={post.caption || "Shared post"}
                                loading="lazy"
                            />
                            <div className="feed-post-caption">
                                <p>{post.caption}</p>
                            </div>
                        </article>
                    ))}
                </section>
            ) : (
                <section className="feed-empty-state">
                    <span className="feed-empty-icon" aria-hidden="true">+</span>
                    <h2>Your feed starts here</h2>
                    <p>Share a photo and be the first to add a moment.</p>
                    <Link className="feed-empty-button" to="/create-post">
                        Create your first post
                    </Link>
                </section>
            )}
        </main>
    )
}

export default Feed
