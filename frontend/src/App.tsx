import { BrowserRouter } from 'react-router'
import ScrollToTop from './router/ScrollToTop.tsx'
import AppRoutes from './router/AppRoutes.tsx'
import ModalProvider from './components/ui/ModalProvider.tsx'
import Header from './components/layout/Header.tsx'
import Footer from './components/layout/Footer.tsx'
import Container from './components/layout/Container.tsx'

const App = () => (
    <BrowserRouter>
        <ScrollToTop />
        <ModalProvider>
            <Header />
            <main className="flex flex-1 flex-col overflow-x-clip py-8 sm:py-12">
                <Container>
                    <AppRoutes />
                </Container>
            </main>
            <Footer />
        </ModalProvider>
    </BrowserRouter>
)

export default App
