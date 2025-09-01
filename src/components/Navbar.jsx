import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const { pathname } = useLocation()
  const Item = ({to, children}) => (
    <Link to={to} className={`px-3 py-2 rounded hover:bg-white/10 ${pathname===to ? 'underline' : ''}`}>{children}</Link>
  )
  return (
    <nav className="bg-brand-navy text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src="/logo.svg" alt="Corporate Express logo" className="h-10 w-auto" onError={(e)=>{ e.currentTarget.src="/favicon.ico" }} />{ e.currentTarget.src='/favicon.svg' }} />
        <div className="text-lg md:text-2xl font-semibold">Corporate Express</div>
      </div>
      <div className="flex items-center gap-1">
        <Item to="/">Home</Item>
        <Item to="/services">Services</Item>
        <Item to="/pricing">Pricing</Item>
        <Item to="/blog">Blog</Item>
        <Item to="/contact">Contact</Item>
      </div>
    </nav>
  )
}
