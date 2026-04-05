# Product Management Dashboard

[cite_start]A clean, modern, and responsive Product Management Page built with **Next.js (App Router)** and **Tailwind CSS**[cite: 6, 7]. [cite_start]This application allows users to manage a product inventory with full CRUD (Create, Read, Update, Delete) functionality, persisting all data locally[cite: 3, 25].

## 🚀 Tech Stack

- [cite_start]**Framework**: Next.js (App Router) [cite: 6]
- [cite_start]**Styling**: Tailwind CSS [cite: 7]
- **Icons/UI**: Lucide React & Custom Tailwind Components
- [cite_start]**Notifications**: React Hot Toast [cite: 33]
- **State Management**: React Hooks (`useState`, `useEffect`)
- [cite_start]**Storage**: Browser Local Storage [cite: 25]

## ✨ Features

### Core Requirements

- [cite_start]**Add Product**: Create new products with Name, Price, Description, and Image URL[cite: 13, 17].
- [cite_start]**View Products**: Clean card-based layout to display inventory items[cite: 19].
- [cite_start]**Edit Product**: Update existing product details via a modal interface[cite: 21].
- [cite_start]**Delete Product**: Remove products with a safety confirmation dialog[cite: 22, 23].
- [cite_start]**Local Persistence**: Data remains available even after refreshing the page[cite: 25].

### Bonus Features Implemented

- [cite_start]**Search Functionality**: Instant filtering of products by name[cite: 32].
- [cite_start]**Toast Notifications**: Real-time feedback for every action (Add, Update, Delete)[cite: 33].
- [cite_start]**Form Validation**: Prevents submission of empty required fields[cite: 31].
- [cite_start]**Responsive Design**: Optimized for mobile, tablet, and desktop views[cite: 29].

## 🛠️ Setup Instructions

Follow these steps to run the project locally:

1.  **Clone the repository**:

    ```bash
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    cd your-repo-name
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

- [cite_start]**Image URLs**: I assumed users would provide valid external image URLs for product photos[cite: 17].
- **Currency**: Prices are handled as numbers and formatted for standard display (e.g., Rs.).

### Improvements

- [cite_start]**User Experience**: Added a modal for the Add/Edit form to keep the dashboard clean and focused[cite: 29].
- [cite_start]**Animations**: Integrated Tailwind's transition classes and `animate-in` for smoother UI interactions[cite: 49].
- **Safety**: Added a confirmation prompt before deletion to prevent accidental data loss.
- **Accessibility**: Implemented high-contrast text and focus states for keyboard navigation.

---

[cite_start]Created by [Sahan Wijerathne] as part of the Full Stack Intern Assessment[cite: 1, 50].
