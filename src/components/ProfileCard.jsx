
import "./ProfileCard.css"

export default function ProfileCard(props){
return(
    <div className= "profile-card">
        <img className="my-photo" src={props.src} alt="pic not found"/>

        <h1 className="my-name">{props.myName}</h1>

        <h3 className="title">{props.role}</h3>

        <p className="bio">{props.bio}</p>

        <div className="social-links">
            <a href="https://github.com/Sahniajaykumar">Github</a>
            <a href="">Instagram</a>
            <a href="https://www.linkedin.com/in/ajay-kumar-4a02322b8/">Linkedin</a>
        </div>
    </div>
);
}