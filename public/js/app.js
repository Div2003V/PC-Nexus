document.addEventListener('DOMContentLoaded', () => {
    const identifyButton = document.getElementById('identifyButton');
    const resultsContainer = document.getElementById('results');
  
    identifyButton.addEventListener('click', async () => {
      const imageInput = document.getElementById('imageInput');
      const imageFile = imageInput.files[0];
      if (!imageFile) {
        alert('Please select an image file.');
        return;
      }
  
      const formData = new FormData();
      formData.append('image', imageFile);
  
      try {
        const response = await axios.post('/api/identify', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
  
        resultsContainer.innerHTML = '';
        response.data.forEach(result => {
          const li = document.createElement('li');
          li.textContent = `Object: ${result.label}, Confidence: ${result.confidence.toFixed(2)}`;
          resultsContainer.appendChild(li);
        });
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Error uploading image. Please try again.');
      }
    });
  });
  