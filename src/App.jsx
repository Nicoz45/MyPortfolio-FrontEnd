import { Navigate, Route, Routes } from 'react-router-dom'
import LoginForm from './features/auth/LoginForm.jsx'
import UserListContainer from './features/users/containers/UserListContainer.jsx'
import ProtectedRoute from './features/users/components/routes/ProtectedRoute.jsx'
import UserCreateContainer from './features/users/containers/UserCreateContainer.jsx'
import HomePage from './features/Home/containers/HomePage.jsx'
import MainLayout from './shared/Layout/MainLayout.jsx'
import ProjectsContainer from './features/projects/containers/ProjectsContainer.jsx'
import { useAuth } from './context/AuthContext.jsx'
import { ProfileProvider } from './features/profile/context/ProfileContext.jsx'
import ProfileContainer from './features/profile/containers/ProfileContainer.jsx'
import PublicProfileContainer from './features/profile/containers/PublicProfileContainer.jsx'

// wrapper con el key. Lee el usuario con useAuth, si no hay devuelve directamente sus hijos, sin provider, si hay usuario, renderiza el ProfileProvider con el id del usuario como key.
// Esto remonta al loguearse a proposito.
const ProfileProviderBoundary = ({children}) => {
    const {user} = useAuth()

    if(!user){
        return <>{children}</>
    }

    return (
        <ProfileProvider key={user._id}>
            {children}
        </ProfileProvider>
    )
}

const App = () => {

    return (
        <ProfileProviderBoundary>
        <Routes>
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                <Route path='/myProfile' element={<ProfileContainer/>}/>
                <Route path='/profiles/:username' element={<PublicProfileContainer/>}/>
                <Route path='/user/new'
                    element={<ProtectedRoute allowedRoles={["admin"]}>
                        <UserCreateContainer />
                    </ProtectedRoute>} />
                <Route path='/users'
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <UserListContainer />
                        </ProtectedRoute>
                    } />
                <Route path='/homePage' element={<HomePage />} />
                <Route path='/myProjects' element={<ProtectedRoute>
                    <ProjectsContainer/>
                </ProtectedRoute>}/>
            </Route>
            <Route path='*' element={<Navigate to="/homePage" replace />} />
            <Route path='/login' element={<LoginForm />} />
        </Routes>
        </ProfileProviderBoundary>
    )
}

export default App
