    function fetchImage() {
      let query = document.getElementById("searchInput").value;
      let container = document.getElementById("image-container");
      container.innerHTML = "Loading...";

      // Unsplash API endpoint (replace CLIENT_ID with your own key from Unsplash)
      let url = `https://api.unsplash.com/search/photos?query=${query}&client_id=YOUR_UNSPLASH_ACCESS_KEY`;

      fetch(url)
        .then(response => response.json())
        .then(data => {
          container.innerHTML = "";
          if (data.results.length > 0) {
            data.results.forEach(photo => {
              let img = document.createElement("img");
              img.src = photo.urls.small;
              container.appendChild(img);
            });
          } else {
            container.innerHTML = "No images found.";
          }
        })
        .catch(error => {
          container.innerHTML = "Error fetching images.";
          console.error(error);
        });
    }
