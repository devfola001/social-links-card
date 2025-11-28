

const Top = () => {
    return (
        <div className="textPart">
            <h1>Jessica Randall</h1>
            <h2 className="h2">London, United Kingdom</h2>
            <p>"Front-end developer and avid reader".</p>
            <ul className="social-links">
                <li><a href="about">GitHub</a></li>
                <li><a href="about">Frontend Mentor</a></li>
                <li><a href="about">Linkedin</a></li>
                <li><a href="about">Twitter</a></li>
                <li><a href="about">Instagram</a></li>
            </ul>
        </div>
    )
}

function Desktop () {
    return (
        <div className="main">
            <div className="container">
                <img
                    className="desktop"
                    src="/assets/images/avatar-jessica.jpeg"
                    alt="Jessica Randall"
                />
                <Top />
            </div>
        </div>
    )
}

export default Desktop