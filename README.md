# Product Management Dashboard

A clean, modern, and responsive Product Management Page built with **Next.js (App Router)** and **Tailwind CSS**. This application allows users to manage a product inventory with full CRUD (Create, Read, Update, Delete) functionality, persisting all data locally.

## 🚀 Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Icons/UI**: Lucide React & Custom Tailwind Components
- **Notifications**: React Hot Toast
- **State Management**: React Hooks (`useState`, `useEffect`)
- **Storage**: Browser Local Storage

## ✨ Features

### Core Requirements

- **Add Product**: Create new products with Name, Price, Description, and Image URL.
- **View Products**: Clean card-based layout to display inventory items.
- **Edit Product**: Update existing product details via a modal interface.
- **Delete Product**: Remove products with a safety confirmation dialog.
- **Local Persistence**: Data remains available even after refreshing the page.

### Bonus Features Implemented

- **Search Functionality**: Instant filtering of products by name.
- **Toast Notifications**: Real-time feedback for every action (Add, Update, Delete).
- **Form Validation**: Prevents submission of empty required fields.
- **Responsive Design**: Optimized for mobile, tablet, and desktop views.

## 🛠️ Setup Instructions

Follow these steps to run the project locally:

1.  **Clone the repository**:

    ```bash
    git clone [https://github.com/SahanWijerathne00/Product-Management-System.git](
    cd product-management-system
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:

    ```bash
    npm run dev
    ```

4.  **Open the app**:
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Assumptions & Improvements

### Assumptions

- **Image URLs**: I assumed users would provide valid external image URLs for product photos.
- **Currency**: Prices are handled as numbers and formatted for standard display (e.g., Rs.).

### Improvements

- **User Experience**: Added a modal for the Add/Edit form to keep the dashboard clean and focused.
- **Animations**: Integrated Tailwind's transition classes and `animate-in` for smoother UI interactions[.
- **Safety**: Added a confirmation prompt before deletion to prevent accidental data loss.
- **Accessibility**: Implemented high-contrast text and focus states for keyboard navigation.

---

Created by [Sahan Wijerathne] as part of the Full Stack Intern Assessment.
