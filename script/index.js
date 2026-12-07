var arr =[
  {image : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop" ,
     title :"Mediterranean Quinoa Bowl" ,
      discription : "Healthy bowl with quinoa, vegetables, and tahini dressing" ,
       ing1 : " 400g chicken thighs, sliced" ,
        ing2: "1/2 cup teriyaki sauce" ,
         ing3 : "2 cups cooked rice" 
         , ing4:"1 broccoli head, florets" ,
          ins1 : "Heat sesame oil in a pan. Cook chicken until browned on all sides."
     , ins2:"Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
     ins3:"Meanwhile, steam broccoli and carrots until tender-crisp.",
     ins4: "Divide rice between bowls.",
     cal :"540 cal",
     protine : "42g",
Carbohydrates : "58g",
fat :"14g",
fiber :"4g",
sod : "1240mg",
ch1:"Use chicken thighs for juicier meat",
ch2 : "Make homemade teriyaki sauce for better flavor control",
ch3 :"Add edamame for extra protein",
ch4 : "Meal prep by cooking rice and chicken ahead"
    },
      {image : "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop" ,
     title :"BBQ Pulled Pork" ,
      discription : "Slow-cooked tender pork in smoky barbecue sauce" ,
       ing1 : "1kg pork shoulder" ,
        ing2: "1 cup BBQ sauce" ,
         ing3 : "1/2 cup apple cider vinegar" 
         , ing4:"2 tablespoons brown sugar" ,
          ins1 : "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder"
     , ins2:"Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
     ins3:"Cook on low for 8 hours or high for 4 hours until meat is very tender.",
     ins4: "Remove pork and shred with two forks. Discard excess fat.",
     cal :"620 kcal",
     protine : "48g",
Carbohydrates : "52g",
fat :"22g",
fiber :"3g",
sod : "1180mg",
ch1:"Use pork shoulder for best results - it stays moist",
ch2 : "Let pork rest before shredding for juicier meat",
ch3 :"Make your own BBQ sauce for better flavor",
ch4 : "Leftovers freeze well for up to 3 months"
    },
          {image : "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop" ,
     title :"Vegetable Curry" ,
      discription : "Hearty vegetarian curry with coconut milk" ,
       ing1 : "2 potatoes, cubed" ,
        ing2: "2 carrots, sliced" ,
         ing3 : "1 can chickpeas" 
         , ing4:"3 tablespoons curry powder" ,
          ins1 : "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute."
     , ins2:"Add potatoes and carrots, cook for 5 minutes.",
     ins3:"Pour in coconut milk and 1 cup water. Bring to simmer.",
     ins4: "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
     cal :"380 kcal",
     protine : "14g",
Carbohydrates : "48g",
fat :"16g",
fiber :"12g",
sod : "480mg",
ch1:"Add vegetables in order of cooking time needed",
ch2 : "Adjust curry powder amount to taste",
ch3 :"Use full-fat coconut milk for creamier curry",
ch4 : "Add protein like tofu or paneer if desired"
    }
]

var n = [0,1,2]
var i = 0 ;
function random1(){
   i =  n[Math.floor(Math.random() * n.length)]

  document.getElementById("m1").innerHTML = `
   <div style="    background-image: url(${arr[i].image});
" class="rounded-start-4 disimg h-100 p-4" style="width: 30%; ">
                <div class="bg-light p-1 rounded-4 w-50" ><i class=" text-warning fa-solid fa-star"></i> 4.7 (367 reviews)</div>
                <div class="d-flex gap-4 bg-white justify-content-center p-4 rounded-4 prop">
                     <div class="text-center">
                <i class="text-warning fa-solid fa-clock"></i>
                <p>Prep Time</p>
                <strong>15 min</strong>
            </div>

            <div class="text-center">
                <i class="text-danger fa-solid fa-fire-burner"></i>
                <p>Cook Time</p>
                <strong>20 min</strong>
            </div>

            <div class="text-center">
                <i class="text-primary fa-solid fa-users"></i>
                <p>Servings</p>
                <strong>2 people</strong>
            </div>
        </div>
    </div>
    <div> <div class="recipe-content w-100">

        <div class="tags">
            <span>Easy</span>
            <span>Asian</span>
        </div>

        <h1>${arr[i].title}</h1>

        <p class="description">
            ${arr[i].discription}
        </p>

        <div class="tabs " id="btn1">
            <button onclick="ing()">Ingredients</button>
            <button onclick="ins()">Instructions</button>
            <button onclick="nu()"> Nutrition</button>
            <button onclick="ch()">Chef's Tip</button>

        </div>
        <div id="sel">

        <div class="ingredients">
            <p><b>1</b>${arr[i].ing1}</p>
            <p><b>2</b>${arr[i].ing2}</p>
            <p><b>3</b>${arr[i].ing3}</p>
            <p><b>4</b>${arr[i].ing4}</p>

        </div>
        </div>
        <hr>

        <button style="background: #fe4426;" onclick="random1()" class="btn  rounded-4">⟳ Try Another Recipe</button>

    </div></div>

  `
  return i ;
}
window.onload = random1()

function ing(){
  document.getElementById("sel").innerHTML = `
        <div class="ingredients">
            <p><b>1</b>${arr[i].ing1}</p>
            <p><b>2</b>${arr[i].ing2}</p>
            <p><b>3</b>${arr[i].ing3}</p>
            <p><b>4</b>${arr[i].ing4}</p>

        </div>
  `
  document.getElementById("btn1").innerHTML = `
            <button class="bactive" onclick="ing()">Ingredients</button>
            <button onclick="ins()">Instructions</button>
            <button  onclick="nu()"> Nutrition</button>
            <button>Chef's Tip</button>
  `

}

function ins(){
  document.getElementById("sel").innerHTML = `
            <div class="inst ">
                <div class="d-flex m-2"><span>1</span> <p class="m-3 ">${arr[i].ins1}</p></div><br>
                <div class="d-flex m-2"><span>2</span> <p class="m-3 ">${arr[i].ins2}</p></div><br>
                <div class="d-flex m-2"><span>3</span> <p class="m-3 ">${arr[i].ins3}</p></div><br>
                <div class="d-flex m-2"><span>4</span> <p class="m-3 ">${arr[i].ins4}</p></div><br>
            </div>
  `
  document.getElementById("btn1").innerHTML = `
            <button  onclick="ing()">Ingredients</button>
            <button class="bactive" onclick="ins()">Instructions</button>
            <button  onclick="nu()"> Nutrition</button>
            <button>Chef's Tip</button>
  `

}


function nu(){
  document.getElementById("sel").innerHTML = `
 <div  class="container  d-flex nutrition-section">

    <div class=" d-block">

        <div class="col-md-6 nutrition-item">
            <div class="nutrition-icon calories"><i class="fa-solid fa-fire"></i></div>
            <span class="nutrition-name">Calories</span>
            <strong class="nutrition-value">${arr[i].cal}</strong>
        </div>

        <div class="col-md-6 nutrition-item">
            <div class="nutrition-icon protein"><i class="fa-solid fa-dumbbell"></i></div>
            <span class="nutrition-name">Protein</span>
            <strong class="nutrition-value">${arr[i].protine}</strong>
        </div>

        <div class="col-md-6 nutrition-item">
            <div class="nutrition-icon carbs"><i class="fa-brands fa-pagelines"></i></div>
            <span class="nutrition-name">Carbohydrates</span>
            <strong class="nutrition-value">${arr[i].Carbohydrates}</strong>
        </div>
        </div><div class="d-block">

        <div class="col-md-6 nutrition-item">
            <div class="nutrition-icon fat"><i class="fa-solid fa-droplet"></i></div>
            <span class="nutrition-name">Fat</span>
            <strong class="nutrition-value">${arr[i].fat}</strong>
        </div>

        <div class="col-md-6 nutrition-item">
            <div class="nutrition-icon fiber"><i class="fa-solid fa-seedling"></i></div>
            <span class="nutrition-name">Fiber</span>
            <strong class="nutrition-value">${arr[i].fiber}</strong>
        </div>

        <div class="col-md-6 nutrition-item">
            <div class="nutrition-icon sodium"><i class="fa-solid fa-cube"></i></div>
            <span class="nutrition-name">Sodium</span>
            <strong class="nutrition-value">${arr[i].sod}</strong>
        </div>

    </div>

</div>


                </div>
                <div>

                </div>
  `
  document.getElementById("btn1").innerHTML = `
            <button  onclick="ing()">Ingredients</button>
            <button  onclick="ins()">Instructions</button>
            <button  class="bactive" onclick="nu()"> Nutrition</button>
            <button>Chef's Tip</button>
  `

}

