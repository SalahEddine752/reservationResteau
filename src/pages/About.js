import React from 'react'

export default function About() {
        const points = [
            "Ingrédients frais et locaux à 100%",
            "Equipe professionnelle et expérimentée en cuisine",
            "Ambiance familiale et conviviale",
            "Service client excellent et rapide",
            "Grande variété de plats pour tous les goûts",
            "Prix abordables avec une haute qualité",
            "Restaurant primé localement",
            "Emplacement stratégique et facile d'accès",
            "Respect de nos recettes traditionnelles authentiques",
            "Engagement envers la propreté et la sécurité sanitaire aux plus hauts standars"
        ];

        const chefs = [
            {
                nom: "Chef Amine",
                specialite:"Cuisine marocaine",
                description:"Expert des tajines et des recettes traditionnelles.",
                socials:{
                    facebook:"#",
                    instagram:"#",
                }
            },
            {
                nom: "Chef Rachid",
                specialite:"Pâtesserie traditionnelle",
                description:"Maîtrise des gâteaux marocaine et des desserts raffinés.",
                socials:{
                    facebook:"#",
                    instagram:"#",
                }
            },
            {
                nom: "Chef Laila",
                specialite:"Plats internationaux",
                description:"Fusion entre cuisine locale et goûts du monde.",
                socials:{
                    facebook:"#",
                    instagram:"#",
                }
            }
        ]

return (
    <section className='container py-5'>
        <h2 className='text-center mb-4'> 
            <i className='fas fa-concierge-bell me-2' style={{color:"#f1c40f"}}></i>A propos de notre restaurant
        </h2>

        <div className='row mb-5'>
            <div className='col-md-6'>
                <img src='/images/image1.jpg' alt='Notre restaurant' className='img-fluid rounded' style={{height:"400px",objectFit:"cover",width:"600px"}}/>
            </div>

            <div className='col-md-6 d-flex flex-column justify-content-center'>
                <h4 className='mt-3'>
                    <i className='fas fa-book-open me-2'style={{color:"#b87333"}}></i>
                    Notre histoire
                </h4>
                <p>Depuis 2022, notre restaurant offre une cuisine marocaine 
                    authentique dans une ambiance chaleureuse. Nous mettons en
                    avant la qualité, la fraîcheur et la passion culinaire.
                </p>
            </div>
        </div>

        <div className='row text-center mb-4'>
            <div className='col-md-4'>
                <i className='fas fa-utensils fa-2x mb-2' style={{color:"#3eb489"}}></i>
                <h5>Produits frais</h5>
                <p>Ingrédients locaux et 100% naturels.</p>
            </div>

            <div className='col-md-4'>
                <i className='fas fa-users fa-2x text-primary mb-2'></i>
                <h5>Equipe professionnelle</h5>
                <p>Un personnel qualité à votre service.</p>
            </div>

            <div className='col-md-4'>
                <i className='fas fa-star fa-2x mb-2' style={{color:"#f4a261"}}></i>
                <h5>Expérience unique</h5>
                <p>Une ambiance conviviale et familiale.</p>
            </div>
        </div>

        {/* Nos chefs */}
        <div className='container my-5'>
            <h2 className='text-center mb-4'> Nos chefs</h2>
            <div className='row justify-content-center'>
                    {chefs.map((chef,idx)=>(
                        <div key={idx} className='col-12 col-sm-6 col-md-4 col-lg-3 mb-4'>
                            <div className='card text-center shadow-sm border-0 p-3 h-100'>
                                <div className='mb-3'>
                                    <i 
                                    className='fas fa-user fa-3x text-primary bg-light rounded-circle p-3'
                                    style={{width:"80px",height:"80px"}}
                                    >
                                    </i>
                                </div>
                                <h5 className='fw-bold'>{chef.nom}</h5>
                                <p className='text-muted'>{chef.specialite}</p>
                                <small className='text-secondary d-block mb-3'>{chef.description}</small>
                                <div>
                                    <a href={chef.socials.facebook} rel='noopener noreferrer' className='text-primary me-3' target='_blank'>
                                        <i className='fab fa-facebook fa-lg'></i>
                                    </a>
                                    <a href={chef.socials.instagram} rel='noopener noreferrer' className='text-danger' target='_blank'>
                                        <i className='fab fa-instagram fa-lg'></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
        </div>


        {/* Pourquoi ils nous ont choisis ? */}
        <div className='container my-5'>
            <h2 className='text-center mb-4'> Pourquoi ils nous ont choisis ?</h2>

            <div className='row'>
                <div className='col-12 col-md-6'>
                    <ul className='list-group list-group-flush'>
                        {points.slice(0,5).map((point,index) => (<li key={index} className='list-group-item'>
                            <i className='fas fa-check-circle text-success me-2'></i>
                            {point}
                        </li>))}
                    </ul>
                </div>

                <div className='col-12 col-md-6'>
                    <ul className='list-group list-group-flush'>
                        {points.slice(5).map((point,index) => (<li key={index + 5} className='list-group-item'>
                            <i className='fas fa-check-circle text-success me-2'></i>
                            {point}
                        </li>))}
                    </ul>
                </div>
            </div>

        </div>
    </section>

)
}
