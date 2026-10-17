import React from 'react'
import Navigation from '../component/Nav/Navigation'
import Card from '../component/card/Card'
import styles from '../pages/Home.module.css'

export default function Home() {
    // Sample data for the card component
    const sampleData=[
        { name:"Bikesh Suwal",email:"bikeshsuwal@gmail.com",review:"This is a great product!",rating:5},
        { name:"Bikesh Suwal",email:"bikeshsuwal@gmail.com",review:"This is a great product!",rating:5},
        { name:"Bikesh Suwal",email:"bikeshsuwal@gmail.com",review:"This is a great product!",rating:5},
        { name:"Bikesh Suwal",email:"bikeshsuwal@gmail.com",review:"This is a great product!",rating:5}

    ]
        
    
  return (
    
    <div>
        <Navigation/>
      <h1 className={styles.title}>Welcome to My App</h1>
      {/* <p>This is the home page of the applicaiton</p> */}
      {/* <Card data={{name:"Nikesh Suwal", email:"suwalnikesh36@gmail.com",
        review:"This is a great product!",rating:5 }}/> */}

        <div className={styles.customers}>

        
        {sampleData.map((item, index)=>(
            <Card key={index} data={item}/>
        ))}
        </div>
      <p>Explore our features and services.</p>
    </div>
  )
}
