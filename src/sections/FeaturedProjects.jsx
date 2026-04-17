import React from 'react'
import Title from '../components/Title'
import Projects from '../components/Projects'
import Line from '../components/Line'

const FeaturedProjects = () => {
    return (
        <div id='Projects' className='pt-2'>
            <Title padding="4" label="The Archive" title="My" subtitle="Projects" description="A showcase of my best work, from full-stack applications to creative experiments" />
            <Projects />
            <Line />
        </div>
    )
}

export default FeaturedProjects