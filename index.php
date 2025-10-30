<?php

$database = new mysqli("192.168.56.56", "homestead", "secret", "subway");
mysqli_set_charset($database, "utf8mb4");

$listeRecettes = $database ->query("SELECT * FROM recette");

$listePains = $database ->query("SELECT * FROM pain");
$listeSauce = $database ->query("SELECT * FROM sauce");
$listeIngredient1 = $database ->query("SELECT * FROM ingredient LIMIT 0, 5");
$listeIngredient2= $database ->query("SELECT * FROM ingredient LIMIT 5, 5");
$listeBoissons= $database ->query("SELECT * FROM boisson");







if(!empty($_POST)){
// on n'execute ce code que si $_POST n'est pas vide
    if($_POST['sauce' ] == "" || $_POST['sauce'] == 0) {
        $_POST['sauce'] = NULL;
    }
    $stmt = $database->prepare(

    "INSERT INTO recette (nom, id_pain, id_sauce, id_utilisateur, id_boisson) VALUES (?, ?, ?, 1, ?);"
    );

    $stmt->bind_param(
        "siii",
        $_POST['nomRecette'],
        $_POST['pain'],
        $_POST['sauce'],
        $_POST['boisson']
    );

    $stmt->execute();
    $idRecette = $stmt->insert_id;

    if(array_key_exists('ingredients', $_POST)){
        foreach($_POST["ingredients"]as $thisIngredient){
        $stmt = $database->prepare(
        "INSERT INTO recette_ingredient VALUES (?, ?);"
        );
        
        $stmt->bind_param(
        "ii",
        $idRecette,
        $thisIngredient
        );
        $stmt->execute();
        }
    }
}






?>

<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subway Sandwich Maker</title>
    <link rel="icon" type="imgage/png" sizes="32x32" href="img/favicon-32x32.png">
    <link rel="stylesheet" href="style.css" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-LN+7fdVzj6u52u30Kp6M/trliBMCMKTyK833zpbD+pXdCLuTusPj697FH4R/5mcr" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
</head>

<body>
    <!-- Notre projet commence ici  -->
    <header>
        <nav class="navbar shadow d-flex justify-content-center bg-white" id="entete">
            <img src="img/logo_subway.png" id="logo" class="img-fluid animate__animated animate__backInLeft" />
        </nav>
    </header>

    <div class="container my-5">
        <h1 class="text-center mt-3" id="monTitre">Fabriquez votre Sandwich chez <i>Subway</i></h1>
        <div class="text-center">
            <br>
            <button id="showFormulaire" class="btn btn-primary" onclick="showFormulaire()">Faites votre choix</button>
        </div>
        <container>
            <section class="carousel animate__animated animate__backInLeft animate__delay-1s"
                aria-labelledby="carouselheading">
                <h3 class="text-center text-white ">NOS NOUVEAUTES DU MOIS</h3>
                <br>
                <br>
                <div class="bouton-carousel">
                    <button class="carousel-button prev">&#10094;</button>
                </div>
                <div class="carousel-track-container">
                    <ul class="carousel-track text-center opacity-75">
                        <li class="carousel-slide current-slide "><img width="500px" src="img/pain avoine.png"
                                alt="Image 1">
                        </li>
                        <li class="carousel-slide"><img width="500px" src="img/Pain cereales.jpg" alt="Image 2">
                        </li>
                        <li class="carousel-slide"><img width="500px" src="img/pain complet.jpg" alt="Image 3">
                        </li>
                    </ul>
                </div>
                <button class="carousel-button next ">&#10095;</button>
            </section>
        </container>


        <div class="row cacher" id="monFormulaire">
            <div class="col-12 col-md-6">
                <!-- la formulaire avec la liste des ingreddients -->
                <div class="card p-3 shadow opacity-manu">
                    <form id="sandwich_maker" name="sandwich_maker" method="POST" action="/">
                        <h1 class="mb-4 text-center " id="titre1">Ingrédients</h1>

                        <label for="nomRecette"></label>
                        <input name="nomRecette" placeholder="Nommez votre oeuvre !" type="text" id="nomRecette" class="form-control"/>



                        <h5 class="my-5 pointer" data-bs-toggle="collapse" data-bs-target="#collapsePain"
                            aria-expanded="true" aria-controls="collapsePain">Choisissez votre pain
                        </h5>

                        <div class="collapse show" id="collapsePain">
        <?php
            foreach($listePains as $Pain) {
                ?>
                <div class="d-inline-block">
                    <label for="<?= strtolower($Pain['nom']) ?>"><?= $Pain['nom'] ?></label>
                    <input data-prix="<?= $Pain ['prix'] ?>" id="<?= strtolower($Pain['nom']) ?>" type="radio" class="m-3 monRadio" value="<?= $Pain ['id']?>" 
                                            name="pain" />
                </div>
                <?php
            }

            ?>
                        </div>





                        <h5 class="my-5">Choisissez vos ingrédients</h5>
                        <div class="row">
                            <div class="col-12 col-md-6">
                                <?php
                                foreach($listeIngredient1 as $Ingrdient){
                                ?>



                                <div>
                                    <input data-prix="<?= $Ingrdient['prix']?>" id="<?= strtolower($Ingrdient['nom'])?>" type="checkbox" class="m-3 maCheckbox" value="<?= $Ingrdient['id']?>"
                                        name="ingredients[]" />
                                    <label for="<?= strtolower ($Ingrdient['nom'])?>"><?=$Ingrdient['nom'] ?></label>
                                </div>

                               <?php 
                                }
                                ?>

                            </div>
                            <div class="col-12 col-md-6">
                                 <?php
                                foreach($listeIngredient2 as $Ingrdient){
                                ?>



                                <div>
                                    <input data-prix="<?= $Ingrdient['prix']?>" id="<?= strtolower($Ingrdient['nom'])?>" type="checkbox" class="m-3 maCheckbox" value="<?= $Ingrdient['id']?>"
                                        name="ingredients[]" />
                                    <label for="<?= strtolower ($Ingrdient['nom'])?>"><?=$Ingrdient['nom'] ?></label>
                                </div>

                               <?php 
                                }
                                ?>




                            </div>
                        </div>
                        <h5 class="my-5">Choisissez une sauce</h5>
                        <div class="row">
                            <div class="col-12 col-md-6">
                                <select class="form-select" name="sauce" id="sauce" onchange="generateRecipe()">
                                    <option data-prix="0.00" value="">Choisissez votre sauce</option>

                                    <?php
                                    foreach($listeSauce as $Sauce){
                                    ?>

                                    <option data-prix="<?= $Sauce['prix']?>" value="<?= ($Sauce['id'])?>"><?= ($Sauce['nom'])?></option>
                                    <?php
                                    }
                                    ?>
                        
                                </select>
                            </div>
                        </div>
                        <h5 class="my-5">Choisissez une boisson</h5>
                        <div class="row">
                            <div class="col-12 col-md-6">
                                <select class="form-select" name="boisson" id="boisson" onchange="generateRecipe()">
                                    <option data-prix="0.00" value="">Choisissez votre boisson</option>
                                   <?php
                                    foreach($listeBoissons as $Boisson){
                                    ?>
                                    <option data-prix="<?= $Boisson['prix']?>" value="<?= $Boisson['id'] ?>"><?= $Boisson['nom'] ?> <?= $Boisson['contenance'] ?>L</option>
                                    
                                    <?php
                                    }
                                    ?>
                                </select>
                            </div>
                        </div>
                        <h5 class="my-5">Avez vous une instruction spèciale ?</h5>
                        <input data-prix="4.00" type="text" class="form-control" name="instruction" id="instruction"
                            placeholder="Allergies, cuisson..." onblur="generateRecipe()" />

                    </form>

                </div>

            </div>
            <!-- l'affichage de la recette complete -->
            <div class="col-12 col-md-6 " id="votrerecette">
                <div class="card p-3 shadow opacity-manu ">
                    <h1 class="text-center">Votre recette</h1>
                           
                                <select class="form-select my-5" id="chooseRecipe">
                                    <option value="">Choisir une recette existante</option>
                                    <?php
                                    foreach($listeRecettes as $recette){
                                    ?>
                                    <option value="<?= $recette["id"] ?>">
                                        <?= $recette["nom"] ?>
                                    </option>
                                    <?php
                                    }
                                    ?>
                                </select>




                            

                    <div class="text-center">
                        <button id="surpriseMe"
                            class="btn btn-primary animate__animated animate__shakeX animate__repeat-3"
                            onclick="shuffle()">Surprenez-moi</button>
                        <button id="enregistrer"
                            class="btn btn-primary animate__animated animate__shakeX animate__repeat-3"
                            >Enregistrer ma recette</button>
                    </div>





                    
                    <div class="row">
                        <div class="col-12 col-md-6">
                            <div id="recette">
                            </div>
                        </div>
                        <div class="col-12 col-md-6 align-content-end">
                            <div id="total">
                            </div>
                        </div>
                    </div>
                    <div class=" text-center text-white" id="boutonvalider">
                        <button id="valider" class="btn bnt-primary" onclick="click()">Passez à la caisse</button>
                    </div>
                </div>

            </div>
        </div>
    </div>

    <footer>
        <div class="container shadow footer opacity-75" id="footer">
            <div class="row d-flex text-center py-3 bg-white rounded" id="css-manu">
                <div class="col-12 col-lg-4  ">
                    <div class="Qui somme nous">
                        <a class="text-black" href="">Qui somme nous</a>
                    </div>
                    <div class="Contact">
                        <a class="text-black" href="">Contact</a>
                    </div>
                    <div class="Plan du site">
                        <a class="text-black" href="">Plan du site</a>
                    </div>
                </div>


                <div class="col-12 col-lg-4 d-grid">
                    <div class="img my-auto ">
                        <img width="200px" src="img/logo_subway.png">
                    </div>
                </div>

                <div class="col-12 col-lg-4 ">
                    <div class="rgpd">
                        <a class="text-black" href="">RGPD</a>
                    </div>
                    <div class="Une question ?">
                        <a class="text-black" href="">Une question ?</a>
                    </div>

                </div>
            </div>


    </footer>
    <div>
        <br>
        <br>
        <br>
    </div>

    <!-- Et il se termine ici -->
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"
        integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
    <script src="main.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-ndDqU0Gzau9qJ1lfW4pNLlhNTkCfHzAVBReH9diLvGRem5+R9g2FzA8ZGN954O5Q"
        crossorigin="anonymous"></script>
    <script src="https://kit.fontawesome.com/b9049baba7.js" crossorigin="anonymous"></script>
</body>

</html>