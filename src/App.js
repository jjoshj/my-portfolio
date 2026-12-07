
import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route} from "react-router-dom";



import './App.css';
import { Main } from './Main';
import { Navebar } from "./Navebar";
import { Timeline } from "./Time Line/Timeline";
import { Skills } from "./Skills/Skills.js";
import { Project } from "./Skills/Project";
import { Experience } from "./Skills/Experience";
import LinkedInIcon from '@material-ui/icons/LinkedIn';
import MailIcon from '@material-ui/icons/Mail';
import GetAppIcon from '@material-ui/icons/GetApp';

function App() {
  return (
    <div >
        
        <Router>
        <Navebar/>
        
        <Switch>
          <Route exact path="/"> <Main /><Timeline/><Skills/><Experience/><Project/>< Footer/></Route>
          <Route exact path="/about"> <Timeline/></Route>
          <Route exact path="/skills"> <Skills/><Experience/></Route>
          <Route exact path="/project"><Main /><Project/>< Footer/> </Route>
        </Switch>
        
        </Router>
    </div>
  );
}
function Footer(){
  return(
    <div className="footer">
      <a href="https://www.linkedin.com/in/jerry-josh/" target="_blank" rel="noreferrer" > <LinkedInIcon style={{width:"7vh", height:"7vh",color:"#0a66c2"}}/></a>
      <a href="mailto:jerryjosh607@gmail.com?subject=Hey!" target="_blank" rel="noreferrer"><MailIcon style={{width:"7vh", height:"7vh",color:"#be3144"}}/></a>
      <a href="/Jerry_Josh_Resume.pdf" download title="Download Resume"><GetAppIcon style={{width:"7vh", height:"7vh",color:"#02365e"}}/></a>
      
    </div>
  )
}


export default App;
