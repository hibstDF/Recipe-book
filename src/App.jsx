import { useState } from 'react'
import Nav from './Components/NavComponent/Nav'
import Sections from './Components/SectionsComponent/Sections'
import Recipes from './Components/RecipesComponent/Recipes'
import { Main } from './data'
import { Salads } from './data'
import { Soups } from './data'
import { Sides } from './data'
import { Desserts } from './data'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav>Recipe Book</Nav>
      <section>

        <Sections>Main Dish</Sections>

        {Main.map((item) => <Recipes key = {item.title} {...item}/>)}

        <Sections>Salads</Sections>

        {Salads.map((item) => <Recipes key = {item.title} {...item}/>)}

        <Sections>Soups</Sections>

        {Soups.map((item) => <Recipes key = {item.title} {...item}/>)}

        <Sections>Sides and Snacks</Sections>

        {Sides.map((item) => <Recipes key = {item.title} {...item}/>)}

        <Sections>Desserts</Sections>

        {Desserts.map((item) => <Recipes key = {item.title} {...item}/>)}
        

        
      </section>
      
    </>
  )
}

export default App
