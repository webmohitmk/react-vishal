import React from 'react'
import About from '../components/about/about'
import Contact from '../components/contact/contact'
import { Helmet } from 'react-helmet-async'

function AboutPage() {
    return (
        <div>
            <Helmet>
                <title> This is about page</title>
                
            </Helmet>

            <About />
            <Contact />

        </div>
    )
}

export default AboutPage