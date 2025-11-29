

function App() {
   function handleLocationSearch(){

   }

  return (
    <div className ="w-screen h-screen flex flex-col bg-gradient-to-b from-blue-300 to-white ">

      <div className="mx-auto p-6 bg-white shadow-md rounded-lg ">
          <form onSubmit={handleLocationSearch}>
            <input placeholder={"Latitude"} />
            <input placeholder={"Longitude"} />
            <button type="submit">Search</button>

          </form>
      </div>
      
    </div>
    


    
  )
}

export default App
