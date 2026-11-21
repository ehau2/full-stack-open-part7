import { useNavigate } from "react-router"
import { useField, useAnecdotes } from '../hooks/index.js'

const CreateNew = () => {
    const navigate = useNavigate()
    const { addAnecdote } = useAnecdotes()

    const info = useField('text')
    const author = useField('text')
    const content = useField('text')

    const handleSubmit = async (e) => {
        e.preventDefault()

        await addAnecdote({
            content: content.inputProps.value,
            author: author.inputProps.value,
            info: info.inputProps.value,
            votes: 0
        })

        navigate("/")
    }

    const handleReset = () => {
        content.reset()
        author.reset()
        info.reset()
    }

    return (
        <div>
            <h2>create a new anecdote</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    content
                    <input {...content.inputProps} />
                </div>
                <div>
                    author
                    <input {...author.inputProps} />
                </div>
                <div>
                    url for more info
                    <input {...info.inputProps} />
                </div>
                <button type="submit">create</button>
                <button type="button" onClick={handleReset}>
                    reset
                </button>
            </form>
        </div>
    )
}

export default CreateNew
