import React from 'react'

import Hero from '../components/hero'
import Services from '../components/services/services'

import About from '../components/about/about'
import Contact from '../components/contact/contact'
import { Helmet } from 'react-helmet-async'
import IndustriesSection from '../components/industries'


function Home() {
    return (
        <>

            <Helmet>
                <title> This is Home page</title>

            </Helmet>

            <Hero />
            <IndustriesSection />
            <Services />
            <About />
            <Contact />


        </>
    )
}

export default Home