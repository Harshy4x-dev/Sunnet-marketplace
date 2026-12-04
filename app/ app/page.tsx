
"use client";

import { useMemo, useState } from "react";
import {
  Search, Menu, ShoppingBag, User, MapPin, Heart,
  PlusCircle, Car, Smartphone, Home, Shirt, Sparkles,
  Wrench, Briefcase, ChevronRight, Megaphone, X,
  Camera, MessageCircle, Store
} from "lucide-react";

const categories = [
  { name: "All", icon: ShoppingBag },
  { name: "Electronics", icon: Smartphone },
  { name: "Fashion", icon: Shirt },
  { name: "Vehicles", icon: Car },
  { name: "Properties", icon: Home },
  { name: "Beauty", icon: Sparkles },
  { name: "Services", icon: Wrench },
  { name: "Jobs", icon: Briefcase },
];

const initialAds = [
  { id: 1, title: "Samsung Galaxy S24 Ultra", price: 1250000, category: "Electronics", location: "Lagos", type: "Product", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700", featured: true },
  { id: 2, title: "Premium Streetwear Collection", price: 35000, category: "Fashion", location: "Abuja", type: "Product", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=700", featured: false },
  { id: 3, title: "Mercedes-Benz C300", price: 18500000, category: "Vehicles", location: "Lagos", type: "Product", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=700", featured: true },
  { id: 4, title: "Modern 2 Bedroom Apartment", price: 2500000, category: "Properties", location: "Lekki, Lagos", type: "Service", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700", featured: false },
  { id: 5, title: "Luxury Skincare Set", price: 45000, category: "Beauty", location: "Ikeja, Lagos", type: "Product", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700", featured: false },
  { id: 6, title: "Professional Plumbing Services", price: 15000, category: "Services", location: "Surulere, Lagos", type: "Service", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700", featured: false },
  { id: 7, title: "Apple MacBook Pro", price: 2100000, category: "Electronics", location: "Port Harcourt", type: "Product", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700", featured: true },
  { id: 8, title: "Designer Sneakers", price: 65000, category: "Fashion", location: "Lagos", type: "Product", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700", featured: false },
];

export default function HomePage() {
  const [ads, setAds] = useState(initialAds);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("");
  const [modal, setModal] = useState(false);
  const [menu, setMenu] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("All listings");

  const filtered = useMemo(() => ads.filter(ad => {
    const matchesSearch = ad.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || ad.category === category;
    const matchesLocation = !location || ad.location.toLowerCase().includes(location.toLowerCase());
    const matchesTab = activeTab === "All listings" || (activeTab === "Products" && ad.type === "Product") || (activeTab === "Services" && ad.type === "Service");
    return matchesSearch && matchesCategory && matchesLocation && matchesTab;
  }), [ads, search, category, location, activeTab]);

  function postAd(formData: FormData) {
    const title = String(formData.get("title") || "");
    const price = Number(formData.get("price"));
    const cat = String(formData.get("category") || "Electronics");
    const place = String(formData.get("location") || "Nigeria");
    const type = String(formData.get("type") || "Product");
    if (!title.trim() || price <= 0) return;
    setAds(prev => [{
      id: Date.now(),
      title,
      price,
      category: cat,
      location: place,
      type,
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700",
      featured: false
    }, ...prev]);
    setModal(false);
    setCategory("All");
    setActiveTab("All listings");
    setSearch("");
  }

  const money = (price: number) => "₦" + price.toLocaleString("en-NG");

  return (
    <main className="min-h-screen bg-[#f8faf8] text-gray-900">
      <div className="bg-[#159447] text-white text-center py-2 text-xs font-medium">
        Welcome to SUNNET — Your marketplace, your opportunity!
      </div>

      <header className="bg-white sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <a href="#" className="text-3xl font-black tracking-tight">
            SUNNET<span className="text-[#f58220]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            <a href="#" className="text-[#159447]">Home</a>
            <a href="#categories" className="hover:text-[#159447]">Categories</a>
            <a href="#listings" className="hover:text-[#159447]">Explore Ads</a>
            <a href="#about" className="hover:text-[#159447]">About</a>
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => setModal(true)} className="hidden sm:flex items-center gap-2 bg-[#f58220] text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-orange-600">
              <PlusCircle size={17}/> Post an Ad
            </button>
            <button onClick={() => setMenu(!menu)} className="md:hidden p-2" aria-label="Toggle menu">
              <Menu/>
            </button>
            <button className="hidden sm:flex items-center gap-2 border rounded-xl px-3 py-3 text-sm font-semibold">
              <User size={17}/> Account
            </button>
          </div>
        </div>

        {menu && <div className="md:hidden border-t p-4 grid gap-4 text-sm font-semibold">
          <a href="#">Home</a>
          <a href="#categories">Categories</a>
          <a href="#listings">Explore Ads</a>
          <button onClick={() => setModal(true)} className="text-left text-[#f58220]">Post an Advertisement</button>
        </div>}
      </header>

      <section className="bg-gradient-to-br from-[#fff4e9] via-white to-[#e9f7ee]">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white text-[#159447] px-4 py-2 rounded-full text-xs font-bold shadow-sm">
              <Sparkles size={15}/> NIGERIA'S MARKETPLACE
            </span>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mt-6">
              Buy. Sell. <span className="text-[#f58220]">Advertise.</span>
              <br/>Everything starts here.
            </h1>
            <p className="text-gray-600 mt-5 text-base md:text-lg max-w-xl leading-relaxed">
              Discover amazing products, find trusted services and grow your business. SUNNET connects buyers and sellers in one place.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-3 mt-9 max-w-4xl flex flex-col md:flex-row gap-2">
            <div className="flex items-center gap-3 px-3 flex-1">
              <Search className="text-[#159447]"/>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="What are you looking for?" className="w-full py-3 outline-none text-sm"/>
            </div>
            <div className="flex items-center gap-2 px-3 border-t md:border-t-0 md:border-l">
              <MapPin size={19} className="text-[#159447]"/>
              <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" className="w-full md:w-32 py-3 outline-none text-sm"/>
            </div>
            <button onClick={() => document.getElementById("listings")?.scrollIntoView({behavior:"smooth"})} className="bg-[#159447] text-white rounded-xl px-8 py-3 font-bold hover:bg-green-700">
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mt-6 text-sm text-gray-600">
            <span className="font-bold">Popular:</span>
            {["Phones", "Cars", "Apartments", "Fashion"].map(item =>
              <button key={item} onClick={() => {setSearch(item === "Phones" ? "Samsung" : item === "Cars" ? "Mercedes" : item === "Apartments" ? "Apartment" : "Fashion"); document.getElementById("listings")?.scrollIntoView({behavior:"smooth"});}} className="hover:text-[#159447] underline underline-offset-4">{item}</button>
            )}
          </div>
        </div>
      </section>

      <section id="categories" className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-[#159447] font-bold text-xs uppercase tracking-widest">Explore SUNNET</p>
            <h2 className="text-2xl md:text-3xl font-black mt-2">Browse Categories</h2>
          </div>
          <span className="text-sm text-gray-500 hidden sm:block">Find exactly what you need</span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
          {categories.map(({name, icon: Icon}) => (
            <button key={name} onClick={() => {setCategory(name); document.getElementById("listings")?.scrollIntoView({behavior:"smooth"});}} className={`rounded-2xl p-4 flex flex-col items-center gap-3 border transition hover:-translate-y-1 hover:shadow-md ${category === name ? "bg-[#eaf6ee] border-[#159447]" : "bg-white border-gray-100"}`}>
              <span className="bg-[#fff1e4] text-[#f58220] p-3 rounded-xl"><Icon size={23}/></span>
              <span className="text-[11px] sm:text-xs font-bold text-center">{name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="rounded-3xl overflow-hidden bg-[#159447] text-white p-7 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-green-100">Grow your business with SUNNET</span>
            <h2 className="text-3xl md:text-4xl font-black mt-3">Have something to sell?</h2>
            <p className="text-green-50 mt-3 max-w-lg">Reach more customers. Advertise your products, goods or services and put your business in front of buyers.</p>
            <button onClick={() => setModal(true)} className="mt-6 bg-[#f58220] hover:bg-orange-600 px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2">
              <Megaphone size={18}/> Start Advertising <ChevronRight size={18}/>
            </button>
          </div>
          <div className="hidden md:flex bg-white/10 rounded-full p-10">
            <Store size={100} strokeWidth={1.2}/>
          </div>
        </div>
      </section>

      <section id="listings" className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-7">
          <div>
            <p className="text-[#159447] font-bold text-xs uppercase tracking-widest">Discover great deals</p>
            <h2 className="text-2xl md:text-3xl font-black mt-2">Explore Advertisements</h2>
          </div>
          <button onClick={() => setModal(true)} className="sm:hidden bg-[#f58220] text-white rounded-xl px-4 py-3 font-bold text-sm">+ Post an Ad</button>
        </div>

        <div className="flex flex-wrap gap-2 mb-7">
          {["All listings", "Products", "Services"].map(tab =>
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-2.5 rounded-full text-sm font-bold ${activeTab === tab ? "bg-[#159447] text-white" : "bg-white border text-gray-600"}`}>{tab}</button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center bg-white rounded-2xl p-12 border">
            <Search size={35} className="mx-auto text-gray-300"/>
            <h3 className="font-bold text-lg mt-4">No advertisements found</h3>
            <p className="text-gray-500 text-sm mt-2">Try another search or category.</p>
            <button onClick={() => {setSearch("");setLocation("");setCategory("All");setActiveTab("All listings");}} className="mt-5 text-[#159447] font-bold">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(ad => (
              <article key={ad.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition group">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img src={ad.image} alt={ad.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300"/>
                  {ad.featured && <span className="absolute top-3 left-3 bg-[#f58220] text-white text-[10px] font-black px-2 py-1 rounded-md">FEATURED</span>}
                  <button onClick={() => setFavorites(prev => prev.includes(ad.id) ? prev.filter(id => id !== ad.id) : [...prev, ad.id])} aria-label="Save listing" className="absolute top-3 right-3 bg-white rounded-full p-2 shadow">
                    <Heart size={17} fill={favorites.includes(ad.id) ? "#f58220" : "none"} className={favorites.includes(ad.id) ? "text-[#f58220]" : "text-gray-500"}/>
                  </button>
                </div>
                <div className="p-3 sm:p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-[#159447]">{ad.category} · {ad.type}</span>
                  <h3 className="font-bold text-sm mt-2 line-clamp-2 min-h-10">{ad.title}</h3>
                  <p className="text-[#f58220] font-black text-base mt-2">{money(ad.price)}</p>
                  <p className="text-gray-500 text-xs mt-2 flex items-center gap-1"><MapPin size={13}/>{ad.location}</p>
                  <a href={`https://www.google.com/search?q=${encodeURIComponent(ad.title + " " + ad.location)}`} target="_blank" rel="noreferrer" className="mt-4 w-full border border-[#159447] text-[#159447] hover:bg-[#159447] hover:text-white rounded-lg py-2.5 text-xs font-bold flex items-center justify-center gap-2">
                    View Advertisement <ChevronRight size={14}/>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="about" className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-3 gap-8 text-center">
          <div><Store className="mx-auto text-[#159447]" size={30}/><h3 className="font-black mt-3">For Every Seller</h3><p className="text-gray-500 text-sm mt-2">Individuals, shops and businesses can advertise.</p></div>
          <div><Megaphone className="mx-auto text-[#f58220]" size={30}/><h3 className="font-black mt-3">Promote Your Business</h3><p className="text-gray-500 text-sm mt-2">Showcase your products, goods and services.</p></div>
          <div><MessageCircle className="mx-auto text-[#159447]" size={30}/><h3 className="font-black mt-3">Connect With Buyers</h3><p className="text-gray-500 text-sm mt-2">Help customers discover what you offer.</p></div>
        </div>
      </section>

      <footer className="bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col sm:flex-row justify-between gap-6">
          <div>
            <div className="text-3xl font-black">SUNNET<span className="text-[#f58220]">.</span></div>
            <p className="text-gray-400 text-sm mt-3">Buy. Sell. Advertise. Everything starts here.</p>
          </div>
          <div className="text-sm text-gray-400">
            <p className="font-bold text-white mb-3">Explore</p>
            <a href="#categories" className="block mb-2">Categories</a>
            <a href="#listings" className="block mb-2">Advertisements</a>
            <button onClick={() => setModal(true)} className="block">Post an Ad</button>
          </div>
        </div>
        <div className="border-t border-white/10 text-center py-5 text-xs text-gray-500">© {new Date().getFullYear()} SUNNET. All rights reserved.</div>
      </footer>

      {modal && <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setModal(false)}>
        <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-5">
            <div><h2 className="text-2xl font-black">Post an Advertisement</h2><p className="text-sm text-gray-500 mt-1">Add your product or service to SUNNET.</p></div>
            <button onClick={() => setModal(false)} aria-label="Close"><X/></button>
          </div>
          <form action={postAd} className="grid gap-4">
            <label className="text-sm font-bold">Advertisement title<input name="title" required placeholder="What are you selling or offering?" className="w-full border rounded-xl p-3 mt-2 font-normal outline-[#159447]"/></label>
            <label className="text-sm font-bold">Price in Naira<input name="price" type="number" min="1" required placeholder="e.g. 50000" className="w-full border rounded-xl p-3 mt-2 font-normal outline-[#159447]"/></label>
            <label className="text-sm font-bold">Listing type<select name="type" className="w-full border rounded-xl p-3 mt-2 bg-white font-normal"><option>Product</option><option>Service</option></select></label>
            <label className="text-sm font-bold">Category<select name="category" className="w-full border rounded-xl p-3 mt-2 bg-white font-normal">{categories.slice(1).map(c => <option key={c.name}>{c.name}</option>)}</select></label>
            <label className="text-sm font-bold">Location<input name="location" required placeholder="e.g. Ikeja, Lagos" className="w-full border rounded-xl p-3 mt-2 font-normal outline-[#159447]"/></label>
            <p className="text-xs text-gray-500">This is a local preview. Your advertisement will appear on this page, but is not yet saved to an online database.</p>
            <button type="submit" className="bg-[#159447] text-white rounded-xl p-4 font-bold hover:bg-green-700">Publish Advertisement</button>
          </form>
        </div>
      </div>}
    </main>
  );
}
