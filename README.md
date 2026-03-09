# StreamingPlatform

> **Built in November 2024** | This project is archived and no longer maintained.

---

A video streaming website prototype for AI-generated anime content, branded as "AniStream." Users can browse, search, and filter a catalog of anime titles by genre, popularity, and category. Includes user authentication with registration, login, and profile management.

## Tech Stack

- **Framework:** .NET 8 / ASP.NET Core
- **Frontend:** Blazor WebAssembly (interactive client-side rendering)
- **Styling:** Tailwind CSS
- **Auth:** ASP.NET Core Identity (cookie-based, with registration/login/password reset flows)
- **Database:** Entity Framework Core + SQL Server (LocalDB)
- **Architecture:** Blazor Server + WebAssembly hybrid (two projects: server host + WASM client)

## Project Structure

```
StreamingPlatform.sln
  StreamingPlatform/           # Server-side host (ASP.NET Core)
    Components/Account/        # Identity pages (login, register, password reset, etc.)
    Data/                      # EF Core DbContext + migrations
    Program.cs                 # App startup and service configuration
  StreamingPlatform.Client/    # Client-side Blazor WebAssembly
    Pages/Home.razor           # Landing page with featured content rows
    Pages/Browse.razor         # Browse/search/filter page
    Layout/MainLayout.razor    # Navigation bar, search, profile menu
```

## Features

- Netflix-style landing page with trending, popular, and "continue watching" content rows
- Mega-menu browse navigation with genre and category filters
- Inline search bar with keyboard support
- Responsive layout with mobile menu
- Full ASP.NET Identity auth flow (register, login, email confirmation, password reset)
- Content grid with loading skeleton states

## Status

This was a prototype / learning project. Content data is hardcoded sample data — no real streaming backend was implemented.

## License

MIT
