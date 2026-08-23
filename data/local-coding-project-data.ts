
export const codingProjectData: CodingProject[] = [
    {
        id: 121,
        slug: "movie-data-finder",
        title: "Movie Data Finder",
        mainImage: "/images/websites/MovieFactsSite.jpg",
        description: "A movie data and trivia website.",
        text: ["Movie Data Finder is a web application that lets users search for movies and filmographies using the TMDB API.",
            "It's specialized in finding movie data like budget, revenue and rating and let users make lists with that data for movies and filmographies.",
            "The website also includes some trivia searching like the number of genres and film studios from a person's filmography. In another section a user can search for a pair of actors or actor/director and show the movies they worked on together.",
            "A last feature and playful interactive part is a character guessing game, where a user can match character names to their corresponding movie and get a result. "],
        gallery: ["/images/websites/MovieFactsSite.jpg",
            "/images/websites/MovieFactsSite_02.jpg",
            "/images/websites/MovieFactsSite_03.jpg",
            "/images/websites/MovieFactsSite_04.jpg",
            "/images/websites/MovieFactsSite_05.jpg",
            "/images/websites/MovieFactsSite_06.jpg",],
        video: "/videos/MovieDataFinderSiteVideo.mp4"
    },
    {
        id: 122,
        slug: "wasteless",
        title: "Wasteless",
        mainImage: "/images/websites/WastelessSite_03.jpg",
        description: "A grocery and recipe managing app.",
        text: ["The app has three sections: Stock, Recipes and Add Recipes.",
            "In the stock section a user can view their grocery stock, add new groceries or change the amount of existing groceries.",
            "New recipes can be added in the Add Recipe section. A user need to enter a name, one of the pre-defined recipe categories, a source (for example a cookbook or weblink) and as many ingredients as needed",
            "In the recipes section users can find added recipes by searching for specific ingredients or by clicking on a category. The recipes in the search results or on the category site are automatically sorted. Recipes that have the most ingredients available in the stock items list are shown at the top of the recipes-list. The orde changes, when new stock items are added. Green points on the recipe-cards indicating that an ingredient is in stock, whereas orange points indicating that an ingredient is in stock but with not enough amount.",
            "The most common groceries are pre-defined in a datalist to quicken the adding process for stock items and ingredients. As a design-feature every item is rendered with a matching icon"],
        gallery: ["/images/websites/WastelessSite_02.jpg",
            "/images/websites/WastelessSite_03.jpg",
            "/images/websites/WastelessSite_04.jpg",
            "/images/websites/WastelessSite_05.jpg",],
        video: "/videos/WastelessSiteVideo.mp4"
    },
    {
        id: 123,
        slug: "jammming",
        title: "Jammming",
        mainImage: "/images/websites/JammmingSite.jpg",
        description: "A web-app for creating music playlists and save them to spotify.",
        text: ["The main functionality is searching for songs by title, artist or album title with the help of the Spotify API and adding songs from the results-list to a custom playlist",
            "The user can give the playlist a unique name and add it to their Spotify account. No duplicate songs can be added."],
        gallery: ["/images/websites/JammmingSite.jpg",],
        video: "/videos/JammmingSiteVideo.mp4"
    },
    {
        id: 124,
        slug: "the-valley-sound",
        title: "The Valley Sound",
        mainImage: "/images/websites/ValleySoundSite.jpg",
        description: "A website for a fictional film-sound studio.",
        text: ["A static website for a fictional film-sound studio.",
            "Four sections display the professional services provided by the studio, some of the latest projects, information-cards of the employees and logos of the clients the studio working with"
        ],
        gallery: ["/images/websites/ValleySoundSite.jpg",
            "/images/websites/ValleySoundSite_02.jpg",
            "/images/websites/ValleySoundSite_03.jpg",
            "/images/websites/ValleySoundSite_04.jpg",],
        video: ""
    },
    
]

export type CodingProject = {
    id: number
    slug: string
    title: string
    mainImage: string
    description: string
    text: string[]
    gallery: string[]
    video: string
}