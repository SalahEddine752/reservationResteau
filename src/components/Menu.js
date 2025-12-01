import { useState,useEffect } from "react";

const offres = [
    {
        id:1,
        titre:"Offre spéciale pizza",
        description:"20% de réduction sur toutes les pizzas le mercredi.",
        dateFin: new Date("2025-11-20T22:29:59"),
        image:'/images/pizza1.jpg'
    },
    {
        id:2,
        titre:"Menu déjeuner",
        description:"Menu complet à 45Dh de 12h à 15h tous les jours.",
        dateFin: new Date("2025-12-22T14:59:59"),
        image:'/images/Tacospoulet.jpg'
    },
    {
        id:3,
        titre:"Boisson ofrrete",
        description:"Une boisson offrete pour toute commande de plat principal.",
        dateFin: new Date("2025-12-29T22:29:59"),
        image:'/images/jucefruits.jpg'
    },
]

export default function Promotion(){
    const [now,setNow] = useState(new Date());

    useEffect(()=>{
        const timer = setInterval(()=> setNow(new Date()),1000);
        return () => clearInterval(timer)
    },[])

    const getTimeLeft = (dateFin)=>{
        const diff = dateFin - now;
        if(diff <=0) return "Expiré";

        const jours = Math.floor(diff / (1000 * 60 *60 *24));
        const heures = Math.floor((diff / (1000 * 60 *60)) %  24);
        const minutes = Math.floor((diff / (1000 * 60 )) % 60);
        const secondes = Math.floor((diff / 1000) % 60);

        return `${jours} j ${heures} h ${minutes} m ${secondes} s`;
    };

    return (
        <section className="p-4">
            <h2 className="text-center text-primary mb-5"> Offres et Promotions</h2>
            <div className="row">
                {offres.map(({id,titre,description,dateFin,image}) => (
                    <div key={id} className="col-12 col-md-6 col-lg-4 mb-4">
                        <div className="card h-100 shadow-sm border-0">
                            <div className="position-relative" style={{overflow:"hidden",height:"200px"}}>
                                <img src={image} alt={titre} className="card-img-top img-fluid" style={{objectFit:'cover',width:'100%',height:'100%'}}/>
                                <div className="position-absolute bottom-0 start-0 w-100 text-white p-3" style={{background:'rgba(0,0,0,0.5)'}}>
                                    <h5 className="card-title mb-1">{titre}</h5>
                                    <small> Fin dans: {getTimeLeft(dateFin)}</small>
                                    
                                </div>
                            </div>
                            <div className="card-body">
                                <p className="card-text">{description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )

}