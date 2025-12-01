import React, {useEffect,useState } from "react";
import LoadingScreen from '../components/LoadingScreen';
import MainContent from '../components/MainContent';



function Home() {
   const [showLoading,setShowLoading] = useState(false)
   useEffect(()=>{
    const alreadySeen = sessionStorage.getItem("homeAnimationShow")
    if(!alreadySeen){
      setShowLoading(true)
      const timer = setTimeout(()=>{
        sessionStorage.setItem("homeAnimationShow",'true')
        setShowLoading(false)
      },3000)
      return ()=>clearTimeout(timer)
    }
   },[])
  // const [animationDone,setAnimationDone] = useState(false)

  
 
  return (
    <>
    {showLoading ? (<LoadingScreen/>):(<MainContent/>)}
    </>
    
        
  // MainContent contient tout le contenu de la pages Home
          
  );
}

export default Home;



































