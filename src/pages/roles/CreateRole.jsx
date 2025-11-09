import React from 'react'

const CreateRole = () => {
  return (
    <>
    
   <div className="container mt-5">
  <h3 className="mb-4">Registration Form</h3>
  <form>
    <div className="row g-3">
      {/* Name */}
      <div className="col-md-6">
        <label htmlFor="name" className="form-label">Name</label>
        <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
      </div>
      {/* Email */}
      <div className="col-md-6">
        <label htmlFor="email" className="form-label">Email</label>
        <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
      </div>
      {/* Password */}
      <div className="col-md-6">
        <label htmlFor="password" className="form-label">Password</label>
        <input type="password" className="form-control" id="password" placeholder="Enter password" required />
      </div>
      {/* Confirm Password */}
      <div className="col-md-6">
        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
        <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm password" required />
      </div>
      {/* Role Dropdown */}
      <div className="col-md-6">
        <label htmlFor="role" className="form-label">Role</label>
        <select className="form-select" id="role" required>
          <option selected disabled>Select your role</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
          <option value="Guest">Guest</option>
        </select>
      </div>
      {/* Gender Radio Buttons */}
      <div className="col-md-6">
        <label className="form-label d-block">Gender</label>
        <div className="form-check form-check-inline">
          <input className="form-check-input" type="radio" name="gender" id="male" defaultValue="male" required />
          <label className="form-check-label" htmlFor="male">Male</label>
        </div>
        <div className="form-check form-check-inline">
          <input className="form-check-input" type="radio" name="gender" id="female" defaultValue="female" />
          <label className="form-check-label" htmlFor="female">Female</label>
        </div>
      </div>
      {/* Hobbies Checkboxes */}
      <div className="col-md-12">
        <label className="form-label d-block">Hobbies</label>
        <div className="form-check form-check-inline">
          <input className="form-check-input" type="checkbox" id="reading" defaultValue="Reading" />
          <label className="form-check-label" htmlFor="reading">Reading</label>
        </div>
        <div className="form-check form-check-inline">
          <input className="form-check-input" type="checkbox" id="traveling" defaultValue="Traveling" />
          <label className="form-check-label" htmlFor="traveling">Traveling</label>
        </div>
        <div className="form-check form-check-inline">
          <input className="form-check-input" type="checkbox" id="gaming" defaultValue="Gaming" />
          <label className="form-check-label" htmlFor="gaming">Gaming</label>
        </div>
      </div>
      {/* Address Textarea */}
      <div className="col-12">
        <label htmlFor="address" className="form-label">Address</label>
        <textarea className="form-control" id="address" rows={3} placeholder="Enter your address" defaultValue={""} />
      </div>
      {/* Submit Button */}
      <div className="col-12">
        <button type="submit" className="btn btn-primary">Register</button>
      </div>
    </div>
  </form>
</div>



    
    
    
    
    
    </>
  )
}

export default CreateRole