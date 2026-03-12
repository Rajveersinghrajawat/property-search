import React, { useState } from 'react'
import Form from './UserForm'
import UserForm from './UserForm';
import Table from './Table';


export default function App() {
    const [properties, setProperties] = useState([]);

  const handleSearch = async (searchData) => {

    console.log("Search Data", searchData);

    const response = await fetch(
      "https://api.example.com/properties"
    );

    const data = await response.json();

    setProperties(data);
  };
  return (
    <>
      <div className="bg-dark min-vh-100 text-white">

        <div className="container py-5">
          <UserForm onSearch={handleSearch}/>

          <Table properties={properties} />

        </div>

      </div>
    </>
  )
}
