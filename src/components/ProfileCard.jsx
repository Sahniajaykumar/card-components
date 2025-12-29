
import "./ProfileCard.css"

export default function ProfileCard({src, myName,role,bio,isPresent,age=22}){
return(
    <div className= "profile-card">
        <img className="my-photo" src={src} alt="pic not found"/>

        <h1 className="my-name">{myName}</h1>
        <h2>{age}</h2>

        <h3 className="title">{role}</h3>

        <p className="bio">{bio}</p>

        {isPresent ? <p>is available</p> : <p>is not available</p>}

        <div className="social-links">
            <a href="https://github.com/Sahniajaykumar">Github</a>
            <a href="">Instagram</a>
            <a href="https://www.linkedin.com/in/ajay-kumar-4a02322b8/">Linkedin</a>
        </div>
    </div>
);
}