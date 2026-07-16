window.addEventListener('load', () => {
  const fooImages = document.querySelectorAll('.foo');
  const butterflyImages = document.querySelectorAll('.butterfly');

  const getRandomPosition = (img, minX, maxX, minY, maxY) => {
    const rect = img.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const safeMaxX = Math.max(minX, maxX - width);
    const safeMaxY = Math.max(minY, maxY - height);

    return {
      x: Math.floor(Math.random() * (safeMaxX - minX + 1)) + minX,
      y: Math.floor(Math.random() * (safeMaxY - minY + 1)) + minY,
    };
  };

  const placeRandomly = (elements, minX, maxX, minY, maxY) => {
    elements.forEach((img) => {
      const { x, y } = getRandomPosition(img, minX, maxX, minY, maxY);
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
    });
  };

  const makeEscapeOnHover = (elements, minX, maxX, minY, maxY) => {
    elements.forEach((img) => {
      img.addEventListener('mouseenter', () => {
        const { x, y } = getRandomPosition(img, minX, maxX, minY, maxY);
        img.style.left = `${x}px`;
        img.style.top = `${y}px`;
      });
    });
  };

  placeRandomly(fooImages, 360, 850, 190, 320);
  makeEscapeOnHover(fooImages, 360, 850, 190, 320);

  placeRandomly(butterflyImages, 0, 960, 0, 534);
  makeEscapeOnHover(butterflyImages, 0, 960, 0, 534);
});
