import React from 'react'
import './Sidebar.css'
import logo from './assets/fusionbanking.png'
import { faChartBar, faCreditCard, faEnvelopeOpen, faFileLines, faFolder, faHouse, faLayerGroup, faLifeRing, faList, faPhoneVolume, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { LuLayers } from "react-icons/lu";
import { PiPhoneCallBold } from "react-icons/pi";
function Sidebar() {
    return (
        <>

            <aside className='d-flex justify-conten-center align-items-center flex-column bg-light'>
                <img src={logo} alt="logo"  height={"70px"} width={"130px"}/>




                <div className="top-icons">

                    <div className="icons">
                        <FontAwesomeIcon icon={faHouse} style={{color: "#565a61ff",}} />
                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faUser} style={{color:"#565a61ff"}} />
                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faEnvelopeOpen} style={{color:"#565a61ff"}} />
                    </div>
                    <div className="icons">
                        <PiPhoneCallBold color='#565a61ff' className='me-2'  size={20} />

                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faFileLines} style={{color:"#565a61ff"}} />
                    </div>
                    <div className="icons">
                        <LuLayers color='#565a61ff' className='me-2'  size={20}/>
                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faList} style={{color:"#565a61ff"}} />
                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faChartBar} style={{color:"#565a61ff"}} />
                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faCreditCard} style={{color:"#565a61ff"}} />
                    </div>
                </div>


                <div className="bottom-icons" style={{marginTop:"300px"}}>

                    <div className="icons">
                        <FontAwesomeIcon icon={faFolder} style={{color:"#565a61ff"}} />
                    </div>
                    <div className="icons">
                        <FontAwesomeIcon icon={faLifeRing} style={{color:"#565a61ff"}} />
                    </div>
                </div>

            </aside>


        </>
    )
}

export default Sidebar