import {useEffect, useState} from 'react';
import { useNavigate,useLocation } from 'react-router-dom';
import '../App.css'

export default function Reservation(){
    const [formData,setFormData] = useState({
        nom:"",
        email:"",
        date:"",
        heure:"",
        personnes:1
    });
    const location = useLocation();
    useEffect(()=>{
        if(location.state){
            setFormData(location.state)
        }
    },[location.state])
    
    const [errors,setErrors] = useState({});
    
    const navigate = useNavigate(); /* sert à changer de page(naviguer) programmé dans un application, comme un lien mais via du code.*/

    





    const valide = () =>{
        const newErrors = {};

        const nomRegex =  /^[a-zA-ZÀ-ÿ\s'-]{2,}/;
        //const emailRegex = /^[^@]+@[^@]+[̇^@]+/
        if(!nomRegex.test(formData.nom)){
        newErrors.nom = 'Le nom doit contenir uniquement des lettres.'
        }
        if(!formData.email){
            newErrors.email = "Email invalide";
        }
        if(!formData.date){
            newErrors.date = "Veuillez choisir une date valide";
        }
        if(!formData.heure){
            newErrors.heure = "Veuillez choisir une heure valide";
        }
        if(formData.personnes < 1){
            newErrors.personnes = "Minimum une personne.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handelChange = (e) =>{
        setFormData({...formData,[e.target.name]:e.target.value})
    };

    const handelSubmit = (e) =>{
        e.preventDefault();
        if(!valide()) return;
        navigate("/confirmation",{state:formData})
    };

    return(
        <div className='container py-5'>
            <h2 className='mb-4 text-center'>Réserver une table</h2>

            {/* Etapes de réservation */}
            <div className='container text-center mt-5'>
                <h4 className='text-success'>
                        <i className='fas fa-route me-2 text-success'></i>
                        Etapes de réservation
                    </h4>
                <div className='row justify-content-center text-center'>
                    {/* Etape1 */}
                    <div className='col-md-5 mb-4'>
                        <div className='p-4  rounded bg-light shadow-sm step-box'>
                            <h5 className='fw-bold'>Etape 1</h5>
                            <p>Remplissez vos informations personnelles.</p>
                        </div> 
                    </div>
                    {/* Etape2 */}
                    <div className='col-md-5 mb-4'>
                        <div className='p-4 rounded bg-light shadow-sm step-box'>
                            <h5 className='fw-bold'>Etape 2</h5>
                            <p>Confirmez votre réservation</p>
                        </div> 
                    </div>
                    {/* Etape3 */}
                    <div className='col-md-6'>
                        <div className='p-4 rounded bg-light shadow-sm mx-auto step-box'>
                            <h5 className='fw-bold'>Etape 3</h5>
                            <p>Recevez votre confirmation.</p>
                        </div> 
                    </div>


                </div>
            </div>
            <hr/>

            {/* Formulaire de réservation */}
            <form onSubmit={handelSubmit} className='row g-3 mt-5' id='formReserver' style={{maxHeight:"600px"}}>
                    <div className='col-md-6'>
                        <label className='form-label' for="nom">Nom</label>
                        <input 
                            type='text'
                            id="nom" 
                            name='nom' 
                            className= {`form-control ${errors.nom ? "is-invalid" : "" }`} 
                            placeholder='Votre nom' value={formData.nom}
                            onChange={handelChange}/>
                            {errors.nom && <div className='invalid-feedback'>{errors.nom}</div>}
                    </div>

                    <div className='col-md-6'>
                        <label className='form-label' for="email">Email</label>
                        <input 
                            type='email' 
                            id="email"
                            name='email' 
                            className= {`form-control ${errors.email ? "is-invalid" : "" }`} 
                            placeholder='Votre Email' 
                            value={formData.email}
                            onChange={handelChange}/>
                            {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                    </div>
                    <div className='col-md-6'>
                        <label className='form-label' for="date">Date</label>
                        <input 
                            type='date' 
                            id="date"
                            name='date' 
                            className= {`form-control ${errors.date ? "is-invalid" : "" }`} 
                            placeholder='Votre date' 
                            value={formData.date}
                            onChange={handelChange}/>
                            {errors.date && <div className='invalid-feedback'>{errors.date}</div>}
                    </div>
                    <div className='col-md-6'>
                        <label className='form-label' for="heure">Heure</label>
                        <input 
                            type='time'
                            id="heure" 
                            name='heure' 
                            className= {`form-control ${errors.heure ? "is-invalid" : "" }`} 
                            placeholder='Votre Heure préféré' 
                            value={formData.heure}
                            onChange={handelChange}/>
                            {errors.heure && <div className='invalid-feedback'>{errors.heure}</div>}
                    </div>

                    <div className='col-md-6'>
                        <label className='form-label' for="personnes">Nombre du personnes</label>
                        <input 
                            type='number'
                            id="personnes" 
                            name='personnes' 
                            className= {`form-control ${errors.personnes ? "is-invalid" : "" }`} 
                            value={formData.personnes}
                            onChange={handelChange}
                            min="1"
                            max="8"
                            />

                            {errors.personnes && <div className='invalid-feedback'>{errors.personnes}</div>}
                    </div>

                    <div className='col-12'>
                        <button type='submit' className='btn btn-primary w-100'>
                            Réserver
                        </button>
                    </div>   
            </form>
            <hr/>
            {/* Informations sur le réstaurant */}
            <div className='row mb-5 mt-4'>
                <div className='col-md-6'>
                    <h5 className='text-primary'>
                        <i className='fas fa-circle-info me-2 text-warning'></i> 
                        <span style={{textDecoration:"underline"}}>Informations utiles :</span>
                    </h5>
                    <p className='fs-5'>
                        <i className='fas fa-location-dot me-2 text-primary'></i>
                        <strong>Adress: </strong> 123 Rue des .....,Casablanca
                    </p>
                    <p className='fs-5'>
                        <i className='fas fa-phone-alt me-2 text-success'></i>
                        <strong>Téléphone: </strong>+212 600-000000
                    </p>
                    <p className='fs-5'>
                        <i className='fas fa-clock me-2 text-primary'></i>
                        <strong>Heures d'ouverture: </strong> 9h00 - 23h00
                    </p>
                </div>

                {/* Régles de réservation */}
                <div className='col-md-6'>
                    <h5 className='text-danger'>
                        <i className='fas fa-scale-balanced me-2 text-danger'></i> 
                        <span style={{textDecoration:"underline"}}>Règles de réservation</span>
                    </h5>
                    <ul className='list-unstyled ps-3'>
                        <li className='mb-2'>
                            <i className='fa fa-check text-success'></i>
                            Réservation au mois 1h à l'avance.
                        </li>
                        <li className='mb-2'>
                            <i className='fa fa-check text-success'></i>
                            Maximum 8 personnes par réservation.
                        </li>
                        <li className='mb-2'>
                            <i className='fa fa-check text-success'></i>
                            Les enfants doivent être accompagnés d'un adulte.
                        </li>
                        <li className='mb-2'>
                            <i className='fa fa-check text-success'></i>
                            Arrivée obligatoire dans les 15 min après l'heure prévue.
                        </li>
                    </ul>
                </div>
            </div>


        </div>
    )


    
}