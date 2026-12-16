// Clave de dos dígitos y ruta local del archivo original verificado.
(() => {
  const logos = {};
  const label = document.querySelector('header [data-negocio]');
  const src = label && logos[label.dataset.negocio];
  if (!src) return;
  const image = new Image();
  image.alt = label.textContent;
  image.onload = () => label.replaceChildren(image);
  image.src = src;
})();
