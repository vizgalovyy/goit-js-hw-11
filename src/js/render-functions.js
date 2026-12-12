import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');

export const createGallery = images => {
  const markup = images.map(image => `<li>${image.id}</li>`).join('');

  if (markup.length === 0) {
    return error;
  }
  gallery.insertAdjacentHTML('beforeend', markup);
};
export const clearGallery = () => {};
export const showLoader = () => {};
export const hideLoader = () => {};
