import {useState} from 'react';
import './Platcard.css';

const PlatCard = ({plat})=>{
    const [showDescription,setshowDescription] = useState(false);

    return (
        <div className='card h-100 plat-card shadow-sm'>
            <img src={plat.image} className='card-img-top plat-img' alt={plat.nom}/>
            <div className='card-body'>
            <h5 className='card-title'>{plat.nom}</h5>
            <div className='d-flex justify-content-between align-items-center mt-2'>
            {/* Stars */}
            <div className='text-warning'>
                {[...Array(5)].map((_,i)=>(
                    <i key={i} className={`fas fa-star ${i<plat.rating ? 'text-warning' : 'text-muted'}`} style={{fontSize:'1rem'}}></i>
                ))}
            </div>

            <p className='text-success fw-bold' style={{lineHeight:'1.5',margin:0}}>
                <i className='fas fa-money-bill-wave me-2'></i>
                {plat.prix} MAD
            </p>
            </div>
            {/* Button pour afficher discription */}
            <button className='btn btn-sm btn-outline-primary mt-3' onClick={()=>setshowDescription(!showDescription)}>
                {showDescription?'Cacher':'Voir plus'}
            </button>

            {/* Description */}

            {showDescription && (<p className='card-text' mt-2>{plat.description}</p>)}
            </div>
        </div>
    )
}

export default PlatCard;