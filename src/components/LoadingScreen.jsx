import './LoadingScreen.css';


export default function LoadingScreen(){  
    return(
        <div className='loading-screen'>
            <img 
            src='/images/image3.jpg' 
            alt="logo" 
            className='img-fluid logo-animation'
            style={{width:"120px",aspectRatio:"1",borderRadius:"50%",objectFit:"cover",border:"2px solid white"}}
            />
            <h2 className='welcome-text'>Bienvenue dans votre restaurant préféré</h2>
        </div>
    )
};