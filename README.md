# 📸 Image Slider (Carousel) Project

A fully responsive **Image Slider (Carousel)** built using **HTML, CSS, and JavaScript**. This project includes navigation buttons, autoplay functionality, smooth animations, and slide indicators (dots), making it suitable for modern web applications.

---

## 🚀 Features

* ✅ Next / Previous navigation buttons
* ✅ Auto-play using JavaScript intervals
* ✅ Slide indicators (dots) for easy navigation
* ✅ Smooth transition animations between slides
* ✅ Fully responsive and mobile-friendly design
* ✅ Pause on hover (optional enhancement)

---

## 🛠️ Technologies Used

* **HTML5** – Structure of the slider
* **CSS3** – Styling, layout, and animations
* **JavaScript (ES6)** – Functionality and interactivity

---

## 📂 Project Structure

```
image-slider/
│
├── index.html       # Main HTML file
├── style.css        # Styling and responsiveness
├── script.js        # Slider functionality
└── images/          # Folder containing slide images
```

---

## ⚙️ How It Works

### 1. Navigation Buttons

* "Next" and "Previous" buttons allow manual slide control.
* JavaScript updates the current slide index.

### 2. Auto-Play

* Uses `setInterval()` to automatically change slides after a fixed duration.
* Example:

```js
setInterval(nextSlide, 3000);
```

### 3. Slide Indicators (Dots)

* Each dot represents a slide.
* Clicking a dot jumps directly to that slide.

### 4. Smooth Transitions

* CSS transitions are used for sliding animation:

```css
transition: transform 0.5s ease-in-out;
```

### 5. Responsive Design

* Uses flexible layouts (`flexbox`) and media queries.
* Adapts to mobile, tablet, and desktop screens.

---

## 📱 Responsiveness

* Images scale automatically using:

```css
width: 100%;
height: auto;
```

* Mobile-friendly navigation buttons and touch support can be added.

---

## ▶️ How to Run

1. Clone the repository:

```bash
git clone https://github.com/Harshithdarsari030/Image-slider.git
```

2. Navigate to the project folder:

```bash
cd Image-slider
```

3. Open `index.html` in your browser.

---

## 🔧 Customization

* Change images inside the `images/` folder
* Adjust autoplay speed in `script.js`:

```js
setInterval(nextSlide, 5000); // 5 seconds
```

* Modify animation speed in `style.css`

---

## 🌟 Future Improvements

* Swipe gesture support for mobile
* Pause on hover
* Lazy loading images for performance
* Add captions or text overlays

---
