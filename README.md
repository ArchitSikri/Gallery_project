# React Gallery App

A simple React application that displays images in a gallery format by fetching data from an API.
The app includes **pagination with Prev and Next buttons** to navigate through different pages of images.

## 🚀 Features

* Fetch images from an external API using **Axios**
* Display images in a responsive gallery layout
* Pagination with **Previous** and **Next** buttons
* Dynamic page loading
* Clean and simple UI built with React

## 📸 API Used

This project uses the Lorem Picsum API:

https://picsum.photos/v2/list

Example:
https://picsum.photos/v2/list?page=1&limit=15

## 🛠️ Tech Stack

* React.js
* Axios
* CSS / Tailwind (optional)
* Vite or Create React App

## 📂 Project Structure

```
gallery-app
│
├── src
│   ├── components
│   │   └── Gallery.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
└── README.md
```

## ⚙️ Installation

1. Clone the repository

```
git clone https://github.com/your-username/gallery-app.git
```

2. Navigate into the project

```
cd gallery-app
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm run dev
```

## 📦 Axios Installation

If Axios is not installed:

```
npm install axios
```

## 🧠 How It Works

1. The app calls the API using Axios.
2. Images are fetched based on the current page number.
3. The images are stored in React state.
4. When the user clicks **Next** or **Prev**, the page number updates.
5. The API is called again and new images are displayed.

## 🔁 Pagination Logic

* Default page starts from **1**
* Maximum page limit can be set (example: 10)
* Prev button decreases page number
* Next button increases page number

Example:

```
Prev  -> page - 1
Next  -> page + 1
```

## 💻 Example Code (API Call)

```javascript
import axios from "axios";
import { useEffect, useState } from "react";

function Gallery() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);

  const getImages = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=15`
    );
    setImages(response.data);
  };

  useEffect(() => {
    getImages();
  }, [page]);

  return (
    <div>
      <div className="gallery">
        {images.map((img) => (
          <img key={img.id} src={img.download_url} alt={img.author} />
        ))}
      </div>

      <button onClick={() => page > 1 && setPage(page - 1)}>Prev</button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default Gallery;
```

## 🎯 Future Improvements

* Add loading spinner
* Add page numbers
* Add image modal preview
* Add lazy loading
* Add responsive grid layout

## 📷 Preview

The app loads images from the API and shows them in a gallery with pagination controls.

## 👨‍💻 Author

Archit Sikri

---

If you like this project, feel free to ⭐ the repository.
