# Toggle Switch Application

A simple, responsive web application that demonstrates a toggle switch functionality with ON/OFF states. Built with vanilla HTML, CSS, and JavaScript - no frameworks required.

## 🎯 Features

- **Interactive Toggle**: Click the button to switch between ON and OFF states
- **Visual Feedback**: Dynamic color changes (green for ON, red for OFF)
- **Responsive Design**: Fully responsive layout that adapts to different screen sizes
- **Clean UI**: Modern, centered design with a dark theme background
- **Smooth Transitions**: Hover effects on the toggle button

## 📁 Project Structure

```
Toggle/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # Toggle functionality logic
└── README.md       # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Running the Application

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Click the "Toggle" button to switch between ON and OFF states

Alternatively, you can use a local development server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## 🎨 Styling Details

### Color Scheme

- **Background**: Dark gray (`#1e1e1e`)
- **Container**: White with rounded corners
- **ON State**: Green text
- **OFF State**: Red text
- **Button**: Blue (`#007bff`) with darker hover state (`#0056b3`)

### Responsive Breakpoints

- **Desktop**: Default styling (60px heading, 50px padding)
- **Tablet** (≤768px): Medium sizing (48px heading, 40px padding)
- **Mobile** (≤480px): Compact sizing (36px heading, 30px padding)

## 💻 Technical Implementation

### HTML Structure

The application uses a simple semantic structure:
- A centered container with flexbox layout
- An `h1` heading displaying the current status
- A button to trigger the toggle action

### CSS Features

- **CSS Reset**: Universal selector for consistent styling
- **Flexbox Layout**: Centered content both vertically and horizontally
- **State Classes**: `.on` and `.off` classes for dynamic styling
- **Media Queries**: Three responsive breakpoints for optimal viewing
- **Hover Effects**: Interactive button feedback

### JavaScript Functionality

- **State Management**: Boolean flag (`isOn`) tracks current state
- **DOM Manipulation**: Updates text content and CSS classes dynamically
- **Event Handling**: Click event listener on the toggle button
- **Initial State**: Starts in OFF state with appropriate styling

## 🔧 Customization

### Changing Colors

Edit the color values in `styles.css`:

```css
.status-text.on {
    color: green;  /* Change ON state color */
}

.status-text.off {
    color: red;    /* Change OFF state color */
}

.toggle-btn {
    background-color: #007bff;  /* Change button color */
}
```

### Modifying Text

Update the initial state in `index.html`:

```html
<h1 id="status-heading" class="status-text">OFF</h1>
```

Or change the toggle text in `script.js`:

```javascript
statusHeading.textContent = 'ON';  // Customize ON text
statusHeading.textContent = 'OFF'; // Customize OFF text
```

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. Suggestions and improvements are welcome!

## 📧 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**
