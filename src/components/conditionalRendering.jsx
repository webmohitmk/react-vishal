import React from 'react';
import Home from '../pages/home';
import Header from './header';
import Footer from './footer';

//conditioanl rendering using if statement
// const ConditionalRendering = ({isLoggedIn}) => {
//  if(isLoggedIn){
//    return  (
//         <>
//         <Header />
//         </>
//     )
//  }else{
//     return  (
//         <>
//         <h1> Please Login </h1>
//         <button> Login Now</button>
//         </>
//     )
//  }
// }

//conditional rendering using ternary operator expression ? "true" : "false"
// const ConditionalRendering = ({isLoggedIn}) => {
//  return(
//     isLoggedIn ? <Home /> : <Footer />

//  )
// }

//conidtional rendering using && operator 
const ConditionalRendering = ({hasNotification}) => {
return(
    <div>
         {  hasNotification &&  <p>You have received a new message</p> } 
          
    </div>
)
}

export default ConditionalRendering