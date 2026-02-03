import React from "react";

function RegisterModal() {
  return (
    <div className="modal fade" id="registerModal" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title fw-bold">Register Form</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Enter Name" />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Enter Email" />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-control" placeholder="Enter Phone" />
              </div>

              <button className="btn btn-success w-100" type="submit">
                Register Now
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RegisterModal;
