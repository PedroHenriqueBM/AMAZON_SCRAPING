import './style.css'
import searchProduct from './pages/searchProducts/searchProducts';
import getAllProducts from './services/getAllProducts';



document.addEventListener('error', (ev) => {

    console.log("erro capturado", ev)
    let modal: any = document.getElementById('modal-error');
    modal.innerText = ev.message;
    modal.style.display = "flex";

    setInterval(() => {
        modal.innerText = "";
        modal.style.display = "none";
    }, 4000)




})

declare global {
    interface Window {
        getAllProducts: () => void;
    }
}


window.getAllProducts = getAllProducts;

document.querySelector<HTMLDivElement>('#app')!.innerHTML = searchProduct

