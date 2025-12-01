import {useState} from "react";

export default function Contact(){
    const [form,setForm] = useState({
        nom:"",
        email:"",
        sujet:"",
        message:""
    });

    const [submitted,setSubmitted] = useState(false)

    const[errors,setErrors] = useState({});

    const validate = ()=>{
        const newErrors = {};
        const nameRegex = /^[a-zA-Z\s]{2,30}/
        const emailRegex = /^[-.]+@([-]+·)+[-]2,4/
        const sujetRegex = /^.{3,50}/
        const messageRegex = /^.10,300/

        if(!nameRegex.test(form.nom)){
            newErrors.nom = 'Le nom doit contenir entre 2 et 30 lettres.'
        }
        if(!emailRegex.test(form.email)){
            newErrors.email = 'Email invalide.'
        }
        if(!sujetRegex.test(form.sujet)){
            newErrors.sujet = 'Le sujet doit contenir au mois 3 caractères.'
        }
        if(!messageRegex.test(form.message)){
            newErrors.message = 'Le message doit contenir entre 10 et 300 caractères.'
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;

    };

    const handelChange = (e) =>{
        setForm({...form,[e.target.name]:e.target.value});
    }

    const handelSubmit = (e) =>{
        e.preventDefault();
        setSubmitted(true);
        if(validate()){
            alert("Message envoyé avec succès !");
            setForm({nom:"",email:"",sujet:"",message:""});
            setErrors({});
        }
    }

    return(
        <section className="container my-5">
            <h2 className="text-center mb-4 text-primary">Contactez-nous</h2>
            {/* Message de bienvenue */}
            <p className="text-center mb-5">
                <i className="fas fa-comment-dots me-2 text-info"></i>
                Nous sommes à votre écoute pour toute question ou réservation.
            </p>
            
                <div className="text-center">
                    {/* Réseaux sociaux */}
                    <div className="mb-4">
                        <h5><i className="fas fa-share-alt me-2 text-primary"></i>Suivez-nous</h5>
                        <a href="#!" rel='noopener noreferrer' target="_blank" className="me-3" style={{color:"gray"}}><i className="fab fa-facebook fa-lg"></i>Facebook</a>
                        <a href="#!" rel='noopener noreferrer' target="_blank" className="me-3 text-danger"><i className="fab fa-instagram fa-lg"></i>Instagram</a>
                        <a href="#!" rel='noopener noreferrer' target="_blank" className="me-3 text-success"><i className="fab fa-whatsapp fa-lg"></i>Whatsapp</a>

                        {/* Bouton de réservation rapid */}
                        <a href="/reserver" className="btn btn-outline-primary me-2 mt-2"><i className="fas fa-calendar-check me-2"></i>Réserver maintenant</a>
                    </div>
                </div>
            

            <form onSubmit={handelSubmit} className="mx-auto" style={{maxWidth:"600px"}}>
                    <div className="mb-3">
                            <label className='form-label'>Nom</label>
                            <input type="text" 
                                name="nom" 
                                className={`form-control ${errors.nom} ? "is-invalid" : ""`}
                                value={form.nom}
                                onChange={handelChange}
                            />
                            {errors.nom && <div className='invalid-feedback'>{errors.nom}</div>}
                    </div>
                    <div className="mb-3">
                            <label className='form-label'>Email</label>
                            <input type="email" 
                                name="email" 
                                className={`form-control ${errors.email} ? "is-invalid" : ""`}
                                value={form.email}
                                onChange={handelChange}
                            />
                            {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Sujet</label>
                        <input type="text"
                            name="sujet"
                            className={`form-control ${errors.sujet} ? "is-invalide" : ""`}
                            value={form.sujet}
                            onChange={handelChange}
                        />
                        {errors.sujet && <div className="invalid-feedback">{errors.sujet}</div>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Message</label>
                        <textarea 
                            name="message"
                            row="4"
                            className={`form-control ${errors.message} ? "is-invalide" : ""`}
                            value={form.message}
                            onChange={handelChange}
                        />
                        {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Envoyer</button>
            </form>

            {submitted && 
            <div className="table-responsive">
                <h4>Détails de Contact</h4>
                <table className="table table-bordered">
                    <tbody>
                        <tr><th>Nom</th><td>{form.nom}</td></tr>
                        <tr><th>Email</th><td>{form.email}</td></tr>
                        <tr><th>Sujet</th><td>{form.sujet}</td></tr>
                        <tr><th>Message</th><td>{form.message}</td></tr>
                    </tbody>
                </table>
            </div>}
                <hr/>

            {/* Carte Google Maps */}
                <div className="mt-5">
                    <h2 className="text-center mb-5 gradiant-text">Voici notre emplacement, si vous voulez le voir sur GPS</h2>
                    <div className="ratio ratio-16x9 shadow-sm border rounded">
                        <iframe src="https://www.google.com/map/...." 
                        title="Localisation"
                        style={{border:0}}
                        allowFullScreen=""
                        loading="lazy"
                        ></iframe>
                    </div>
                </div>
        </section>

        
    )
}