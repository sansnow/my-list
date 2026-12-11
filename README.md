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

# Demo Account For Live Demo 
email :- mister@email.man
password :- password

# Hard Parts 

yap version :- 

this was my first time dealing with four different apis, so the data wasn't normalised properly at start which gave me alot of trouble in the start, then handling server side and client side rendering parts of nextjs was a little hard to adapt to , as i frequently ran into "can't be used in server component" errors, (like making the sidebar but then adding email into sidebar required to make a wrapper on top of the sidebar was very confusing at start for me). then there's nextjs prerendering issues (ex. for calling cookies() , i had to shift the tsx code into another mini component and then wrap it into <suspense>). there were some other problems/hard parts too but this is the overall most confusing/hardest problems i faced (or confusing-to-adapt-to).

key thingies :-
- data normalisation of 4 different apis
- diving components into server and client side components
- next js prerendering errors (had to use suspense, connection(), router etc) 


# Local Setup instructions

1. Clone the repo

```sh
git clone https://github.com/sansnow/my-list.git
cd my-list
```

2. Install dependencies

```sh
npm install
```

3. Configure Environment Variables
Create a .env.local file in the root directory of the project.

you can create a new supabase project on your supabase dashbaord and get supabase variables. refer to [omdb](https://www.omdbapi.com/) and [rawg](https://rawg.io/) to get their api keys.

```
APP_URL=http://localhost:3000

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

OMDB_API_KEY=your_omdb_api_key
RAWG_API_KEY=your_rawg_api_key
```

4. Setup the supabase database 

go to SQL editor on your supabase dashbaord and run the following SQL for creating the library_items table :-

```
create table public.library_items (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    external_id text not null,
    type text not null check (type in ('anime', 'movie', 'game', 'book')),
    title text not null,
    description text,
    cover_url text,
    release_year integer,
    status text not null default 'planned'
        check (status in ('planned', 'in_progress', 'completed', 'on_hold', 'dropped')),
    progress integer not null default 0 check (progress >= 0),
    rating integer check (rating between 1 and 10),
    notes text,
    created_at timestamptz default now(),
    unique (user_id, type, external_id)
);
```

Enable Row Level Security (RLS) using :-

```
alter table public.library_items enable row level security;

create policy "Users can manage their own library"
on public.library_items
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

5. Enable Supabase Auth

Enable the email auth provider in Authentication -> Sign In/Providers menu.

set the site url to your local dev url (ex: http://localhost:3000)

also add ```http://localhost:3000/**``` to the allowed redirect Urls for local development.


5. Start the dev server!

```
npm run dev
```

now just open ```http://localhost:3000``` in your browser and create an account and use the app as you like!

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
I play alot of games , watch anime & movies and read books, so i wanted to track only these things in a minimal , modern and easy to use UI interface but most of the existing solutions were either bloated, complicated or didn't support all of these medias. so that's why i made this project. its supposed to be your everyday content tracking site without collecting any unnecessary data or getting in your way.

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

> hackatime shows ~1h tagged as ai coding
I'm fairly certain that the ~1 hour was logged because I had Copilot Chat open in the sidebar, even though I wasn't actively using it. I completely disabled it afterwards.