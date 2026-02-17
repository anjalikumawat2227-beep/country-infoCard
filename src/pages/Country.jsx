import { useEffect, useState, useTransition } from "react"
import { getCountryData } from "../api/postapi"
import { Loader } from "../component/uI/Loader"
import { CountryCard } from "../component/Layout/CountryCard"
import { SearchFilter } from "../component/uI/searchFilter"

export const Country = () => {

    const [isPending, startTransition] = useTransition()
    const [countries, setCountries] = useState([])

    const [search, setSearch] = useState()
    const [filter, setFilter] = useState("all")

    useEffect(() => {
        startTransition(async () => {
            const res = await getCountryData()
            setCountries(res.data)
        })
    }, [])

    if (isPending) return <Loader />

    //  console.log(search,filter)
    const searchData = (country) => {
        if (search) {
            return country.name.common.toLowerCase().includes(search)
        }
        return country;
    };
  
    const selectCountry =(country)=>{
    if(filter === "all") return country;
    return country.region === filter;
    }

 const filterCountries=  countries.filter((country) => searchData(country) && selectCountry(country))

    return (
        <section className="country-section">
            <SearchFilter 
            search={search} 
            setSearch={setSearch} 
            filter={filter} 
            setFilter={setFilter}
            countries={countries}
            setCountries={setCountries}
            />
            <ul className="grid grid-four-cols">
                {filterCountries.map((curCountry, index) => {
                    return <CountryCard key={index} country={curCountry} />
                })}
            </ul>
        </section>
    )
} 