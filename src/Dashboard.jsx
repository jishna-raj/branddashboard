import { faArrowDown, faPlus, faFilter, faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import './Dashboard.css'
import { LuLayers, LuRefreshCw } from "react-icons/lu";
import { CiFilter } from "react-icons/ci";
import { IoIosSearch } from "react-icons/io";
import { LiaChartBarSolid } from "react-icons/lia";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { FaArrowUp } from "react-icons/fa6";
import LeadModal from './LeadModal';

function Dashboard() {
    
    const leadsData = [
        {
            id: '#3066',
            customer: 'Olivia Rhye',
            company: 'Empire Mark',
            email: 'rhye@empiremark.io',
            phone: '+1 (218) 699-3149',
            value: '$1,821.02',
            tag: 'Important',
            tagClass: 'tag-important',
            source: 'Facebook',
            assigned: 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjEwMzQtZWxlbWVudC0wNi0zOTcucG5n.png',
            status: 'Customer',
            statusClass: 'status-customer',
            created: 'Just now'
        },
        {
            id: '#3065',
            customer: 'Phoenix Baker',
            company: 'Wit Ventures',
            email: 'baker@witventures.com',
            phone: '+1 (326) 507-6709',
            value: '$8,398.70',
            tag: 'Follow up',
            tagClass: 'tag-followup',
            source: 'Facebook',
            assigned: 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjEwMzQtZWxlbWVudC0wNy00MDMucG5n.png',
            status: 'Qualified',
            statusClass: 'status-qualified',
            created: '44 mins ago'
        },
        {
            id: '#3064',
            customer: 'Lana Steiner',
            company: 'Factor Four',
            email: 'steiner@factorfour.com',
            phone: '+1 (208) 608-6292',
            value: '$5,286.94',
            tag: 'Review',
            tagClass: 'tag-review',
            source: 'LinkedIn',
            assigned: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVRR689h-rJJsTMJbY7w4zLP30xxYflNRy6HM164ZjtcJHhgL8su7kCJgBLqdJOx_2D4&usqp=CAU',
            status: 'Working',
            statusClass: 'status-working',
            created: '3 hr ago'
        },
        {
            id: '#3063',
            customer: 'Demi Wilkinson',
            company: 'Tech Nova',
            email: 'demi@technova.com',
            phone: '+1 (415) 555-1234',
            value: '$3,450.00',
            tag: 'Follow up',
            tagClass: 'tag-followup',
            source: 'Twitter',
            assigned: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1XTJeKeSBPNx15JeUYWkMYMe9-44mr8FaaSYdnGgBBoJxHA_50Xn280T1axpXUJLWTt8&usqp=CAU',
            status: 'Contacted',
            statusClass: 'status-contacted',
            created: '5 hr ago'
        },
        {
            id: '#3062',
            customer: 'Candice Wu',
            company: 'Data Systems',
            email: 'candice@datasystems.io',
            phone: '+1 (650) 555-5678',
            value: '$7,890.25',
            tag: 'Review',
            tagClass: 'tag-review',
            source: 'Referral',
            assigned: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfbspSuAlbAFC2RqZweFBTjOF4cWY9gizRbQKEzzLE0QdxIKrV5E-iZipiZxcdYyB7aTU&usqp=CAU',
            status: 'Qualified',
            statusClass: 'status-qualified',
            created: '1 day ago'
        },
        {
            id: '#3061',
            customer: 'Natali Craig',
            company: 'Cloud Solutions',
            email: 'natali@cloudsolutions.com',
            phone: '+1 (310) 555-9876',
            value: '$12,500.00',
            tag: 'Review',
            tagClass: 'tag-review',
            source: 'Website',
            assigned: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiWVc-BF0qq6kvN-SSbczyvLIrl4vbdbnr5JwG6nNqDa0SjpGBAwdlvcSXm5t6nlx4mdQ&usqp=CAU ',
            status: 'Proposal Sent',
            statusClass: 'status-proposal',
            created: '2 days ago'
        },

    ];

    return (
        <div className="dashboard p-3">
           
            <div className="dashboard-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className='start mb-3 mb-md-0'>
                    <h4>Leads Management</h4>
                    <span>Organize leads and track their progress effectively here</span>
                </div>

                <div className="buttons d-flex flex-wrap">


                    <LeadModal/>
                    
                    <button className='btn btn-outline-secondary ms-md-2 fw-bold ms-1 ms-md-0'>
                        <FontAwesomeIcon icon={faArrowDown} /> Export
                    </button>
                </div>
            </div>

            <hr />


            <div className="counter bg-light shadow-sm border p-3 d-flex flex-wrap justify-content-around align-items-center text-center">
                <div className="counter-item mb-2 mb-md-0">
                    <p>New</p>
                    <span className="">127</span>
                </div>
                <div className="counter-item mb-2 mb-md-0">
                    <p>Contacted</p>
                    <span className="">705k</span>
                </div>
                <div className="counter-item mb-2 mb-md-0">
                    <p>Qualified</p>
                    <span className="">249k</span>
                </div>
                <div className="counter-item mb-2 mb-md-0">
                    <p>Working</p>
                    <span className="">57k</span>
                </div>
                <div className="counter-item mb-2 mb-md-0">
                    <p>Proposal Sent</p>
                    <span className="">1.1k</span>
                </div>
                <div className="counter-item mb-2 mb-md-0">
                    <p id='cus'>Customer</p>
                    <span className="">3.7k</span>
                </div>
                <div className="counter-item mb-2 mb-md-0">
                    <p className='text-danger'>Lost Leads</p>
                    <span className="">5.2k</span>
                </div>

                <div>

                </div>
            </div>


            <div className="table-section mt-4 bg-white shadow-sm p-3" style={{ borderRadius: "15px" }}>

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-3">
                    <div className="mb-2 mb-md-0">
                        <button className="btn me-2 fw-bold bo" style={{ color: '#353636f5', borderRadius: "10px" }}>
                            < CiFilter color='#0c0c0cf5' className='me-2' size={20} />Filter
                        </button>
                        <button className="btn fw-bold bo" style={{ color: '#353636f5', borderRadius: "10px" }}><LuLayers color='#0c0c0cf5' className='me-2' size={20} />Bulk Actions</button>

                        <button className="btn fw-bold be ms-3" style={{ color: '#353636f5', borderRadius: "10px" }}><LuRefreshCw color='#0c0c0cf5' size={18} /></button>



                    </div>
                    <div className="input-group" style={{ maxWidth: "400px" }}>
                        <span className="input-group-text bg-white border-end-0" style={{ borderRadius: "10px" }}>
                            <IoIosSearch size={20} />
                        </span>
                        <input
                            type="text"
                            className="form-control border-start-0 bee w-50" style={{ marginLeft: '-15px', borderRadius: "10px" }}
                            placeholder="Search"
                        />

                        <div><button className='btn bo ms-3 fw-bold' style={{ color: '#353636f5', borderRadius: "10px" }} > <LiaChartBarSolid color='#0c0c0cf5' className='me-2' />
                            View</button></div>
                    </div>


                </div>

             
                <div className="table-responsive">
                    <table className="table align-middle">
                        <thead className="table-light">
                            <tr>
                                <th scope="col"><input type="checkbox" /></th>
                                <th scope="col">Lead ID</th>
                                <th scope="col">Customer</th>
                                <th scope="col">Company</th>
                                <th scope="col">Email</th>
                                <th scope="col">Phone</th>
                                <th scope="col">Value</th>
                                <th scope="col">Tags</th>
                                <th scope="col">Source</th>
                                <th scope="col">Assigned</th>
                                <th scope="col">Status</th>
                                <th scope="col">Created <FaArrowUp size={15} className='mb-1' /></th>
                                <th scope='col'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {leadsData.map((lead, index) => (
                                <tr className='table-row' key={index}>
                                    <td><input type="checkbox" /></td>
                                    <td style={{ color: "black" }}>{lead.id}</td>
                                    <td className="text-primary">{lead.customer}</td>
                                    <td>{lead.company}</td>
                                    <td>{lead.email}</td>
                                    <td className="text-primary">{lead.phone}</td>
                                    <td>{lead.value}</td>
                                    <td><span className={`tag-pill ${lead.tagClass}`}>{lead.tag}</span></td>
                                    <td>{lead.source}</td>
                                    <td className='d-flex justify-content-center align-items-center'><img src={lead.assigned} className="rounded-circle" alt="user" width="30" height="30" /></td>
                                    <td><span className={`status-pill ${lead.statusClass}`}>{lead.status}</span></td>
                                    <td>{lead.created} </td>
                                    <td><HiOutlineDotsVertical /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


                <div className="d-flex justify-content-between align-items-center mt-3">
                 
                    <button className="pagination-btn">
                        <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
                        Previous
                    </button>

                  
                    <div className="d-flex fw-bold pagination-pages">
                        <div className="page active">1</div>
                        <div className="page">2</div>
                        <div className="page">3</div>
                        <div className="page">...</div>
                        <div className="page">8</div>
                        <div className="page">9</div>
                        <div className="page">10</div>
                    </div>

                  
                    <button className="pagination-btn">
                        Next
                        <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Dashboard