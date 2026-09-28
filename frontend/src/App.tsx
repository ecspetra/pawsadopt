import { BrowserRouter, Route, Routes } from 'react-router'
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import PublicOnlyRoute from './components/PublicOnlyRoute.tsx'
import Home from './pages/Home.tsx'
import Login from './pages/Login.tsx'
import Signup from './pages/Signup.tsx'
import AddAnimal from './pages/AddAnimal.tsx'
import Animals from './pages/Animals.tsx'
import AnimalPage from './pages/AnimalPage.tsx'
import ApplyToAdopt from './pages/ApplyToAdopt.tsx'
import Profile from './pages/Profile.tsx'
import FavoriteList from './pages/FavoriteList.tsx'
import Admin from './pages/Admin.tsx'
import AdminRoute from './components/AdminRoute.tsx'
import Container from './components/Container.tsx'
import ActionStatus from './pages/ActionStatus.tsx'
import ModalProvider from './components/ModalProvider.tsx'
import NotFound from './components/NotFound.tsx'

const App = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <ModalProvider>
                <div className="flex min-h-screen flex-col bg-white">
                    <Header />
                    <main className="flex flex-col justify-center items-start flex-1 py-12">
                        <Container>
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route
                                    path="/login"
                                    element={
                                        <PublicOnlyRoute>
                                            <Login />
                                        </PublicOnlyRoute>
                                    }
                                />
                                <Route
                                    path="/signup"
                                    element={
                                        <PublicOnlyRoute>
                                            <Signup />
                                        </PublicOnlyRoute>
                                    }
                                />
                                <Route
                                    path="/admin"
                                    element={
                                        <AdminRoute>
                                            <Admin />
                                        </AdminRoute>
                                    }
                                />
                                <Route
                                    path="/profile"
                                    element={
                                        <ProtectedRoute>
                                            <Profile />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/animals"
                                    element={
                                        <ProtectedRoute>
                                            <Animals />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/favorite-list"
                                    element={
                                        <ProtectedRoute>
                                            <FavoriteList />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/animals/new"
                                    element={
                                        <ProtectedRoute>
                                            <AddAnimal />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/animals/:id"
                                    element={
                                        <ProtectedRoute>
                                            <AnimalPage />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/animals/:id/apply-to-adopt"
                                    element={
                                        <ProtectedRoute>
                                            <ApplyToAdopt />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/action-status"
                                    element={
                                        <ProtectedRoute>
                                            <ActionStatus />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </Container>
                    </main>
                    <Footer />
                </div>
            </ModalProvider>
        </BrowserRouter>
    )
}

export default App
