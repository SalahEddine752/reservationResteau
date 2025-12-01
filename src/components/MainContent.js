import {useState} from 'react';
import {Link} from "react-router-dom";
import PlatCard from "../components/PlatCard";
import plats from '../pages/platsData';
import VideoSection from "../components/VideoSection";
import Menu from '../components/Menu';

const slides = [
  {
    image:"/images/tenderspoulet.jpg",
    title:"Bienvenue chez Resto",
    description:'Un goux sain et délicieux'
  },
  {
    image:"/images/image5.jpg",
    title:"Produits Frais",
    description:'Qualité assurée pour votre santé'
  },
  {
    image:"/images/resteau1.jpg",
    title:"Ambiance Conviviale",
    description:'Une expérience unique en famille ou entre amis'
  },
];

export default function MainContent(){

    const [search,setSearch] = useState("")
    const platsFiltre = plats.filter(plat=>plat.nom.toLowerCase().includes(search.toLowerCase()))
    return(
        <>
        <div className="mt-0">
    <div
        id="carouselExample"
        className="carousel slide"
        data-bs-ride="carousel"
    >
        {/*Les indicateurs*/ }
        <div className="carousel-indicators" style={{bottom:'-10px'}}>
                    {slides.map((_,index)=>(
                        <button key={index}
                            type="button" 
                            data-bs-target='#carouselDynamic' 
                            data-bs-slide-to={index} 
                            className={index===0?"active":""} 
                            aria-current={index===0?"true":undefined} 
                            aria-label={`Slide ${index+1}`}></button>
                    ))}
        </div> 
        {/*Les slides*/ }
        <div className="carousel-inner">
            {slides.map((slide, index) => (
            <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={index}
            >
            <img
                src={slide.image}
                className="img-fluid rounded w-100"
                alt={slide.title}
                style={{height:"600px",objectFit:"cover",width:"600px"}}
            />
            <div className="carousel-caption d-md-block mx-auto" style={{bottom:'80px',width:"600px"}}>
                <h5>{slide.title}</h5>
                <p>{slide.description}</p>
                <Link to="/reserver" id='boutton' className="btn mt-2">Réserver</Link>
            </div>
            </div>
        ))}
        </div>

        <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
        >
            <span className="carousel-control-prev-icon" />
        </button>

        <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
        >
            <span className="carousel-control-next-icon" />
        </button>
        </div>
    </div>

        {/* Les cards */}
        <div className="container mt-4">
            <h2 className="text-center mb-4">Nos plats</h2>
            <div className="position-relative w-50 mx-auto my-4">
                <input type="text" 
                placeholder="Rechercher un plat..."
                className="form-control pe-5"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                />
                <i className="fas fa-search text-primary position-absolute top-50 end-0 translate-middle-y me-3"></i>
            </div>
            <div className="row">
                {platsFiltre.map(plat=>(
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                <PlatCard key={plat.id} plat={plat}/>
                </div>
                ))}
            </div>
        </div>

        {/* Video */}
        <VideoSection/>

          {/* Menu des offres */}
        <Menu/>
    </> 
    )
}