export const SearchFilter = ({ search, setSearch, filter, setFilter,countries,setCountries }) => {

 const handleInputChange =(e)=>{
    e.preventDefault()
     setSearch(e.target.value)
 }
 const handleSelectChange =(e)=>{
    e.preventDefault()
    setFilter(e.target.value)
 }

 const sortCountries =(value)=>{
    const sortCountry = [...countries].sort((a,b)=>{
        return value === "asc" ? a.name.common.localeCompare(b.name.common) : b.name.common.localeCompare(a.name.common);
    })
    setCountries(sortCountry)

 }
    return <section className="section-searchFilter container">
        <input type="text" placeholder="search" value={search} onChange={handleInputChange}/>
        
        <div onClick={()=>sortCountries('asc')}>
            <button>Asc</button>
        </div>

        <div onClick={()=>sortCountries('des')}>
            <button>Des</button>
        </div>

        <div>
            <select className="select-section" value={filter} onChange={handleSelectChange}>
                <option value="All">All</option>
                <option value="Europe">Europe</option>
                <option value="Africa">Africa</option>
                <option value="Americas">Americas</option>
                <option value="Asia">Asia</option>
            </select>
        </div>
    </section>

}