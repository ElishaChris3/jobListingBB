import React from 'react'
import './filters.css'

const Filters = ({ filters, setFilters }) => {
  return (
    <section className="filters-hero">
      {/* Headings */}
      <div className="filters-heading">
        <h1>Find Handpicked Actuarial Jobs</h1>
        <h2>That Match Your Expertise</h2>
        <p>With 300+ open roles and 50 new jobs posted weekly, your dream job is just a click away.</p>
      </div>

      {/* Search bar */}
      <div className="filters-search">
        <input
          type="text"
          placeholder="Enter Keyword or Job Title or Location"
          value={filters.keyword || ""}
          onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
        />

        <button className="search-btn">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
          </svg>
          Search Jobs
        </button>
      </div>

      {/* Dropdowns */}
      <div className="filters-dropdowns">
        <select
          value={filters.job_type || ""}
          onChange={(e) => setFilters({ ...filters, job_type: e.target.value })}
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>

        <select
          value={filters.sort || "date_desc"}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
        >
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
        </select>
      </div>
    </section>
  )
}

export default Filters
