import FeatureCard from './FeatureCard'

const features = [
  {
    icon: '🎯',
    title: 'AI Risk Prediction',
    description:
      'Predict students who may require academic, emotional, or attendance support before problems become critical.',
    color: '#2563EB',
  },
  {
    icon: '📊',
    title: 'Performance Analytics',
    description:
      'Track attendance, grades, and engagement through intuitive dashboards and AI-powered insights.',
    color: '#10B981',
  },
  {
    icon: '👩‍🏫',
    title: 'Counselor Support',
    description:
      'Enable counselors to identify at-risk students and recommend timely interventions.',
    color: '#F59E0B',
  },
  {
    icon: '🔒',
    title: 'Secure Data',
    description:
      'Role-based access and secure data management ensure student information remains protected.',
    color: '#8B5CF6',
  },
]

const Features = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">
          Smart Features for{' '}
          <span className="gradient-text">
            Student Success
          </span>
        </h2>

        <p className="section-subtitle">
          EduShield AI combines artificial intelligence with educational
          analytics to help institutions identify risks early, improve student
          outcomes, and enable data-driven decision making.
        </p>

        <div className="grid-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features