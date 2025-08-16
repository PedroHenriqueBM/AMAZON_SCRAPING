import getAllProductsService from "../domain/ProductModule/ProductServices/GetAllProductsModule/GetAllProductsService";

async function getAllProducts() {


    const input: any = document.getElementsByName("keyword").item(0);
    const keyword = input.value;

    await getAllProductsService.getAllProductsService({ keyword })
        .then((value) => {

            const elementHTML = document.getElementsByClassName("productArea").item(0);

            value.forEach((product) => {

                let newProductChild = document.createElement("div");
                newProductChild.className = "card";
                newProductChild.innerHTML = `
                <div class="photo">
                    <img src="${product.getImageURL()}" />
                </div>
                <div class="title">${product.getTitle() || ""}</div>

                <div class="review">Reviews: ${product.getReview() || "0"}</div>
                <div class="rating">Stars: ${product.getRating() || "0"}s</div>
            `


                elementHTML?.appendChild(newProductChild)

            })


        })

}

export default getAllProducts;




