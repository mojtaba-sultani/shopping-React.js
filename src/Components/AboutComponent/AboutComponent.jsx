import React from 'react'
import './AboutComponent.css'
import DetailAbout from './DetailAbout/DetailAbout'
import aboutDatas from '../../Datas/AboutData'
import ContactAndAbout from '../ContactAndAbout';
export default function AboutComponent() {
    const aboutData = aboutDatas;
    return (
        <>
        <ContactAndAbout title="About"/>

            {aboutData.map(item => (

                <DetailAbout image={item.image} Left={item.left} Reverse={item.Reverse} title={item.title} paragraph1={item.paragraph1} paragraph2={item.paragraph2} paragraph3={item.paragraph3} />
            ))}
        </>
    )
}
