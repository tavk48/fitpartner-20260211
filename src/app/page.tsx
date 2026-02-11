export default function Home() {
  return (
    <div className="app">
      <header>
        <div className="logo">FitPartner</div>
        <nav>
          <a href="#">Find Partners</a>
          <a href="#">How It Works</a>
          <a href="#">Sign In</a>
        </nav>
      </header>
      <main>
        <div className="hero">
          <h1>Find Your Fitness Accountability Partner</h1>
          <p>Connect with motivated individuals who share your goals. Track progress together, stay accountable, and achieve more than you ever could alone.</p>
          <button className="cta-button">Get Started Free</button>
          
          <div className="features">
            <div className="feature">
              <h3>Smart Matching</h3>
              <p>AI-powered matching based on your goals, schedule, and workout preferences</p>
            </div>
            <div className="feature">
              <h3>Progress Tracking</h3>
              <p>Share workouts, celebrate milestones, and keep each other motivated</p>
            </div>
            <div className="feature">
              <h3>Goal Commitment</h3>
              <p>Set weekly targets and hold each other accountable with check-ins</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
