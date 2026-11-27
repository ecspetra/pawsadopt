import { Navigate, Route, Routes } from 'react-router'
import { ACTION_STATUS_PATH } from '../lib/actionStatus.ts'
import ProtectedRoute from './ProtectedRoute.tsx'
import PublicOnlyRoute from './PublicOnlyRoute.tsx'
import AdminRoute from './AdminRoute.tsx'
import Login from '../pages/Login.tsx'
import Signup from '../pages/Signup.tsx'
import ForgotPassword from '../pages/ForgotPassword.tsx'
import ResetPassword from '../pages/ResetPassword.tsx'
import Animals from '../pages/Animals.tsx'
import AnimalPage from '../pages/AnimalPage.tsx'
import AddAnimal from '../pages/AddAnimal.tsx'
import ApplyToAdopt from '../pages/ApplyToAdopt.tsx'
import FavoriteList from '../pages/FavoriteList.tsx'
import Profile from '../pages/Profile.tsx'
import Admin from '../pages/Admin.tsx'
import ActionStatus from '../pages/ActionStatus.tsx'
import ConfirmEmail from '../pages/ConfirmEmail.tsx'
import NotFound from '../components/ui/NotFound.tsx'

const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<Navigate to="/animals" replace />} />
        <Route path={ACTION_STATUS_PATH} element={<ActionStatus />} />
        {/* Opened from an email, signed in or not */}
        <Route path="/confirm-email" element={<ConfirmEmail />} />
        <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
        <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/animals/:id" element={<AnimalPage />} />
            <Route
                path="/animals/:id/apply-to-adopt"
                element={<ApplyToAdopt />}
            />
            <Route path="/favorite-list" element={<FavoriteList />} />
            <Route element={<AdminRoute />}>
                <Route path="/admin" element={<Admin />} />
                <Route path="/animals/new" element={<AddAnimal />} />
            </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
    </Routes>
)

export default AppRoutes
