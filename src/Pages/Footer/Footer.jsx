import "./Footer.css"
import React from "react"
// Importing Icons
import FavoriteIcon from '@mui/icons-material/Favorite';
import { FaLinkedin } from "react-icons/fa";
import GitHubIcon from '@mui/icons-material/GitHub';
import FacebookIcon from '@mui/icons-material/Facebook';
import fiverIcon from "../../assets/images/removeBjFiver.png"
import upworkIcon from "../../assets/images/upworkImg.webp"
export default function Footer() {
    return (
        <>
            <footer id="footer">
                <p>Copyright © 2024 All rights reserved | This template is made <FavoriteIcon className="heartIcon" /> by Hamza Bin Nasir</p>
                <div className="footerIcoContainer">
                    <div className="iconDiv">
                        <a className="footerLink" href="https://www.linkedin.com/in/hamza-nasir-183a4637b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><FaLinkedin className="footerIcon" /></a>
                    </div>
                    <div className="iconDiv">
                        <a className="footerLink" href="https://github.com/hamzabinnasir"><GitHubIcon className="footerIcon" /></a>
                    </div>
                    <div className="iconDiv">
                        <a className="footerLink" href="https://www.facebook.com/share/1HtH5oWVcy/"><FacebookIcon className="footerIcon" /></a>
                    </div>
                    <div className="iconDiv">
                        <a className="footerLink" href="https://www.fiverr.com/syedhassan9408/build-or-rebuild-website-custom-website-development-as-full-stack-developer"><img className="footerIconImg fiverrIcon" src={fiverIcon} alt="no img" /></a>
                    </div>
                    <div className="iconDiv">
                        <a className="footerLink" href="https://www.upwork.com/freelancers/~0137079586220a9b25"><img className="footerIconImg upworkIcon" src={upworkIcon} alt="no img" /></a>
                    </div>
                </div>
            </footer>
        </>
    )
}