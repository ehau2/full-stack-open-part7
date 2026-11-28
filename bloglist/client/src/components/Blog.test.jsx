import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { expect, test, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'

import Blog from './Blog'

const blog = {
    id: '123',
    title: 'Component testing is done with react-testing-library',
    author: 'John Doe',
    url: 'https://example.com',
    likes: 5,
    comments: [],
    user: {
        username: 'testuser',
        name: 'Test User',
    },
}

const user = {
    username: 'testuser',
    name: 'Test User',
}

const renderBlog = (props = {}) => {
    return render(
        <MemoryRouter>
            <Blog
                blog={blog}
                handleLikeBlog={vi.fn()}
                handleDeleteBlog={vi.fn()}
                handleAddComment={vi.fn()}
                user={user}
                {...props}
            />
        </MemoryRouter>
    )
}

test('renders title and author, but not URL or likes by default', () => {
    renderBlog()

    expect(screen.getByText(blog.title)).toBeVisible()
    expect(screen.getByText(/John Doe/)).toBeVisible()

    expect(screen.getByText(blog.url)).not.toBeVisible()
    expect(screen.getByText(`Likes: ${blog.likes}`)).not.toBeVisible()
})

test('shows URL and likes when view button is clicked', async () => {
    const userEventSetup = userEvent.setup()

    renderBlog()

    await userEventSetup.click(screen.getByRole('button', { name: 'view' }))

    expect(screen.getByText(blog.url)).toBeVisible()
    expect(screen.getByText(`Likes: ${blog.likes}`)).toBeVisible()
})

test('calls the like handler twice when like button is clicked twice', async () => {
    const userEventSetup = userEvent.setup()
    const handleLikeBlog = vi.fn()

    renderBlog({ handleLikeBlog })

    await userEventSetup.click(screen.getByRole('button', { name: 'view' }))

    const likeButton = screen.getByRole('button', { name: 'like' })

    await userEventSetup.click(likeButton)
    await userEventSetup.click(likeButton)

    expect(handleLikeBlog).toHaveBeenCalledTimes(2)
    expect(handleLikeBlog).toHaveBeenCalledWith(blog)
})
