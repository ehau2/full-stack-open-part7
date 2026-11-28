import { useParams } from 'react-router-dom'
import User from './User'

const UserView = ({ users }) => {
    const { id } = useParams()

    const selectedUser = users.find((user) => user.id === id)

    return <User user={selectedUser} />
}

export default UserView
