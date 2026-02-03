import React from 'react'
import Services from '../components/services/services'
import Contact from '../components/contact/contact'
import { Helmet } from 'react-helmet-async'
function ServicesPage() {
  return (
    <div>
        <Helmet>
            <title>This is services page</title>
            <meta name='description' content='services page tgc animatio and india' />
        </Helmet>
        <Services />
        <Contact />
    </div>
  )
}

export default ServicesPage