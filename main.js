// var radios = document.sandwich_maker.pain;
// var prev = null;
// for (var i = 0; i < radios.length; i++) {
//     radios[i].addEventListener('change', function () {
//         if (this !== prev) {
//             prev = this;
//         }
//         generateRecipe(this.value);
//     });

// }

// function generateRecipe(pain, ingredients = [], sauce = '', instructions = '') {
//     var recette = '';
//     // Gestion du pain
//     recette += "Vous avez chosisi le pain : " + pain;
//     if (ingredients.length > 0) {
//         recette += ", ";
//     }
//     // Gestion des ingredients
//     // Gestion de la sauce
//     // Gestion de l'instruction spéciale



//     document.getElementById('recette').innerHTML = recette;

// }


// Assignation de l'eventListener sur CHAQUE bouton radio
// var radios = document.sandwich_maker.pain;
// for (var i = 0; i < radios.length; i++) {
//     radios[i].addEventListener('change', function () {
//         generateRecipe();
//     });
// }


var radios = $("input[name='pain']");
$(radios).each(function () {
    $(this).change(function () {
        generateRecipe();
    });
});

// // Assignation de l'eventListener sur CHAQUE checkbox
// var checkboxes = document.getElementsByName("ingredients[]");
// for (var i = 0; i < checkboxes.length; i++) {
//     checkboxes[i].addEventListener('change', function () {
//         generateRecipe();
//     });
// }

var checkboxes = $("input[name='ingredients[]']");
$(checkboxes).each(function () {
    $(this).change(function () {
        generateRecipe();
    });
});


// Renvoie la valeur du bouton radio "pain" qui a été choisi
// function getValuePain() {
//     var value = '';
//     var radios = document.sandwich_maker.pain;
//     for (var i = 0; i < radios.length; i++) {
//         if (radios[i].checked) {
//             value = radios[i].value;
//         }
//     }
//     return value;
// }


// Evenement qui gère l'envoi du formulaire
$("#enregistrer").on('click', function () {
    $("#sandwich_maker").submit();
});






function getValuePain() {
    var value = '';
    var radios = $("input[name='pain']");
    $(radios).each(function () {
        if ($(this).prop('checked') == true) {
            value = $(this).parent("div").find("label").html();
        }
    });


    return value;
}

// function getValueIngredients() {
//     var values = [];
//     var checkboxes = document.getElementsByName("ingredients[]");
//     for (var i = 0; i < checkboxes.length; i++) {
//         if (checkboxes[i].checked) {
//             values.push(checkboxes[i].value);
//         }
//     }
//     return values;
// }



function getValueIngredients() {
    var values = [];
    var checkboxes = $('input[name="ingredients[]"]:checked');
    $(checkboxes).each(function () {
        values.push($(this));
    });
    return values;
}




// Renvoie la valeur du seleect "sauce" qui a été choisi
// function getValueSauce() {
//     var value = document.getElementById('sauce').value;

//     return value;
// }

function getValueSauce() {
    var value = $('#sauce option:selected').html();
    var prix = $("#sauce option:selected").data('prix');
    var arrayReturn = [];
    arrayReturn['texte'] = value;
    arrayReturn['prix'] = prix;

    return arrayReturn;
}

// Renvoie la valeur du seleect "Boisson" qui a été choisi
// function getValueBoisson() {
//     var value = document.getElementById('boisson').value;

//     return value;
// }


function getValueBoisson() {
    var value = $('#boisson option:selected').html();
    var prix = $("#boisson option:selected").data('prix');
    var arrayReturn = [];
    arrayReturn['texte'] = value;
    arrayReturn['prix'] = prix;

    return arrayReturn;
}

// Renvoie la valeur du seleect "instruction" qui a été choisi
// function getValueInstruction() {
//     var value = document.getElementById('instruction').value;
//     return value;
// }


function getValueInstruction() {
    var value = $("input[name='instruction']").val();

    return value;
}

// Génération de la recette
function generateRecipe() {
    var total = 0;
    // apparition bouton valider
    $("#boutonvalider").removeClass("d-none");
    var recette = '';

    // Gestion du pain
    var pain = getValuePain();
    if (pain != '') {
        total += +$("input[name='pain']:checked").data('prix');
        recette += "Vous avez choisi le  pain : " + pain;
    }


    // Gestion des ingredients
    // var ingredients = getValueIngredients();

    // if (ingredients.length > 0) {
    //     recette += "<br><br> Avec les ingrédients suivants : <ul> <br>";
    //     for (i = 0; i < ingredients.length; i++) {
    //         recette += "<li>" + ingredients[i] + "</li>";

    //     }
    //     recette += "</ul>";
    // } 
    var ingredients = getValueIngredients();

    if (ingredients.length > 0) {
        recette += "<br><br> Avec les ingrédients suivants : <ul> <br>";
        $(ingredients).each(function (index, value) {
            total += +$(this).data('prix');
            console.log(total);
            recette += "<li>" + $(this).parent("div").find("label").html() + "</li>";

        })
        recette += "</ul>";
    }
    // Gestion de la sauce
    var sauce = getValueSauce();
    if (sauce['texte'] != '' && sauce['texte'] != 'Choisissez votre sauce') {
        total += +sauce['prix'];
        recette += "<br>Votre sauce est : " + sauce['texte'];
    }
    // Gestion de la boisson
    var boisson = getValueBoisson();
    if (boisson['texte'] != '' && boisson['texte'] != 'Choisissez votre boisson') {
        total += +boisson['prix'];
        recette += "<br>Votre boisson est : " + boisson['texte'];
    }
    // Gestion de l'instruction spécial
    var instruction = getValueInstruction();
    if (instruction != '') {
        recette += "<br> Votre instruction est : " + instruction;

    }

    $('#recette').html(recette);
    $('#total').html("Total de votre panier <br><div  class='animate__animated animate__flash animate__repeat-1' id='prix'>" + (Math.round(total * 100) / 100).toFixed(2) + "€");


}
total
// function shuffle() {

//     // Choix aléatoire d'un bouton radio (un seul)
//     var radios = document.sandwich_maker.pain;
//     var randomRadioIndex = Math.floor(Math.random() * (radios.length - 1));
//     for (var i = 0; i < radios.length; i++) {
//         if (i == randomRadioIndex) {
//             radios[i].checked = true;
//         }
//     }

//     // Choix aléatoire d'une ou de plusieurs cases à cocher
//     var checkboxes = document.getElementsByName('ingredients[]');
//     // Ici on décoche toutes les cases pour avoir une base de travail saine
//     for (var i = 0; i < checkboxes.length; i++) {
//         checkboxes[i].checked = false;
//     }
//     // On met les checkboxes dans un tableau
//     var arrayCheckboxes = [];
//     for (i = 0; i < checkboxes.length; i++) {
//         arrayCheckboxes.push(checkboxes[i]);
//     }
//     // Et on mélange le tableau pour obtenir le coté aléatoire
//     melangerTableau(arrayCheckboxes);
//     // Puis on prend un nombre au hasard pour trancher le tableau en deux et ne garder qu'une moitié
//     var randomCheckboxIndex = Math.floor(Math.random() * (checkboxes.length - 1));
//     arrayCheckboxes.splice(0, randomCheckboxIndex);
//     // Et enfin on fait une boucle pour passer toutes nos checkboxes restantes à "cochée"
//     for (i = 0; i < arrayCheckboxes.length; i++) {
//         arrayCheckboxes[i].checked = true;
//     }
//     // Gestion de l'aléatoire sur le select
//     select = document.getElementById('sauce');
//     var items = select.getElementsByTagName('option');
//     var index = Math.floor(Math.random() * items.length);
//     select.selectedIndex = index;

//     select = document.getElementById('boisson');
//     var items = select.getElementsByTagName('option');
//     var index = Math.floor(Math.random() * items.length);
//     select.selectedIndex = index;

//     generateRecipe();
// }
function shuffle() {
    // Choix aléatoire d'un bouton radio (un seul)
    var radios = $("input[name='pain']");
    var randomRadioIndex = Math.floor(Math.random() * (radios.length - 1));
    $(radios).each(function (i) {
        if (i == randomRadioIndex) {
            $(this).prop('checked', true);
        }
    });
    // Choix aléatoire d'une ou de plusieurs cases à cocher
    var checkboxes = $("input[name='ingredients[]']");
    // Ici on décoche toutes les cases pour avoir une base de travail saine
    $(checkboxes).each(function () {
        $(this).prop('checked', false);
    });
    // On met les checkboxes dans un tableau
    var arrayCheckboxes = [];
    $(checkboxes).each(function () {
        arrayCheckboxes.push($(this));
    });
    // Et on mélange le tableau pour obtenir le coté aléatoire
    melangerTableau(arrayCheckboxes);
    // Puis on prend un nombre au hasard pour trancher le tableau en deux et ne garder qu'une moitié
    var randomCheckboxIndex = Math.floor(Math.random() * (checkboxes.length - 1));
    arrayCheckboxes.splice(0, randomCheckboxIndex);
    // Et enfin on fait une boucle pour passer toutes nos checkboxes restantes à "cochée"
    $(arrayCheckboxes).each(function () {
        $(this).prop('checked', true);
    });
    // Gestion de l'aléatoire sur le select
    var select = document.getElementById('sauce');
    var items = select.getElementsByTagName('option');
    var index = Math.floor(Math.random() * items.length);
    select.selectedIndex = index;
    var selectBoisson = document.getElementById('boisson');
    var itemsBoissons = selectBoisson.getElementsByTagName('option');
    var indexBoissons = Math.floor(Math.random() * itemsBoissons.length);
    selectBoisson.selectedIndex = indexBoissons;
    generateRecipe();
}


function melangerTableau(array) {
    let currentIndex = array.length;

    // Tant qu'il nous reste des éléments
    while (currentIndex != 0) {

        // On choisit un nombre au hasard entre 0 et la longueur du tableau
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // Et on échange la position de l'index en cours avec le chiffre aléatoire 
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }
}

function showFormulaire() {
    // document.getElementById("monFormulaire").classList.add("montrer");
    // document.getElementById("showFormulaire").classList.add("d-none");
    // document.getElementById("boutonvalider").classList.add("d-none");
    $("#monFormulaire").addClass("montrer", "<div class=animate__animated animate__shakeX>");
    $("#showFormulaire").addClass("d-none");
    $("#boutonvalider").addClass("d-none");
    $(".carousel").addClass("d-none");
    $(".footer").css('position', 'static');



}

function bouger() {



    document.getElementById('entete').style.left = imagegauche;
    document.getElementById('entete').style.right = imagedroite;

}

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.carousel-button.next');
const prevButton = document.querySelector('.carousel-button.prev');



let currentIndex = 0;

function updateSlidePosition() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = 'translateX(-' + (slideWidth * currentIndex) + 'px)';
}

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlidePosition();
});

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlidePosition();
});

$('#chooseRecipe').on('change', function () {
    // Gestion en AJAX de la selection d'une recette existante
    $.ajax({
        method: 'POST',
        url: "ajax/listeIngredients.ajax.php",
        data: { id_recette: $('#chooseRecipe').val() },
        success: function (reponse) {
            var data = JSON.parse(reponse);
            console.log(data.recette.id_pain);
            console.log(data.recette.id_sauce);
            console.log(data.ingredients);
            $('input[name="ingredients[]"]').prop('checked', false);
            $('input[value="' + data.recette.id_pain + '"][name="pain"]').prop('checked', true);
            $('#sauce').val(data.recette.id_sauce);
            $(data.ingredients).each(function (index, value) {
                $('input[value="' + value + '"][name="ingredients[]"]').prop('checked', true);
            });
            // selection de la boisson
            $('input[value="' + data.recette.id_boisson + '"][name="boisson"]').prop('checked', true);
            generateRecipe();
        },
        error: function (error) {
            alert("ATTENTION GROSSSSSSSSSSSE ERREUR");

        }

    });
});





