# Pinteract - Interactive Pinning App

Pinteract is a modern web application that allows users to create projects with images and place interactive pins with comments and color coding. It's built with React, TypeScript, and Vite for a fast and responsive user experience.

## Features

- Create projects with custom names and uploaded images
- Place pins on images with precise positioning
- Add comments to pins with color coding (red, blue, green, yellow)
- Responsive design that works on desktop and mobile devices
- User authentication (with Supabase integration)
- Persistent data storage (with Supabase integration)

## Technologies Used

- React 19.x
- TypeScript
- Vite
- React Router DOM 7.x
- Styled Components 6.x
- Zustand 5.x for state management
- React Color for color picking
- Supabase for authentication and database (optional)

## Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/pinteract.git
   cd pinteract
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to http://localhost:5173

## Supabase Setup (Optional)

To enable authentication and database functionality:

1. Create a Supabase account at https://supabase.com
2. Create a new project
3. Set up the following tables:
   - projects (id, name, image_url, created_at, user_id)
   - pins (id, project_id, x, y, color, comment, reference_image, created_at)
   - profiles (id, email, name, avatar_url, updated_at)
4. Create a `.env` file in the project root with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory, ready to be deployed to your hosting provider of choice.
