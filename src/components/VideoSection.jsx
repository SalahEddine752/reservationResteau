import './VideoSection.css';

const VideoSection = () =>{
    return(
        <div className='video-container'>
            <video className='background-video' autoPlay loop muted>
                <source src='/videos/video.mp4' type='video/mp4'/>
                Your browser does not support the video tag.
            </video>
            <div className='video-overlay'>
                <h1>Bienvenue chez notre restaurant</h1>
                <p>Vivez une expérience culinaire unique avec des saveurs inoubiables.</p>
            </div>
        </div>
    )
}

export default VideoSection;