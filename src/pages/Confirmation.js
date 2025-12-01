import { useLocation,useNavigate } from "react-router-dom";
import { useRef } from "react";

export default function Confirmation(){
    const{state} = useLocation();
    const navigate = useNavigate();
    const ref = useRef();

    if(!state){
        navigate('/reservation');
        return null;
    }

    const handelModifier = () =>{
        navigate('/reserver',{state})
    }

    const handelSupprimer = ()=>{
        alert('Reservation supprimée! ');
        navigate('/reserver');
    }

    const handelDowload = () =>{
        const fileData = `Nom: ${state.nom}\n Email: ${state.email}\n Date: ${state.date}\n`;
        const blob = new Blob([fileData],{type:'text/plain'}) ;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reservation.txt';
        a.click();
        URL.revokeObjectURL(url);
    }

    return(
        <div className="container mt-5 text-center">
            <div ref={ref} className="card p-4 border rounded bg-white shadow" style={{maxWidth:"600px",margin:"auto"}}>
                <div className="d-flex align-items-center mb-4">
                    <img src="/images/image3.jpg" alt="logo" className='img-fluid logo-animation ms-2'
                style={{width:"120px",aspectRatio:"1",borderRadius:"50%",objectFit:"cover",border:"2px solid white"}}/>
                <h2 className="ms-3 mb-0">Saveurs du Monde</h2>
                </div>
                
                <h4 className="mb-3 text-primary">Confirmation de réservation</h4>

                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="mb-3"><i className="fas fa-user me-2 text-primary"></i><strong>Nom:</strong> {state.nom}</h5>
                        <h5 className="mb-3"><i className="fas fa-users me-2 text-info"></i><strong>Nombre de personnes:</strong> {state.personnes}</h5>
                    </div>
                    <h5 className="mb-3"><i className="fas fa-envelope me-2 text-secondary"></i><strong>Email:</strong> {state.email}</h5>
                    <div className="d-flex justify-content-around align-items-center mb-2">
                        <h5 className="mb-3">
                        <i className="fas fa-calendar-alt me-2 text-success"></i><strong>Date:</strong> {state.date} </h5>
                        <h5 className="mb-3"><i className="fas fa-clock me-2 text-warning"></i><strong>Heure:</strong> {state.heure}</h5>
                    </div>
                    
            </div>
        <button onClick={handelModifier} className="btn btn-warning mt-4 me-2"><i className="fas fa-edit"></i></button>
        <button onClick={handelSupprimer} className="btn btn-danger mt-4 me-2"><i className="fa-solid fa-trash"></i></button>
        <button onClick={handelDowload} className="btn btn-success mt-4 me-2"><i className="fas fa-download"></i></button>
        <button onClick={()=>navigate('/reserver')} className="btn btn-secondary mt-4 me-2"><i className="fa-solid fa-rotate-left"></i></button>

    
        </div>
    )
    
}


    //const location = useLocation();
    // const navigate = useNavigate();
    // const {nom,email,date,heure} = location.state || {};

    // if(!nom || !email) {
    //     return (
    //         <div className="text-center mt-5">
    //             <p>Aucune réservation trouvée.</p>
    //             <button className="btn btn-primary" onClick={()=>navigate('/')}> Retour à l'Accueil</button>
    //         </div>
    //     );
    // }

    // return (
    //     <div className="container text-center mt-5">
    //         <h2>Merci pour votre réservation, {nom} !</h2>
    //         <p> Votre réservation est prévue pour le <strong>{date}</strong> à <strong>{heure}</strong>.</p>
    //         <button className="btn btn-success mt-3" onClick={()=>navigate('/')}>Retour à l'accueil</button>
    //     </div>
    // )