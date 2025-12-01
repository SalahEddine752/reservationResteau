import {Link} from 'react-router-dom';

export default function Footer(){
    return(
        <footer className='bg-dark text-white pt-5 pb-3 mt-5'>
            <div className='container'>
                <div className='row gy-4'>
                    <div className='col-12 col-md-6 col-lg-3'>
                        <div className='d-flex align-items-center mb-3'>
                            <img src="/images/image3.jpg" alt="logo" width="40" height="40" className='rounded-circle me-2'/>
                            <h5 className='mb-0'>Saveurs du Monde</h5>
                        </div>
                        <p>Restaurant moderne et convivial.</p>
                    </div>

                    <div className='col-12 col-md-6 col-lg-3'>
                        <h6>Contact</h6>
                        <p><i className='fas fa-phone-alt me-2'></i>+212 00000000</p>
                        <p><i className='fas fa-envelope me-2'></i>contact@resto.ma</p>
                        <p><i className='fas fa-map-marker-alt me-2'></i><a href='https://maps.google.com' target='_blanck' className='text-white'>Voir la carte</a></p>
                    </div>

                    <div className='col-12 col-md-6 col-lg-3'>
                        <h6>Liens rapide</h6>
                        <ul className='list-unstyled'>
                            <li className='nav-item m-2'>
                                <Link className='nav-Link text-decoration-none text-white' to='/'>Accueil</Link>
                            </li>

                            <li className='nav-item m-2'>
                                <Link className='nav-Link text-decoration-none text-white' to='/reserver'>Réserver</Link>
                            </li>

                            <li className='nav-item m-2'>
                                <Link className='nav-Link text-decoration-none text-white' to='/about'>A propos</Link>
                            </li>

                            <li className='nav-item m-2'>
                                <Link className='nav-Link text-decoration-none text-white' to='/contact'>Contact</Link>
                            </li>
                        </ul>
                    </div>

                    <div className='col-12 col-md-6 col-lg-3'>
                        <h6>S'abonner</h6>
                        <form>
                            <input type='email' className='form-control mb-2' placeholder='Votre e-mail'/>
                            <button className='btn btn-outline-light bnt-sm' type='submit'>S'abonner</button>
                        </form>
                        <p className='mt-3'><i className='fas fa-clock me-2'></i>Ouver: 9h-23h</p>
                    </div>
                </div>

                <hr className='test-white mt-4'/>
                <p className='text-center mb-0'>©{new Date().getFullYear()} Resto. Tous les droits réservés.</p>
            </div>
        </footer>
    )
}
