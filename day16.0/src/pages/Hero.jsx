import React from 'react'
import hero from './../assets/hero1.png'


export default function Hero() {
  return (
    <div>
         <section id='hero'>
        <img src={hero} alt="" />
        <h1>This is hero section</h1>
        <p>Welcome to our website! Discover our services and learn about us.</p>

      </section>
      
    </div>
  )
}
