import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from "react-hot-toast"

const CreatePost = () => {
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)

        setIsSubmitting(true)
        try {
            await axios.post("http://localhost:3000/create-post", formData)
            toast.success("Your post was created successfully.")
            navigate("/feed")
        } catch (error) {
            const serverMessage = axios.isAxiosError(error)
                ? error.response?.data?.message
                : null
            const message = typeof serverMessage === "string" && serverMessage.trim()
                ? serverMessage
                : "Could not create your post. Please try again."
            toast.error(message)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="create-post-page">
            <section className="create-post-card" aria-labelledby="create-post-title">
                <div className="create-post-heading">
                    <span className="create-post-eyebrow">SHARE A MOMENT</span>
                    <h1 id="create-post-title">Create a post</h1>
                    <p>Choose a photo and add a caption to share it with everyone.</p>
                </div>

                <form className="create-post-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label htmlFor="post-image">Your photo</label>
                        <input
                            id="post-image"
                            type="file"
                            name="image"
                            accept="image/*"
                            required
                        />
                        <span className="field-hint">Select an image from your device.</span>
                    </div>

                    <div className="form-field">
                        <label htmlFor="post-caption">Caption</label>
                        <textarea
                            id="post-caption"
                            name="caption"
                            required
                            maxLength={500}
                            placeholder="What would you like to say?"
                            rows={4}
                        />
                    </div>

                    <button className="create-post-button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creating your post..." : "Share post"}
                    </button>
                </form>
            </section>
        </main>
    )
}

export default CreatePost