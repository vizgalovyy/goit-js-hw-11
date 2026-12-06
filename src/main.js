import iziToast, { error } from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';

const searchBtn = document.querySelector('.form button');
searchBtn.addEventListener('submit', () => {
  const query = 'cat';
  getImagesByQuery(query)
    .then(response => {
      console.log(createGallery(response));
    })
    .catch(error => {
      console.log(error);
      /* return alert(
        'Sorry, there are no images matching your search query. Please try again!' 
      ); */
    });
});
