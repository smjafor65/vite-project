import React from 'react'

const index = () => {
  return (
    <>
    
<div className="login-container">
  <div className="login-card">
    <h3 className="text-center mb-4">Login</h3>
    <form>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email address</label>
        <input type="email" className="form-control" id="email" placeholder="Enter email" required />
      </div>
      <div className="mb-3">
        <label htmlFor="password" className="form-label">Password</label>
        <input type="password" className="form-control" id="password" placeholder="Enter password" required />
      </div>
      <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input" id="remember" />
        <label className="form-check-label" htmlFor="remember">Remember me</label>
      </div>
      <button type="submit" className="btn btn-primary w-100">Login</button>
      <div className="mt-3 text-center">
        <a href="#">Forgot password?</a> | 
        <a href="#">Sign Up</a>
      </div>
    </form>
  </div>
</div>

  
  
  </>
  )
}

export default index