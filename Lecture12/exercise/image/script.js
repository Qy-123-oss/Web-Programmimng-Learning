document.addEventListener('DOMContentLoaded', () => {
    loadImages();
});

function uploadImages() {
    const files = document.getElementById('imageUpload').files;
    if (files.length === 0) return;

    const images = Array.from(files).map(file => {
        return {
            name: file.name,
            data: URL.createObjectURL(file)
        };
    });

    const storedImages = JSON.parse(localStorage.getItem('images')) || [];
    storedImages.push(...images);
    localStorage.setItem('images', JSON.stringify(storedImages));

    renderImages(storedImages);
}

function loadImages() {
    const storedImages = JSON.parse(localStorage.getItem('images')) || [];
    renderImages(storedImages);
}

function renderImages(images) {
    const imageGallery = document.getElementById('imageGallery');
    imageGallery.innerHTML = '';

    images.forEach(image => {
        const div = document.createElement('div');
        div.className = 'image-item';

        const img = document.createElement('img');
        img.src = image.data;

        const removeButton = document.createElement('button');
        removeButton.textContent = 'X';
        removeButton.onclick = () => removeImage(image.name);

        div.appendChild(img);
        div.appendChild(removeButton);
        imageGallery.appendChild(div);
    });
}

function removeImage(name) {
    const storedImages = JSON.parse(localStorage.getItem('images')) || [];
    const updatedImages = storedImages.filter(image => image.name !== name);
    localStorage.setItem('images', JSON.stringify(updatedImages));
    renderImages(updatedImages);
}
