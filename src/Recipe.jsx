import './index.css'
import React, { useEffect, useState } from "react";
export default function Recipe() {
    const [recipes,setRecipes] = useState([]);
    const [ form, setform] = useState({
       DishName: "" ,
       Ingredients: "",
       DifficultyLevel: ""
  })
  const API_URL = "http://localhost:3000/api/recipe";

// load all recipes 
const getrecipe = async ()=>{
    const res = await fetch(API_URL);
    const data = await res.json();
    setRecipes(data);
};

useEffect(()=>{
    getrecipe();
}, []);

// handle changes
function handlechange(e) {
    setform({ ...form, [e.target.name]: e.target.value});
}


// add new recipe 
async function addrecipe() {
     await fetch(API_URL, {
        method: "POST",
        headers: { "content-type": "application/json"},
        body: JSON.stringify(form)
     })
     setform({ DishName:"", Ingredients:"", DifficultyLevel:""})
     getrecipe();
}

// delete recipe
async function deleterecipe(id){
    await fetch(`${API_URL}/${id}`, { method:"DELETE"});
    getrecipe();
}

return(
    <div  className="container"   >
      <h1 className='recbok'>Recipe Book</h1>
      {/* recipe form */}
       <input className='indish'
         type="Text"
         name="DishName"
         placeholder="DishName"
         value={form.DishName}
         onChange={handlechange}
        />

        <br/><br/>

          <input className='ingre'
          type="Text"
          name="Ingredients"
          placeholder="Ingredients"
          value={form.Ingredients}
          onChange={handlechange}
          />

             <br/> <br/>

          <input className='indeffi'
          type="Text"
          name="DifficultyLevel"
          placeholder="DifficultyLevel"
          value={form.DifficultyLevel}
          onChange={handlechange}
          />

            <br /> <br />

          <button className='butt' onClick={addrecipe}> Add Recipe </button>

                       <hr className="red-line" />

            {/* recipe list */}
      
          <h2 className='allrec'>All Recipe</h2>
          {recipes.length === 0 ? (
             <p className='addrec'> no recipe added yet </p>
             ):(

          recipes.map((recipe)=>(
            <div className='box' key={recipe._id}> 
              <div className='recipetext'>
                 <p>
                  <strong className='naam'>DishName:</strong> {recipe.DishName}
                 </p>
                 <p>
                  <strong className='ingredi'>Ingredients:</strong> {recipe.Ingredients}
                </p>
                 <p>
                  <strong className='difficult'>DifficultyLevel:</strong> {recipe.DifficultyLevel}
                 </p> 
              </div>
                       
                       <button className='delrec' onClick={()=> deleterecipe(recipe._id)}>
                        Delete
                       </button>

                     <hr />
           </div>
))
)}
</div>)}
