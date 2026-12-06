import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

export const createGallery = images => {
  const markup = images
    .map(image => {
      '<li></li>';
    })
    .join('');
  console.log(markup);
};
export const clearGallery = () => {};
export const showLoader = () => {};
export const hideLoader = () => {};
