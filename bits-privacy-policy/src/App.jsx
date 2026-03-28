import { useEffect, useState } from 'react'
import logo from './assets/bits_logo.png'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const lastUpdated = "March 28, 2026"

  return (
    <div className={`privacy-app ${isVisible ? 'visible' : ''}`}>
      <div className="hero-bg"></div>

      <nav className="navbar">
        <div className="navbar-logo">
          <img src={logo} alt="Ha-Bits Logo" />
          <span>Ha-Bits</span>
        </div>
      </nav>

      <main className="privacy-container">
        <header className="header">
          <p className="last-updated">Effective: {lastUpdated}</p>
          <h1>Privacy Policy</h1>
        </header>

        <section className="content-section">
          <h2>Introduction</h2>
          <p>
            Welcome to <strong>Ha-Bits</strong>. We understand that your habit data is deeply personal. 
            This Privacy Policy explains our commitment to protecting your privacy and how we handle 
            any information when you use our mobile application.
          </p>
          <p>
            Our core philosophy is simple: <strong>Your data belongs to you.</strong> We have designed 
            Ha-Bits to be as private as possible, prioritizing local on-device storage over external data collection.
          </p>
        </section>

        <section className="content-section">
          <h2>Data Storage & Collection</h2>
          <p>
            The Ha-Bits application is designed as a <strong>local-first</strong> tool. 
            Here is how we handle your data:
          </p>
          <div className="data-grid">
            <div className="data-card">
              <h3>Habit Tracking Data</h3>
              <p> 모든 habit logs, check-ins, and schedule information are stored locally on your device's internal storage using Hive database technology. This data NEVER leaves your device and is not accessible to us.</p>
            </div>
            <div className="data-card">
              <h3>Personal Information</h3>
              <p>We do not require you to create an account or provide an email address, name, or phone number to use the app. Your usage is anonymous by default.</p>
            </div>
            <div className="data-card">
              <h3>Device Permissions</h3>
              <p>We only ask for essential permissions such as <strong>Notifications</strong> to provide you with habit reminders at your specified times.</p>
            </div>
          </div>
        </section>

        <section className="content-section">
          <h2>Third-Party Services</h2>
          <p>
            To provide a seamless experience, we may use standard third-party services that are required by the operating system:
          </p>
          <ul>
            <li><strong>Google Play Services:</strong> Used for app distribution, updates, and basic platform functionality.</li>
          </ul>
          <p>
            We do not use any third-party analytics trackers (like Google Analytics or Mixpanel) or advertising networks. 
            Your behavior within the app is not tracked or shared with anyone.
          </p>
        </section>

        <section className="content-section">
          <h2>Data Security</h2>
          <p>
            Since your data is stored on your device, its security depends on your device's security. 
            We recommend using screen locks and biometric authentication (Fingerprint/FaceID) 
            to protect your device from unauthorized access.
          </p>
        </section>

        <section className="content-section">
          <h2>User Rights</h2>
          <p>
            You have full control over your data within Ha-Bits:
          </p>
          <ul>
            <li><strong>Access & Export:</strong> You can view all your habit data directly in the app.</li>
            <li><strong>Deletion:</strong> You can delete any individual habit or clear all app data at any time from your system settings. Once deleted, this information is gone forever as we do not keep backups on our servers.</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Changes to This Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. 
            We encourage you to review this Privacy Policy periodically for any changes.
          </p>
        </section>

        <section className="content-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.
          </p>
          <a href="mailto:akadir22086@gmail.com" className="contact-button">
            Contact Support
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Ha-Bits App. All rights reserved.</p>
        <p>Built with privacy by design.</p>
      </footer>
    </div>
  )
}

export default App
