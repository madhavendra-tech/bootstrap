// ===============================
// Cart System
// ===============================

let cart = [];


// Add To Cart

const cartButtons = document.querySelectorAll(".btn-secondary");


cartButtons.forEach(function(button){

    button.addEventListener("click",function(){


        let card = button.closest(".card");


        let productName =
        card.querySelector(".card-title").innerText;


        let price =
        card.querySelector(".card-text").innerText;



        let product = {

            name: productName,
            price: price

        };


        cart.push(product);



        alert(productName + " added to cart");


        console.log(cart);



    });

});




// ===============================
// Buy Now
// ===============================


const buyButtons =
document.querySelectorAll(".btn-primary");



buyButtons.forEach(function(button){


    button.addEventListener("click",function(e){


        e.preventDefault();



        let card =
        button.closest(".card");


        let product =
        card.querySelector(".card-title").innerText;



        alert(
            "Thank you for buying " + product
        );


    });


});






// ===============================
// Search Feature
// Category + Product Search
// ===============================


const searchForm =
document.querySelector("form");


const searchInput =
document.querySelector("input");




searchForm.addEventListener("submit",function(e){


    e.preventDefault();


    let value =
    searchInput.value.toLowerCase().trim();



    let sections =
    document.querySelectorAll(".container > h2");



    let rows =
    document.querySelectorAll(".container > .row");




    // Empty search par sab show

    if(value === ""){


        sections.forEach(function(section){

            section.style.display="block";

        });



        rows.forEach(function(row){

            row.style.display="flex";

        });


        return;

    }





    // Pehle sab hide karo

    sections.forEach(function(section){

        section.style.display="none";

    });


    rows.forEach(function(row){

        row.style.display="none";

    });






    // Category Search


    sections.forEach(function(section,index){


        let category =
        section.innerText.toLowerCase();



        if(
            category.includes(value) ||
            value.includes(category)
        ){


            section.style.display="block";


            rows[index].style.display="flex";



        }



    });







    // Product Name Search


    let cards =
    document.querySelectorAll(".card");



    cards.forEach(function(card){


        let product =
        card.querySelector(".card-title")
        .innerText
        .toLowerCase();



        if(product.includes(value)){


            let parentRow =
            card.closest(".row");


            let heading =
            parentRow.previousElementSibling;



            parentRow.style.display="flex";


            heading.style.display="block";



            card.style.display="block";


        }



    });



});





console.log("E-Commerce Website Ready");