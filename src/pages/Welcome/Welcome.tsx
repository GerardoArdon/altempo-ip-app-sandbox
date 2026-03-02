import { Navigate } from 'react-router-dom'

const Welcome = () => {
    // for now, just redirect to the /signin page
    return <Navigate to="/signin" />
}

export default Welcome