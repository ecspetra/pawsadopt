import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { ACTION_STATUS_PATH } from '../lib/actionStatus.ts'
import Loader from '../components/ui/Loader.tsx'
import NotFound from '../components/ui/NotFound.tsx'
import ProtectedRoute from './ProtectedRoute.tsx'
import PublicOnlyRoute from './PublicOnlyRoute.tsx'
import AdminRoute from './AdminRoute.tsx'

const Login = lazy(() => import('../pages/Login.tsx'))
const Signup = lazy(() => import('../pages/Signup.tsx'))
const ForgotPassword = lazy(() => import('../pages/ForgotPassword.tsx'))
const ResetPassword = lazy(() => import('../pages/ResetPassword.tsx'))
const Animals = lazy(() => import('../pages/Animals.tsx'))
const AnimalPage = lazy(() => import('../pages/AnimalPage.tsx'))
const AddAnimal = lazy(() => import('../pages/AddAnimal.tsx'))
const ApplyToAdopt = lazy(() => import('../pages/ApplyToAdopt.tsx'))
const FavoriteList = lazy(() => import('../pages/FavoriteList.tsx'))
const Profile = lazy(() => import('../pages/Profile.tsx'))
const Admin = lazy(() => import('../pages/Admin.tsx'))
const ActionStatus = lazy(() => import('../pages/ActionStatus.tsx'))
const ConfirmEmail = lazy(() => import('../pages/ConfirmEmail.tsx'))

const AppRoutes = () => (
    <Suspense fallback={<Loader variant="block" />}>
        <Routes>
            <Route path="/" element={<Navigate to="/animals" replace />} />
            <Route path={ACTION_STATUS_PATH} element={<ActionStatus />} />
            <Route path="/confirm-email" element={<ConfirmEmail />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route element={<PublicOnlyRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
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
    </Suspense>
)

export default AppRoutes
