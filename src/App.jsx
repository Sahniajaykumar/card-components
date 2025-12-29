import ProfileCard from "./components/ProfileCard"
import "./components/App.css"
 function App() {
  return (
    <>
    <h1 className="teamheading">MY TEAM MEMBERS</h1>
    <div className="Main-Parent">
    <ProfileCard 
    myName="Rachna" // String type
    age={25}        // number type
    isPresent={true}
    role="Javascript developer"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmzdzDxiQMjMVuBUgEBZ0ux5O3XygogtaSug&s"
    bio ="Passinate Javascript Developer with 5 years of experience in creating responsive and user-friendly websites"
    />
    <ProfileCard 
     myName="Amresh"
     age={30}
     role="java developer" 
     src="https://www.shutterstock.com/image-photo/isolated-shot-young-handsome-male-260nw-2157606039.jpg"
     bio="Passinate Java Developer with 5 years of experience in creating responsive and user-friendly websites"
     />
    <ProfileCard 
     myName="Amar"
     age={26}
     role="web developer"
     src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?semt=ais_hybrid&w=740&q=80"
     bio="Passinate Web Developer with 5 years of experience in creating responsive and user-friendly websites"
     />
    <ProfileCard 
    myName="Sapna" 
    age={24}
    role ="Pythan developer"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6svUe058rkAf49u4rYFC_csvWMpbytjdYgw&s"
    bio="Passinate Pythan Developer with 5 years of experience in creating responsive and user-friendly websites"
    
    />
    <ProfileCard 
    myName="Pranav" 
    role ="Php developer"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr4C_VAT7z3-NjWGnwPMBSCGk5wdXhJII1Sg&s"
    bio="Passinate Php Developer with 5 years of experience in creating responsive and user-friendly websites"
    />
    <ProfileCard 
    myName="Prabhati"
     role="Springboot developer"
     src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
     bio="Passinate Springboot Developer with 5 years of experience in creating responsive and user-friendly websites"
     />
    </div>
    </>
  );
    
}
export default App
