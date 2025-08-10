
export const processImage = (file) => {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const dataURL = canvas.toDataURL('image/jpeg', 0.8);
            resolve(dataURL);
        };

        img.onerror = (error) => {
            console.error("Image loading failed:", error);
            reject(new Error("Failed to load the image file."));
        };

        img.src = URL.createObjectURL(file);
    });
};