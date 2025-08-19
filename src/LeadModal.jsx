import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './LeadModal.css';

function LeadModal() {
    const [show, setShow] = useState(false);
   

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    
   

    

    return (
        <>
            <button 
                className='btn text-light mb-2 mb-md-0 fw-bold' 
                style={{ backgroundColor: 'blue' }} 
                onClick={handleShow}
            >
                <FontAwesomeIcon icon={faPlus} /> New Leads
            </button>

            <Modal 
                show={show} 
                onHide={handleClose} 
                centered
                className="lead-modal"
            >
                <Modal.Header closeButton className="modal-header">
                    <Modal.Title className="modal-title">
                        <FontAwesomeIcon icon={faPlus} className="me-2" />
                        Add New Lead
                    </Modal.Title>
                </Modal.Header>
                
                <Modal.Body className="modal-body">
                    <Form>
                        <div className="form-grid">
                            <div className="form-group">
                                <Form.Label>First Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="firstName"
                                    
                                    placeholder="Enter first name"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Last Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="lastName"
                                    
                                    placeholder="Enter last name"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Company</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="company"
                                    placeholder="Enter company name"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Enter email"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter phone number"
                                />
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Value ($)</Form.Label>
                                <Form.Control
                                    type="number"
                                    placeholder="Enter value"
                                />
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Tags</Form.Label>
                                <Form.Select>
                                    <option value="">Select tag</option>
                                    <option value="Important">Important</option>
                                    <option value="Follow up">Follow up</option>
                                    <option value="Review">Review</option>
                                    <option value="VIP">VIP</option>
                                </Form.Select>
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Source</Form.Label>
                                <Form.Select
                                    
                                >
                                    <option value="">Select source</option>
                                    <option value="Website">Website</option>
                                    <option value="Facebook">Facebook</option>
                                    <option value="LinkedIn">LinkedIn</option>
                                    <option value="Referral">Referral</option>
                                    <option value="Email">Email</option>
                                </Form.Select>
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Assigned To</Form.Label>
                                <Form.Select
                                   
                                >
                                    <option value="">Select team member</option>
                                    <option value="John Doe">John Doe</option>
                                    <option value="Jane Smith">Jane Smith</option>
                                    <option value="Robert Johnson">Robert Johnson</option>
                                    <option value="Emily Davis">Emily Davis</option>
                                </Form.Select>
                            </div>
                            
                            <div className="form-group">
                                <Form.Label>Status</Form.Label>
                                <Form.Select
                                    
                                >
                                    <option value="New">New</option>
                                    <option value="Contacted">Contacted</option>
                                    <option value="Qualified">Qualified</option>
                                    <option value="Working">Working</option>
                                    <option value="Proposal Sent">Proposal Sent</option>
                                </Form.Select>
                            </div>
                        </div>
                        
                        <div className="modal-footer-buttons">
                            <Button 
                                variant="secondary" 
                                onClick={handleClose}
                                className="cancel-btn"
                            >
                                Cancel
                            </Button>
                            <Button 
                                variant="primary" 
                                type="submit"
                                className="save-btn"
                            >
                                Create Lead
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default LeadModal;