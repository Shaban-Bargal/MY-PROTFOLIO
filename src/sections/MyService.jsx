import React from 'react'
import Title from '../components/Title'
import Services from '../components/Services'
import Line from '../components/Line'

const MyService = () => {
    return (
        <div id='Services' className='pt-1.5'>
            <Title label="What I Do" title="My" subtitle="Services" padding="1" description="End-to-end solutions that connect powerful backend systems with elegant user interfaces" />
            <Services />
            <Line />
        </div>
    )
}

export default MyService