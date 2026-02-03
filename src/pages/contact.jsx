import React from 'react'
import Contact from '../components/contact/contact'
import { Helmet } from 'react-helmet-async'

function ContactPage() {
    return (
        <div>

            <Helmet>
                <title> This is Contact page</title>

            </Helmet>

            <Contact />

        </div>
    )
}

export default ContactPage