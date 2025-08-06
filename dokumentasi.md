# Documentation

This document provides an overview of the Web Utility Tools application, its structure, and the technologies used.

## Project Overview

This is a React-based web application built with Vite and TypeScript, providing a collection of simple, client-side utility tools. The styling is handled by Tailwind CSS and the UI components are from the shadcn/ui library.

## Technology Stack

- **Framework**: React
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Routing**: React Router
- **Icons**: Lucide React
- **Notifications**: Sonner (for toasts)

## Project Structure

The codebase is organized into the following key directories:

-   `src/`: Contains all the application's source code.
    -   `components/`: Shared React components, including the `ui` components from shadcn.
    -   `pages/`: Each page of the application is a component within this directory (e.g., `ImageConverter.tsx`, `Index.tsx`).
    -   `lib/`: Contains utility functions, like `cn` for merging Tailwind classes.
    -   `utils/`: Contains helper functions, such as the toast notification handlers.
    -   `App.tsx`: The main application component where routing is configured.
    -   `main.tsx`: The entry point of the application that renders the `App` component.
-   `public/`: Contains static assets like images and icons.

## Available Tools

### 1. Image Converter (`src/pages/ImageConverter.tsx`)

-   **Functionality**: Allows users to upload an image and convert it to WEBP, JPEG, or PNG format.
-   **Implementation**: Uses the browser's native `FileReader` API to read the selected image and the `Canvas` API to perform the conversion entirely on the client side. This ensures user privacy as no files are uploaded to a server.

### 2. QR Code Generator (`src/pages/QrCodeGenerator.tsx`)

-   **Functionality**: Generates a downloadable QR code from user-provided text or a URL.
-   **Implementation**: Uses the `qrcode.react` library to render the QR code onto a `<canvas>` element. A download function is implemented to convert the canvas content into a PNG file that the user can save.

### 3. Password Generator (`src/pages/PasswordGenerator.tsx`)

-   **Functionality**: Creates strong, random passwords with customizable options for length and character types (uppercase, numbers, symbols).
-   **Implementation**: Uses simple JavaScript logic to build a character pool based on user selections and then randomly selects characters to generate the password. It includes a "copy to clipboard" feature for convenience.