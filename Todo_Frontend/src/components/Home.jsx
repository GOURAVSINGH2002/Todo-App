import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../contexts/LoginContext'
import './Home.css'

const Home = () => {
  const navigate = useNavigate();
  const { isloggedin } = useLogin();

  return (
    <div className='home-container'>
      <div className='hero-section'>
        <h1 className='hero-title'>Welcome to TodoApp</h1>
        <p className='hero-subtitle'>Organize your tasks, boost your productivity</p>
        
        {!isloggedin ? (
          <div className='hero-buttons'>
            <button className='btn btn-primary' onClick={() => navigate('/signup')}>
              Get Started
            </button>
            <button className='btn btn-secondary' onClick={() => navigate('/login')}>
              Login
            </button>
          </div>
        ) : (
          <div className='hero-buttons'>
            <button className='btn btn-primary' onClick={() => navigate('/todos')}>
              Go to Todos
            </button>
          </div>
        )}
      </div>

      <div className='features-section'>
        <h2>Features</h2>
        <div className='features-grid'>
          <div className='feature-card'>
            <div className='feature-icon'>📝</div>
            <h3>Create Todos</h3>
            <p>Easily create and manage your daily tasks</p>
          </div>
          <div className='feature-card'>
            <div className='feature-icon'>✅</div>
            <h3>Mark Complete</h3>
            <p>Track progress and mark tasks as done</p>
          </div>
          <div className='feature-card'>
            <div className='feature-icon'>🗑️</div>
            <h3>Delete Tasks</h3>
            <p>Remove completed or unnecessary tasks</p>
          </div>
          <div className='feature-card'>
            <div className='feature-icon'>🔒</div>
            <h3>Secure</h3>
            <p>Your todos are safely stored and encrypted</p>
          </div>
        </div>
      </div>

      <div className='cta-section'>
        <h2>Ready to organize your life?</h2>
        {!isloggedin ? (
          <button className='btn btn-primary' onClick={() => navigate('/signup')}>
            Start for Free
          </button>
        ) : (
          <button className='btn btn-primary' onClick={() => navigate('/todos')}>
            View Your Todos
          </button>
        )}
      </div>
    </div>
  )
}

export default Home
