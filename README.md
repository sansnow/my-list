# My List

basically track and manage all your animes , books , games and movies at one place with a minimal and modern interface.

- Live Link :- [click here](https://my-list-phi-ruby.vercel.app/)

# Screenshots/Preview

- Dashboard Page
![Dashboard Page](./public/preview/dashboard.png)
- Anime Page for anime only media
![Anime Page](./public/preview/anime%20page.png)
- How the searching look like
![Search](./public/preview/search.png)

# Features

- Search anime, books, games and movies 
- add and remove media to db 
- Update your progress status
- email and passowrd based Authentication using supabase auth
- persistent media storage
- dedicated /anime /movies /books /games page for viewing those types of media only
- prevent duplicate libraries
- url based searching

<br>

- AniList GraphQL API Integration for anime search
- OMDB API Integration for movie search
- Open Library API Integration for book search
- RAWG API Integration for game search

<br>

- API endpoints 
    - GET /api/anime - search anime 
    - GET /api/movies - search movies 
    - GET /api/books - search books
    - GET /api/games - search games
    - GET /api/library - fetch user's library
    - POST /api/library - add media to library
    - DELETE /api/library - remove media from library
    - GET /api/library/type - get media by type 

# Motivation
I play alot of games , watch anime & movies and read books, so i wanted to track only these things in a minimal , modern and easy to use UI interface but most of the existing solutions were either bloated, complicated or didn't support all of these medias. so that's why i made this project. its supposed to be a simple media tracking app without collecting any unnecessary data or getting in your way.

# Tech Stack

- Next JS
- React
- Typescript
- TailwindCSS
- Supabase
- PostgreSQL
- Zod
- React Toastify


# AI

absolutely no AI was used to generate code for this project. It was a new learning project for me so i mostly used google and nextjs docs for how to do things in it. 