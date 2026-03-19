import React from 'react'
import "./Home.css"
export default function Home(props) {
  return (
    <div>
      <h1>Name:{props.name}</h1>
      <header class="header">
        
<div class="card">
  <div class="card-img">
    <img src="https://picsum.photos/300/200" alt="image"/>
  </div>

  <div class="card-content">
    <h2>Product Title</h2>
    <p>This is a modern animated card design using HTML & CSS.</p>
    <button>Buy Now</button>
  </div>
</div>

        <div class="content">
          <h1>Welcome to My Website</h1>
          <p>Modern UI with Animation</p>
        </div>
      </header>

      <section class="cards">
        <div class="card">
          <h2>Card 1</h2>
          <p>This is first card</p>
        </div>

        <div class="card">
          <h2>Card 2</h2>
          <p>This is second card</p>
        </div>

        <div class="card">
          <h2>Card 3</h2>
          <p>This is third card</p>
        </div>
      </section>
    </div>
  );
}
