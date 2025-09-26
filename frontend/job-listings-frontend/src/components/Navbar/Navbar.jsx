import React, { useState } from 'react'
import './navbar.css'

export default function Navbar({ onPostClick }) {

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <span>Actuary List</span>
        </div>

        <div className="navbar-right">
          <a href="#">About</a>
          <a href="#">Blog</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onPostClick(); }}>
            Post A Job
          </a>

          <a href="#" className="cta-button">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M16 12H8m0 0l4-4m-4 4l4 4m8-12H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z" />
            </svg>
            Get Free Job Alerts
          </a>
        </div>
      </nav>
    </>
  )
}
