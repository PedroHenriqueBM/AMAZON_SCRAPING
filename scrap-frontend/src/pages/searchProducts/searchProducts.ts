import errorModal from "../../components/errorModal/errorModal";
import footer from "../../components/footer/footer";
import navbar from "../../components/navbar/navbar";
import productArea from "../../components/productArea/productArea";

import "./searchProducts.css";





const searchProduct = `
<div class="searchProductPage">
  ${errorModal}
  ${navbar}
  ${productArea}
  ${footer}
</div>
`;




export default searchProduct;