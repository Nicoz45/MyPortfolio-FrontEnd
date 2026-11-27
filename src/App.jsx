import { Navigate, Route, Routes } from 'react-router-dom'
import LoginForm from './features/auth/LoginForm.jsx'
import UserListContainer from './features/users/containers/UserListContainer.jsx'
import ProtectedRoute from './features/users/components/routes/ProtectedRoute.jsx'
import UserCreateContainer from './features/users/containers/UserCreateContainer.jsx'
import HomePage from './features/Home/containers/HomePage.jsx'
import MainLayout from './shared/Layout/MainLayout.jsx'
import ProjectsContainer from './features/projects/containers/ProjectsContainer.jsx'


const App = () => {

    return (
        <Routes>
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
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
    )
}

export default App
