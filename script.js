fetch('data.json')
  .then(response => response.json())
  .then(data => {
    console.log(data)
    afficheRecette(data)

  });

//role afficher les carte recettes dans le html 
//parametre le tableaux de recette 
//return rien car elle affiche 

function afficheRecette(tableauxRecette) {

  tableauxRecette.forEach(recette => {

    let img = recette.img
    console.log("img")
    let nom = recette.nom
    console.log("nom")
    let portions = recette.portions
    console.log("portions")
    let tempCuisson = recette.tempCuisson
    console.log("tempCuisson")
    let tempPreparation = recette.tempPreparation
    console.log("tempPreparation")
    let difficulte = recette.difficulte
    console.log("difficulte")
    let desc = recette.desc
    console.log("desc")

    document.getElementById("mesRecettes").innerHTML +=
      `<div class="flex space-between margin-top-50 carte-recette">

                <!-- DIV TITRE -->
                <div class="w-100 flex gap-16 ">

                    <h2>

                        ${nom}

                    </h2>

                    <div>

                        <a href=""><i class="ph-fill ph-heart"></i></a>

                        <a href=""><i class="ph-fill ph-share-network"></i></a>

                    </div>

                </div>

                <!-- COLONNE DE GAUCHE  -->
                <div class="w-33">

                    <!-- grosse image + sous titre -->
                    <div class="">

                        <img src="${img[0]}"
                            alt="" class="w-100">

                        <p>
                            ${nom}
                        </p>

                    </div>

                    <!-- les trois images -->

                    <div class="flex">

                        <img src="${img[1]}"
                            alt="" class="w-33">

                        <img src="${img[2]}"
                            alt="" class="w-33">

                        <img src="${img[3]}"
                            alt="" class="w-33">

                    </div>

                </div>

                <!-- COLONNE DU MILIEU -->
                <div class="w-33">

                    <!-- div avec les trois icone (cuisson, temps prep et part) -->
                    <div>
                        <div><i class="ph-fill ph-fork-knife"></i>
                            <p>4 parts</p>
                        </div>
                        <div><i class="ph-fill ph-fire"></i>
                            <p>10 min</p>
                        </div>
                        <div><i class="ph-fill ph-timer"></i>
                            <p> 20min</p>
                        </div>
                    </div>

                    <!-- div details -->
                    <div>
                        <h3>Détails</h3>

                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam molestias aut deserunt
                            magnam commodi maxime, necessitatibus iusto rem alias porro provident cum ipsum a nobis,
                            unde ab, quos accusamus doloremque.</p>
                    </div>

                    <!-- div ingredients -->
                    <div>
                        <h3>Ingrédients</h3>
                        <ul>
                            <li>Lorem ipsum dolor nuzegdvze</li>
                            <li>Lorem ipsum dolor nuzegdvze</li>
                            <li>Lorem ipsum dolor nuzegdvze</li>
                            <li>Lorem ipsum dolor nuzegdvze</li>
                        </ul>
                    </div>


                </div>

                <!-- COLONNE DE DROITE  -->
                <div class="w-33">
                    <h3>Etapes</h3>

                    <ul>
                        <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla maxime nemo voluptate
                            temporibus totam deleniti ducimus accusantium, quam omnis consequuntur blanditiis dolore
                            facilis, maiores perspiciatis labore! Modi nam soluta ad.</li>
                        <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla maxime nemo voluptate
                            temporibus totam deleniti ducimus accusantium, quam omnis consequuntur blanditiis dolore
                            facilis, maiores perspiciatis labore! Modi nam soluta ad.</li>
                        <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla maxime nemo voluptate
                            temporibus totam deleniti ducimus accusantium, quam omnis consequuntur blanditiis dolore
                            facilis, maiores perspiciatis labore! Modi nam soluta ad.</li>
                        <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla maxime nemo voluptate
                            temporibus totam deleniti ducimus accusantium, quam omnis consequuntur blanditiis dolore
                            facilis, maiores perspiciatis labore! Modi nam soluta ad.</li>
                        <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla maxime nemo voluptate
                            temporibus totam deleniti ducimus accusantium, quam omnis consequuntur blanditiis dolore
                            facilis, maiores perspiciatis labore! Modi nam soluta ad.</li>
                    </ul>

                </div>

            </div>`
  });

}

//role 
//parametre le tableaux Etapes 
//return rien 

let listeEtapes = " "
recette.Etapes.forEach(Etapes => {
  listeEtapes += `<li>${Etapes.desEtapes}</li>`
})

let listeIngredients = " "
recette.Ingredients.forEach(Ingredients => {
  listeIngredients += `<li>${Ingredients.desIngredients}</li>`
})
