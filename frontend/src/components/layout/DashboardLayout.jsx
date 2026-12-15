import Navbar from './Navbar'
import Footer from './Footer'
import Sidebar from './Sidebar'

import { useAuth } from '../../context/AuthContext'

const DashboardLayout = ({ children }) => {
  const { user } = useAuth()

  return (
    <>
      <Navbar />

      <div
        style={{
          display: 'flex',
          minHeight: 'calc(100vh - 80px)',
          background: 'var(--color-bg)',
        }}
      >
        <Sidebar role={user?.role} />

        <main
          style={{
            flex: 1,
            padding: '40px',
            overflowX: 'auto',
          }}
        >
          {children}
        </main>
      </div>

      <Footer />
    </>
  )
}

export default DashboardLayout