import { useState, useEffect } from 'react'
import anecdoteService from '../services/anecdotes'


export const useField = (type) => {
    const [value, setValue] = useState('')

    const onChange = (event) => {
        setValue(event.target.value)
    }

    const reset = () => {
        setValue('')
    }

    const inputProps = {
        type,
        value,
        onChange
    }

    return {
        inputProps,
        reset
    }
}

export const useAnecdotes = () => {
    const [anecdotes, setAnecdotes] = useState([])

    useEffect(() => {
        anecdoteService.getAll().then(data => {
            setAnecdotes(data)
        })
    }, [])

    const addAnecdote = async (anecdote) => {
        const newAnecdote = await anecdoteService.createNew(anecdote)
        setAnecdotes(prev => prev.concat(newAnecdote))
    }

    const deleteAnecdote = async (id) => {
        await anecdoteService.deleteAnecdote(id)
        setAnecdotes(prev => prev.filter(a => a.id !== id))
    }

    return {
        anecdotes,
        addAnecdote,
        deleteAnecdote
    }
}