import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Button from '../components/ui/Button'
import { Link } from 'react-router-dom'

const features = [
  {
    title: 'AI Risk Prediction',
    description:
      'Identify students at risk using attendance, academic performance and wellbeing indicators.',
    icon: '🤖',
  },
  {
    title: 'Student Dashboard',
    description:
      'Students can monitor their academic progress, wellbeing score and personalized recommendations.',
    icon: '🎓',
  },
  {
    title: 'Counselor Dashboard',
    description:
      'Counselors receive AI-generated insights to provide timely interventions.',
    icon: '👨‍⚕️',
  },
  {
    title: 'Admin Analytics',
    description:
      'Administrators can monitor institution-wide trends and student wellbeing.',
    icon: '📊',
  },
]

const AboutPage = () => {
  return (
    <>
      <Navbar />

      <main className="section">

        <div className="container">

          {/* Hero */}

          <div
            style={{
              textAlign: 'center',
              marginBottom: '70px',
            }}
          >
            <h1 className="section-title">
              About <span className="gradient-text">EduShield AI</span>
            </h1>

            <p
              className="section-subtitle"
              style={{
                maxWidth: '850px',
                margin: '20px auto',
              }}
            >
              EduShield AI is an intelligent student wellbeing platform that
              helps educational institutions identify students at academic or
              emotional risk using Artificial Intelligence. The platform enables
              students, counselors and administrators to work together for
              improved academic success and mental wellbeing.
            </p>
          </div>

          {/* Mission */}

          <div
            className="card"
            style={{
              marginBottom: '40px',
            }}
          >
            <h2 style={{ marginBottom: '20px' }}>
              Our Mission
            </h2>

            <p>
              Our mission is to empower educational institutions with
              AI-powered tools that promote student wellbeing, detect early
              warning signs and provide timely support. By combining academic
              data with intelligent analytics, EduShield AI helps reduce
              dropouts, improve academic performance and encourage healthier
              learning environments.
            </p>
          </div>

          {/* How it works */}

          <div
            className="card"
            style={{
              marginBottom: '40px',
            }}
          >
            <h2 style={{ marginBottom: '25px' }}>
              How EduShield AI Works
            </h2>

            <div className="grid-4">

              <div className="card card--hover">
                <div style={{ fontSize: '2rem' }}>📥</div>

                <h3 style={{ marginTop: '15px' }}>
                  Data Collection
                </h3>

                <p>
                  Academic, attendance and wellbeing data are collected securely.
                </p>
              </div>

              <div className="card card--hover">
                <div style={{ fontSize: '2rem' }}>🤖</div>

                <h3 style={{ marginTop: '15px' }}>
                  AI Analysis
                </h3>

                <p>
                  AI predicts students who may require additional academic or
                  emotional support.
                </p>
              </div>

              <div className="card card--hover">
                <div style={{ fontSize: '2rem' }}>👨‍⚕️</div>

                <h3 style={{ marginTop: '15px' }}>
                  Counselor Support
                </h3>

                <p>
                  Counselors receive recommendations for early intervention.
                </p>
              </div>

              <div className="card card--hover">
                <div style={{ fontSize: '2rem' }}>📈</div>

                <h3 style={{ marginTop: '15px' }}>
                  Continuous Monitoring
                </h3>

                <p>
                  Student progress is monitored continuously to improve wellbeing.
                </p>
              </div>

            </div>

          </div>

          {/* Features */}

          <div
            style={{
              marginBottom: '60px',
            }}
          >
            <h2
              style={{
                textAlign: 'center',
                marginBottom: '35px',
              }}
            >
              Key Features
            </h2>

            <div className="grid-2">

              {features.map((feature) => (

                <div
                  key={feature.title}
                  className="card card--hover"
                >
                  <div
                    style={{
                      fontSize: '2rem',
                      marginBottom: '15px',
                    }}
                  >
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>

                  <p
                    style={{
                      marginTop: '10px',
                    }}
                  >
                    {feature.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Technology */}

          <div
            className="card"
            style={{
              marginBottom: '50px',
            }}
          >
            <h2 style={{ marginBottom: '20px' }}>
              Technology Stack
            </h2>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              {[
                'React',
                'Chart.js',
                'Node.js',
                'Express',
                'MongoDB',
                'Artificial Intelligence',
                'Machine Learning',
              ].map((tech) => (
                <span
                  key={tech}
                  className="badge badge--primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Vision */}

          <div
            className="card"
            style={{
              textAlign: 'center',
              marginBottom: '60px',
            }}
          >
            <h2 style={{ marginBottom: '20px' }}>
              Our Vision
            </h2>

            <p
              style={{
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              We envision a future where Artificial Intelligence empowers
              educational institutions to create healthier, safer and more
              successful learning environments for every student.
            </p>
          </div>

          {/* CTA */}

          <div
            className="card"
            style={{
              textAlign: 'center',
              padding: '60px',
            }}
          >
            <h2 style={{ marginBottom: '20px' }}>
              Ready to Experience EduShield AI?
            </h2>

            <p
              style={{
                marginBottom: '30px',
              }}
            >
              Join the next generation of AI-powered student wellbeing management.
            </p>

            <Link to="/login">
              <Button variant="primary" size="lg">
                Get Started
              </Button>
            </Link>
          </div>

        </div>

      </main>

      <Footer />
    </>
  )
}

export default AboutPage