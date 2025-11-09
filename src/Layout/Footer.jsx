import React from 'react'

const Footer = () => {
  return (
    <>
<footer className="bg-dark text-white pt-5 pb-3 sticky-footer">
  <div className="container">
    <div className="row">
      {/* About */}
      <div className="col-md-4 mb-3">
        <h5 className="mb-3">About Us</h5>
        <p>
          We provide high-quality web development services with modern UI/UX design.
        </p>
      </div>

      {/* Quick Links */}
      <div className="col-md-4 mb-3">
        <h5 className="mb-3">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="#" className="text-white text-decoration-none">Home</a></li>
          <li><a href="#" className="text-white text-decoration-none">Services</a></li>
          <li><a href="#" className="text-white text-decoration-none">About</a></li>
          <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
        </ul>
      </div>

      {/* Contact */}
      <div className="col-md-4 mb-3">
        <h5 className="mb-3">Contact</h5>
        <p className="mb-1">Email: info@example.com</p>
        <p className="mb-1">Phone: +880 1234 567890</p>
        <p>Address: Dhaka, Bangladesh</p>
      </div>
    </div>

    <hr className="border-secondary" />

    <div className="text-center">
      <p className="mb-0">© 2025 MyWebsite. All Rights Reserved.</p>
    </div>
  </div>
</footer>



    
    </>
  )
}

export default Footer